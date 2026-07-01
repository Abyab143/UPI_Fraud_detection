import mongoose from "mongoose";

const ModelFeedbackSchema = new mongoose.Schema({
  transactionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Transaction",
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: false,
  },
  original_prediction: {
    type: Number,
    enum: [0, 1],
    required: true,
  },
  corrected_label: {
    type: Number,
    enum: [0, 1],
    required: true,
  },
  feedback_text: {
    type: String,
    default: "",
  },
  model_retrained: {
    type: Boolean,
    default: true,
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
});

const ModelFeedback = mongoose.model("ModelFeedback", ModelFeedbackSchema);
export default ModelFeedback;
