import mongoose from "mongoose";

const TransactionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: false, // Allow anonymous transactions
  },
  transactionId: {
    type: String,
    unique: true,
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  time_of_day: {
    type: Number,
    required: true,
    min: 0,
    max: 23,
  },
  merchant_category: {
    type: Number,
    required: true,
    min: 0,
    max: 10,
  },
  location_risk: {
    type: Number,
    required: true,
    min: 0,
    max: 1,
  },
  predicted_label: {
    type: Number,
    enum: [0, 1], // 0: Not Fraud, 1: Fraud
    required: true,
  },
  predicted_probability: {
    type: Number,
    required: true,
  },
  actual_label: {
    type: Number,
    enum: [0, 1],
    default: null,
  },
  is_correct: {
    type: Boolean,
    default: null,
  },
  feedback_date: {
    type: Date,
    default: null,
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
});

const Transaction = mongoose.model("Transaction", TransactionSchema);
export default Transaction;
