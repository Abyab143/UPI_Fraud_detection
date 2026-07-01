import React, { useState } from "react";
import { ThumbsUp, ThumbsDown } from "lucide-react";

export default function FeedbackWidget({ onSubmitFeedback, loading }) {
  const [selectedFeedback, setSelectedFeedback] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const handleCorrect = () => {
    setSelectedFeedback(null);
    onSubmitFeedback(null); // No feedback needed if correct
  };

  const handleIncorrect = (correctLabel) => {
    setSelectedFeedback(correctLabel);
    // Auto-submit after a short delay
    setTimeout(() => {
      onSubmitFeedback(correctLabel);
    }, 300);
  };

  return (
    <div className="bg-white border-2 border-amber-300 rounded-lg p-6">
      <h3 className="text-lg font-bold text-slate-900 mb-2">
        Was this prediction correct?
      </h3>
      <p className="text-slate-600 text-sm mb-6">
        Your feedback helps our model learn and improve. If this prediction was
        wrong, let us know the correct answer.
      </p>

      {!showExplanation ? (
        <div className="space-y-3">
          <button
            onClick={() => setShowExplanation(true)}
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 disabled:bg-slate-400 text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
          >
            <ThumbsUp size={20} />
            Yes, this prediction is correct
          </button>

          <button
            onClick={() => handleIncorrect(0)}
            disabled={loading || selectedFeedback !== null}
            className="w-full bg-red-600 hover:bg-red-700 disabled:bg-slate-400 text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
          >
            <ThumbsDown size={20} />
            No, this is actually SAFE (not fraud)
          </button>

          <button
            onClick={() => handleIncorrect(1)}
            disabled={loading || selectedFeedback !== null}
            className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-slate-400 text-white font-semibold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
          >
            <ThumbsDown size={20} />
            No, this is actually FRAUD (should be flagged)
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-green-900 font-semibold mb-2">
              Thank you for confirming!
            </p>
            <p className="text-green-700 text-sm">
              This feedback helps our model become more accurate. We appreciate
              your contribution to improving fraud detection.
            </p>
            <button
              onClick={() => {
                onSubmitFeedback(null);
              }}
              disabled={loading}
              className="mt-4 bg-green-600 hover:bg-green-700 disabled:bg-slate-400 text-white font-semibold py-2 px-4 rounded text-sm transition-colors"
            >
              {loading ? "Processing..." : "Continue"}
            </button>
          </div>
        </div>
      )}

      {selectedFeedback !== null && (
        <div className="mt-4 text-center">
          <div className="inline-block animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600 mr-2"></div>
          <span className="text-slate-600 text-sm">Updating model...</span>
        </div>
      )}

      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-900">
        <p>
          <strong>How feedback works:</strong> When you provide feedback, our
          SGDClassifier model is immediately retrained using your correction.
          This allows it to learn from its mistakes and make better predictions
          in the future.
        </p>
      </div>
    </div>
  );
}
