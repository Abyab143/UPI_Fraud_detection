import React from "react";
import { AlertTriangle, CheckCircle, TrendingUp } from "lucide-react";

export default function PredictionResult({ prediction }) {
  const isFraud = prediction.is_fraud === 1;
  const fraudProbability = (prediction.fraud_probability * 100).toFixed(1);
  const confidence = (prediction.confidence * 100).toFixed(1);

  const getResultColor = () => {
    if (isFraud) return "bg-red-50 border-red-300";
    return "bg-green-50 border-green-300";
  };

  const getStatusColor = () => {
    if (isFraud) return "text-red-600";
    return "text-green-600";
  };

  const getRiskLevel = () => {
    if (fraudProbability >= 70) return "High Risk";
    if (fraudProbability >= 40) return "Medium Risk";
    return "Low Risk";
  };

  const getRiskLevelColor = () => {
    if (fraudProbability >= 70) return "bg-red-100 text-red-800";
    if (fraudProbability >= 40) return "bg-yellow-100 text-yellow-800";
    return "bg-green-100 text-green-800";
  };

  return (
    <div className={`border-2 rounded-lg p-8 ${getResultColor()}`}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Prediction Result</h2>
        {isFraud ? (
          <AlertTriangle className={`${getStatusColor()}`} size={32} />
        ) : (
          <CheckCircle className={`${getStatusColor()}`} size={32} />
        )}
      </div>

      {/* Main Result */}
      <div className="text-center mb-8">
        <p className="text-slate-600 text-lg mb-2">This transaction is:</p>
        <p className={`text-5xl font-bold ${getStatusColor()}`}>
          {isFraud ? "FRAUD" : "SAFE"}
        </p>
      </div>

      {/* Risk Gauge */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-slate-700 font-semibold">
            Fraud Probability
          </span>
          <span className="text-2xl font-bold text-slate-900">
            {fraudProbability}%
          </span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-4 overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              fraudProbability >= 70
                ? "bg-red-500"
                : fraudProbability >= 40
                  ? "bg-yellow-500"
                  : "bg-green-500"
            }`}
            style={{ width: `${fraudProbability}%` }}
          ></div>
        </div>
        <div className="flex justify-between text-xs text-slate-600 mt-2">
          <span>Safe</span>
          <span>Suspicious</span>
          <span>Fraud</span>
        </div>
      </div>

      {/* Risk Level Badge */}
      <div className="flex items-center justify-center mb-8">
        <span
          className={`px-6 py-3 rounded-full font-semibold flex items-center gap-2 ${getRiskLevelColor()}`}
        >
          <TrendingUp size={20} />
          {getRiskLevel()}
        </span>
      </div>

      {/* Confidence */}
      <div className="bg-white rounded-lg p-4 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-slate-700 font-semibold">Model Confidence</span>
          <span className="text-lg font-bold text-slate-900">
            {confidence}%
          </span>
        </div>
      </div>

      {/* Interpretation */}
      <div className="bg-white rounded-lg p-4 border-l-4 border-blue-500">
        <h3 className="font-semibold text-slate-900 mb-2">What this means:</h3>
        <p className="text-slate-700 text-sm leading-relaxed">
          {isFraud ? (
            <>
              This transaction has characteristics that match known fraud
              patterns. This could be due to unusual transaction amount, time,
              merchant type, or location.
              <strong> Please verify this transaction if you made it.</strong>
            </>
          ) : (
            <>
              This transaction appears to be legitimate based on its
              characteristics. It matches the normal pattern of authentic
              transactions.
              <strong>
                {" "}
                However, always review your account for unauthorized activity.
              </strong>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
