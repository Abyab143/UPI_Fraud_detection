import React from "react";
import { Activity, AlertCircle } from "lucide-react";

export default function SampleDataViewer({ data, onCheckSample, loading }) {
  const getFraudLabel = (isFraud) => {
    return isFraud === 1 ? "Fraud" : "Safe";
  };

  const getFraudColor = (isFraud) => {
    return isFraud === 1
      ? "text-red-600 bg-red-50"
      : "text-green-600 bg-green-50";
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md h-full">
      <div className="flex items-center mb-4">
        <Activity className="text-blue-600 mr-3" size={24} />
        <h2 className="text-2xl font-bold text-slate-900">
          Sample Transactions
        </h2>
      </div>

      <p className="text-slate-600 text-sm mb-4">
        Click "Check Fraud" to test our model on sample data
      </p>

      {loading ? (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mb-2"></div>
          <p className="text-slate-600 text-sm">Loading samples...</p>
        </div>
      ) : data.length === 0 ? (
        <div className="text-center py-8 text-slate-600">
          <AlertCircle className="mx-auto mb-2 text-yellow-500" size={24} />
          <p>No sample data available</p>
        </div>
      ) : (
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {data.map((txn, idx) => (
            <div
              key={txn.id || idx}
              className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="grid grid-cols-2 gap-2 mb-3 text-sm">
                <div>
                  <span className="text-slate-600">Amount:</span>
                  <p className="font-semibold text-slate-900">
                    ₹{txn.amount.toFixed(2)}
                  </p>
                </div>
                <div>
                  <span className="text-slate-600">Time:</span>
                  <p className="font-semibold text-slate-900">
                    {txn.time_of_day}:00
                  </p>
                </div>
                <div>
                  <span className="text-slate-600">Category:</span>
                  <p className="font-semibold text-slate-900">
                    Cat-{txn.merchant_category}
                  </p>
                </div>
                <div>
                  <span className="text-slate-600">Location Risk:</span>
                  <p className="font-semibold text-slate-900">
                    {(txn.location_risk * 100).toFixed(0)}%
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${getFraudColor(txn.is_fraud)}`}
                >
                  {getFraudLabel(txn.is_fraud)}
                </div>
                <button
                  onClick={() => onCheckSample(txn)}
                  disabled={loading}
                  className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white px-4 py-2 rounded text-sm font-semibold transition-colors"
                >
                  Check Fraud
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
