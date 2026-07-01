import React, { useState, useEffect } from "react";
import { AlertCircle, CheckCircle, AlertTriangle } from "lucide-react";
import SampleDataViewer from "./SampleDataViewer";
import TransactionInputForm from "./TransactionInputForm";
import PredictionResult from "./PredictionResult";
import FeedbackWidget from "./FeedbackWidget";
import {
  getSampleTransactions,
  predictFraud,
  submitFeedback,
  getModelStats,
} from "../../api";

export default function FraudDetectorPage() {
  const [sampleData, setSampleData] = useState([]);
  const [userInput, setUserInput] = useState(null);
  const [currentPrediction, setCurrentPrediction] = useState(null);
  const [transactionId, setTransactionId] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [modelStats, setModelStats] = useState(null);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  // Load sample data on component mount
  useEffect(() => {
    loadSampleData();
    loadModelStats();
  }, []);

  const loadSampleData = async () => {
    try {
      setLoading(true);
      const data = await getSampleTransactions();
      setSampleData(data);
      setError(null);
    } catch (err) {
      setError("Failed to load sample transactions. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadModelStats = async () => {
    try {
      const stats = await getModelStats();
      setModelStats(stats);
    } catch (err) {
      console.error("Failed to load model stats:", err);
    }
  };

  const handleCheckSample = async (transaction) => {
    try {
      setLoading(true);
      setError(null);

      // Make prediction for the sample
      const result = await predictFraud({
        amount: transaction.amount,
        time_of_day: transaction.time_of_day,
        merchant_category: transaction.merchant_category,
        location_risk: transaction.location_risk,
      });

      setTransactionId(result.transactionId);
      setCurrentPrediction(result.prediction);
      setUserInput(null);
      setShowFeedback(true);
      setFeedbackSubmitted(false);
    } catch (err) {
      setError(err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUserInputSubmit = async (formData) => {
    try {
      setLoading(true);
      setError(null);

      // Make prediction
      const result = await predictFraud(formData);

      setTransactionId(result.transactionId);
      setCurrentPrediction(result.prediction);
      setUserInput(formData);
      setShowFeedback(true);
      setFeedbackSubmitted(false);
    } catch (err) {
      setError(err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFeedbackSubmit = async (correctLabel) => {
    try {
      setLoading(true);
      await submitFeedback(transactionId, correctLabel);
      setFeedbackSubmitted(true);
      setError(null);

      // Reload model stats after feedback
      setTimeout(loadModelStats, 1000);
    } catch (err) {
      setError(err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setUserInput(null);
    setCurrentPrediction(null);
    setTransactionId(null);
    setShowFeedback(false);
    setFeedbackSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            UPI Fraud Detection
          </h1>
          <p className="text-lg text-slate-600">
            Detect fraudulent UPI transactions in real-time. Our AI model learns
            from your feedback to improve accuracy.
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded">
            <div className="flex items-center">
              <AlertCircle className="text-red-500 mr-3" size={24} />
              <p className="text-red-700">{error}</p>
            </div>
          </div>
        )}

        {/* Model Statistics */}
        {modelStats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
              <p className="text-slate-600 text-sm font-semibold">
                Total Predictions
              </p>
              <p className="text-3xl font-bold text-slate-900">
                {modelStats.total_transactions}
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
              <p className="text-slate-600 text-sm font-semibold">
                Model Accuracy
              </p>
              <p className="text-3xl font-bold text-slate-900">
                {modelStats.accuracy_percentage}%
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-red-500">
              <p className="text-slate-600 text-sm font-semibold">
                Fraud Detected
              </p>
              <p className="text-3xl font-bold text-slate-900">
                {modelStats.fraud_detected_count}
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500">
              <p className="text-slate-600 text-sm font-semibold">
                Model Updates
              </p>
              <p className="text-3xl font-bold text-slate-900">
                {modelStats.total_retraining_events}
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Sample Data */}
          <div className="lg:col-span-1">
            <SampleDataViewer
              data={sampleData}
              onCheckSample={handleCheckSample}
              loading={loading}
            />
          </div>

          {/* Right Column - User Input & Results */}
          <div className="lg:col-span-2 space-y-8">
            {/* User Input Form */}
            {!currentPrediction && (
              <TransactionInputForm
                onSubmit={handleUserInputSubmit}
                loading={loading}
              />
            )}

            {/* Prediction Result */}
            {currentPrediction && (
              <div className="space-y-6">
                <PredictionResult prediction={currentPrediction} />

                {/* Feedback Widget */}
                {!feedbackSubmitted && (
                  <FeedbackWidget
                    onSubmitFeedback={handleFeedbackSubmit}
                    loading={loading}
                  />
                )}

                {/* Feedback Success Message */}
                {feedbackSubmitted && (
                  <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg">
                    <div className="flex items-center mb-3">
                      <CheckCircle className="text-green-500 mr-3" size={24} />
                      <h3 className="text-lg font-semibold text-green-900">
                        Thank You!
                      </h3>
                    </div>
                    <p className="text-green-700 mb-4">
                      Your feedback has been recorded. Our model has been
                      updated with this information and will make better
                      predictions in the future.
                    </p>
                    <button
                      onClick={resetForm}
                      className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
                    >
                      Check Another Transaction
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Loading State */}
            {loading && (
              <div className="bg-white p-8 rounded-lg shadow-md text-center">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-4"></div>
                <p className="text-slate-600">Processing...</p>
              </div>
            )}
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <AlertTriangle className="text-yellow-500 mb-3" size={24} />
            <h3 className="font-semibold text-slate-900 mb-2">How It Works</h3>
            <p className="text-slate-600 text-sm">
              Our AI model analyzes transaction features to detect potential
              fraud patterns.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <CheckCircle className="text-green-500 mb-3" size={24} />
            <h3 className="font-semibold text-slate-900 mb-2">Your Feedback</h3>
            <p className="text-slate-600 text-sm">
              If a prediction is wrong, let us know and our model will learn
              from it.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <AlertCircle className="text-blue-500 mb-3" size={24} />
            <h3 className="font-semibold text-slate-900 mb-2">
              Real-Time Learning
            </h3>
            <p className="text-slate-600 text-sm">
              The model improves continuously as it receives feedback from
              users.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
