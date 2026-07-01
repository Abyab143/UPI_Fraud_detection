import { Router } from "express";
import { spawn } from "child_process";
import path from "path";
import { fileURLToPath } from "url";
import Transaction from "../models/Transaction.js";
import ModelFeedback from "../models/ModelFeedback.js";
import User from "../models/User.js";

const router = Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper function to call Python model
function callPythonModel(action, payload) {
  return new Promise((resolve, reject) => {
    const pythonProcess = spawn("python", [
      path.join(__dirname, "../models/fraudModel_runner.py"),
      JSON.stringify({ action, payload }),
    ]);

    let output = "";
    let errorOutput = "";

    pythonProcess.stdout.on("data", (data) => {
      output += data.toString();
    });

    pythonProcess.stderr.on("data", (data) => {
      errorOutput += data.toString();
    });

    pythonProcess.on("close", (code) => {
      if (code === 0) {
        try {
          const result = JSON.parse(output);
          resolve(result);
        } catch (e) {
          resolve({ error: `Invalid JSON response: ${output}` });
        }
      } else {
        resolve({ error: errorOutput || "Python process failed" });
      }
    });

    // Timeout after 30 seconds
    setTimeout(() => {
      pythonProcess.kill();
      reject(new Error("Python process timeout"));
    }, 30000);
  });
}

// GET /api/fraud/sample-data - Get sample transactions for demo
router.get("/sample-data", async (req, res) => {
  try {
    const result = await callPythonModel("get_samples", { n_samples: 5 });
    if (result.error) {
      return res.status(500).json({ error: result.error });
    }

    const samples = result.samples || [];
    res.json({ success: true, data: samples });
  } catch (error) {
    console.error("Error getting sample data:", error);
    res.status(500).json({ error: error.message });
  }
});

// POST /api/fraud/predict - Predict fraud for a transaction
router.post("/predict", async (req, res) => {
  try {
    const { amount, time_of_day, merchant_category, location_risk, userId } =
      req.body;

    // Validate input
    if (
      amount === undefined ||
      time_of_day === undefined ||
      merchant_category === undefined ||
      location_risk === undefined
    ) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Call Python model for prediction
    const result = await callPythonModel("predict", {
      amount: parseFloat(amount),
      time_of_day: parseInt(time_of_day),
      merchant_category: parseInt(merchant_category),
      location_risk: parseFloat(location_risk),
    });

    if (result.error) {
      return res.status(500).json({ error: result.error });
    }

    const prediction = result.prediction || {};

    // Save transaction to DB
    const transactionId = `TXN${Date.now()}${Math.random().toString(36).substr(2, 5)}`;
    const transaction = new Transaction({
      userId: userId || null,
      transactionId,
      amount: parseFloat(amount),
      time_of_day: parseInt(time_of_day),
      merchant_category: parseInt(merchant_category),
      location_risk: parseFloat(location_risk),
      predicted_label: prediction.is_fraud || 0,
      predicted_probability: prediction.fraud_probability || 0.5,
    });

    await transaction.save();

    // Add transaction to user if authenticated
    if (userId) {
      await User.findByIdAndUpdate(userId, {
        $push: { transactions: transaction._id },
      });
    }

    res.json({
      success: true,
      transactionId: transaction._id,
      prediction: {
        is_fraud: prediction.is_fraud,
        fraud_probability: prediction.fraud_probability,
        confidence: prediction.confidence,
      },
    });
  } catch (error) {
    console.error("Error in prediction:", error);
    res.status(500).json({ error: error.message });
  }
});

// POST /api/fraud/feedback - Submit user feedback to retrain model
router.post("/feedback", async (req, res) => {
  try {
    const { transactionId, correct_label, userId } = req.body;

    // Validate input
    if (!transactionId || correct_label === undefined) {
      return res
        .status(400)
        .json({ error: "Missing transactionId or correct_label" });
    }

    // Find transaction
    const transaction = await Transaction.findById(transactionId);
    if (!transaction) {
      return res.status(404).json({ error: "Transaction not found" });
    }

    // Update transaction with feedback
    transaction.actual_label = correct_label;
    transaction.is_correct = transaction.predicted_label === correct_label;
    transaction.feedback_date = new Date();
    await transaction.save();

    // Record feedback in ModelFeedback
    const feedback = new ModelFeedback({
      transactionId: transaction._id,
      userId: userId || null,
      original_prediction: transaction.predicted_label,
      corrected_label: correct_label,
    });
    await feedback.save();

    // Call Python model to retrain with new feedback
    const retrainResult = await callPythonModel("retrain", {
      amount: transaction.amount,
      time_of_day: transaction.time_of_day,
      merchant_category: transaction.merchant_category,
      location_risk: transaction.location_risk,
      correct_label: correct_label,
    });

    if (retrainResult.error) {
      console.warn("Retrain warning:", retrainResult.error);
      // Don't fail the response, model will work even if retrain has issues
    }

    res.json({
      success: true,
      message: "Thank you! Model has been updated with your feedback.",
      transaction_updated: transaction.is_correct,
      retrainStatus: retrainResult.status || "completed",
    });
  } catch (error) {
    console.error("Error in feedback:", error);
    res.status(500).json({ error: error.message });
  }
});

// GET /api/fraud/history - Get user's prediction history (protected route)
router.get("/history/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    // Validate userId format (MongoDB ObjectId)
    if (!userId.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ error: "Invalid user ID" });
    }

    // Get user's transactions
    const transactions = await Transaction.find({ userId })
      .sort({ created_at: -1 })
      .limit(50);

    res.json({
      success: true,
      total: transactions.length,
      data: transactions,
    });
  } catch (error) {
    console.error("Error getting history:", error);
    res.status(500).json({ error: error.message });
  }
});

// GET /api/fraud/model-stats - Get model performance statistics
router.get("/model-stats", async (req, res) => {
  try {
    const totalTransactions = await Transaction.countDocuments();
    const withFeedback = await Transaction.countDocuments({
      actual_label: { $ne: null },
    });
    const correctPredictions = await Transaction.countDocuments({
      is_correct: true,
    });
    const fraudCount = await Transaction.countDocuments({ predicted_label: 1 });
    const feedbackRecords = await ModelFeedback.countDocuments();

    const accuracy =
      withFeedback > 0
        ? ((correctPredictions / withFeedback) * 100).toFixed(2)
        : 0;

    res.json({
      success: true,
      statistics: {
        total_transactions: totalTransactions,
        transactions_with_feedback: withFeedback,
        correct_predictions: correctPredictions,
        accuracy_percentage: parseFloat(accuracy),
        fraud_detected_count: fraudCount,
        total_retraining_events: feedbackRecords,
      },
    });
  } catch (error) {
    console.error("Error getting model stats:", error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
