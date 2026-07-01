import React, { useState } from "react";
import { Send } from "lucide-react";

export default function TransactionInputForm({ onSubmit, loading }) {
  const [formData, setFormData] = useState({
    amount: "",
    time_of_day: "12",
    merchant_category: "5",
    location_risk: "0.5",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = "Amount must be greater than 0";
    }

    if (formData.time_of_day < 0 || formData.time_of_day > 23) {
      newErrors.time_of_day = "Time must be between 0 and 23";
    }

    if (formData.merchant_category < 0 || formData.merchant_category > 10) {
      newErrors.merchant_category = "Category must be between 0 and 10";
    }

    if (formData.location_risk < 0 || formData.location_risk > 1) {
      newErrors.location_risk = "Risk must be between 0 and 1";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      onSubmit({
        amount: parseFloat(formData.amount),
        time_of_day: parseInt(formData.time_of_day),
        merchant_category: parseInt(formData.merchant_category),
        location_risk: parseFloat(formData.location_risk),
      });
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">
        Check Your Transaction
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Amount Input */}
        <div>
          <label className="block text-sm font-semibold text-slate-900 mb-2">
            Transaction Amount (₹)
          </label>
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            placeholder="Enter amount"
            step="0.01"
            min="0"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.amount ? "border-red-500" : "border-slate-300"
            }`}
          />
          {errors.amount && (
            <p className="text-red-600 text-sm mt-1">{errors.amount}</p>
          )}
          <p className="text-slate-500 text-xs mt-1">
            Typical range: ₹100 - ₹50,000
          </p>
        </div>

        {/* Time of Day Input */}
        <div>
          <label className="block text-sm font-semibold text-slate-900 mb-2">
            Time of Day (Hour: 0-23)
          </label>
          <input
            type="number"
            name="time_of_day"
            value={formData.time_of_day}
            onChange={handleChange}
            min="0"
            max="23"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.time_of_day ? "border-red-500" : "border-slate-300"
            }`}
          />
          {errors.time_of_day && (
            <p className="text-red-600 text-sm mt-1">{errors.time_of_day}</p>
          )}
          <p className="text-slate-500 text-xs mt-1">
            Transactions at unusual hours may be flagged
          </p>
        </div>

        {/* Merchant Category Input */}
        <div>
          <label className="block text-sm font-semibold text-slate-900 mb-2">
            Merchant Category (0-10)
          </label>
          <select
            name="merchant_category"
            value={formData.merchant_category}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.merchant_category ? "border-red-500" : "border-slate-300"
            }`}
          >
            <option value="0">0 - Retail</option>
            <option value="1">1 - Utilities</option>
            <option value="2">2 - Travel</option>
            <option value="3">3 - Food & Dining</option>
            <option value="4">4 - Entertainment</option>
            <option value="5">5 - Shopping</option>
            <option value="6">6 - Services</option>
            <option value="7">7 - High Risk Merchants</option>
            <option value="8">8 - Unknown</option>
            <option value="9">9 - International</option>
            <option value="10">10 - Premium</option>
          </select>
          {errors.merchant_category && (
            <p className="text-red-600 text-sm mt-1">
              {errors.merchant_category}
            </p>
          )}
        </div>

        {/* Location Risk Input */}
        <div>
          <label className="block text-sm font-semibold text-slate-900 mb-2">
            Location Risk (0-1)
          </label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              name="location_risk"
              value={formData.location_risk}
              onChange={handleChange}
              min="0"
              max="1"
              step="0.1"
              className="flex-1"
            />
            <span className="text-lg font-semibold text-slate-900 min-w-fit">
              {parseFloat(formData.location_risk).toFixed(1)}
            </span>
          </div>
          {errors.location_risk && (
            <p className="text-red-600 text-sm mt-1">{errors.location_risk}</p>
          )}
          <p className="text-slate-500 text-xs mt-1">
            0 = Low Risk | 1 = High Risk
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-slate-400 disabled:to-slate-400 text-white font-bold py-3 px-6 rounded-lg transition-all flex items-center justify-center gap-2"
        >
          <Send size={20} />
          {loading ? "Analyzing..." : "Analyze Transaction"}
        </button>
      </form>

      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-blue-900">
          <span className="font-semibold">Note:</span> This tool uses AI to
          predict potential fraud. Feedback from incorrect predictions helps us
          improve accuracy.
        </p>
      </div>
    </div>
  );
}
