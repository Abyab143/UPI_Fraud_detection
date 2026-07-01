import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
import {
  FiUser,
  FiMail,
  FiCalendar,
  FiLogOut,
  FiArrowLeft,
} from "react-icons/fi";
import { motion } from "framer-motion";

const UserProfile = () => {
  const { user, logout, token } = useAuth();
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({
    totalTransactions: 0,
    fraudDetected: 0,
    safeTransactions: 0,
  });

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    loadUserData();
  }, [user, token]);

  const loadUserData = async () => {
    try {
      setLoading(true);

      // Fetch user transactions if available
      if (user?.id && token) {
        try {
          const res = await fetch(
            `http://localhost:5000/api/fraud/history/${user.id}`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            },
          );

          if (res.ok) {
            const data = await res.json();
            setTransactions(data.data || []);

            // Calculate stats
            const fraudCount = (data.data || []).filter(
              (t) => t.predicted_label === 1,
            ).length;
            const safeCount = (data.data || []).filter(
              (t) => t.predicted_label === 0,
            ).length;

            setStats({
              totalTransactions: data.data?.length || 0,
              fraudDetected: fraudCount,
              safeTransactions: safeCount,
            });
          }
        } catch (err) {
          console.error("Error loading transactions:", err);
        }
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <motion.button
          onClick={() => navigate("/fraud-detector")}
          className="flex items-center space-x-2 text-[#17C3B2] hover:text-[#0D9488] mb-6 font-medium"
          whileHover={{ x: -5 }}
        >
          <FiArrowLeft />
          <span>Back to Fraud Detector</span>
        </motion.button>

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8"
        >
          {/* Header Background */}
          <div className="h-32 bg-gradient-to-r from-[#17C3B2] to-[#0D9488]"></div>

          {/* Profile Content */}
          <div className="px-8 py-8">
            {/* User Avatar & Name */}
            <div className="flex items-start justify-between -mt-20 mb-8">
              <div className="flex items-end space-x-6">
                <motion.div
                  className="w-32 h-32 bg-gradient-to-br from-[#17C3B2] to-[#0D9488] rounded-full border-4 border-white flex items-center justify-center text-white text-4xl font-bold shadow-lg"
                  whileHover={{ scale: 1.05 }}
                >
                  {user.name?.charAt(0).toUpperCase()}
                </motion.div>

                <div className="pb-4">
                  <h1 className="text-3xl font-bold text-[#1E2A38] mb-2">
                    {user.name}
                  </h1>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <FiMail className="text-[#17C3B2]" />
                    <span>{user.email}</span>
                  </div>
                </div>
              </div>

              {/* Logout Button */}
              <motion.button
                onClick={handleLogout}
                className="flex items-center space-x-2 bg-red-50 hover:bg-red-100 text-red-600 px-6 py-3 rounded-lg transition-colors font-medium"
                whileHover={{ scale: 1.05 }}
              >
                <FiLogOut />
                <span>Logout</span>
              </motion.button>
            </div>

            {/* User Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <motion.div
                className="p-4 bg-blue-50 rounded-lg border border-blue-200"
                whileHover={{ y: -5 }}
              >
                <div className="text-sm text-gray-600 mb-2">User ID</div>
                <div className="font-mono text-sm font-semibold text-[#1E2A38]">
                  {user.id}
                </div>
              </motion.div>

              <motion.div
                className="p-4 bg-purple-50 rounded-lg border border-purple-200"
                whileHover={{ y: -5 }}
              >
                <div className="text-sm text-gray-600 mb-2">Member Since</div>
                <div className="text-sm font-semibold text-[#1E2A38]">
                  {user.createdAt
                    ? new Date(user.createdAt).toLocaleDateString()
                    : "N/A"}
                </div>
              </motion.div>

              <motion.div
                className="p-4 bg-green-50 rounded-lg border border-green-200"
                whileHover={{ y: -5 }}
              >
                <div className="text-sm text-gray-600 mb-2">Account Status</div>
                <div className="text-sm font-semibold text-green-600">
                  Active
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Statistics Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-blue-500"
          >
            <div className="text-gray-600 text-sm font-medium mb-2">
              Total Transactions
            </div>
            <div className="text-4xl font-bold text-[#1E2A38]">
              {stats.totalTransactions}
            </div>
            <div className="text-gray-500 text-xs mt-2">
              Analyzed transactions
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-red-500"
          >
            <div className="text-gray-600 text-sm font-medium mb-2">
              Fraud Detected
            </div>
            <div className="text-4xl font-bold text-red-600">
              {stats.fraudDetected}
            </div>
            <div className="text-gray-500 text-xs mt-2">
              Suspicious transactions
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-green-500"
          >
            <div className="text-gray-600 text-sm font-medium mb-2">
              Safe Transactions
            </div>
            <div className="text-4xl font-bold text-green-600">
              {stats.safeTransactions}
            </div>
            <div className="text-gray-500 text-xs mt-2">Verified safe</div>
          </motion.div>
        </div>

        {/* Recent Transactions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h2 className="text-2xl font-bold text-[#1E2A38] mb-6">
            Recent Transactions
          </h2>

          {loading ? (
            <div className="text-center py-8">
              <div className="text-gray-500">Loading transactions...</div>
            </div>
          ) : transactions.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg">
              <p className="text-gray-500">
                No transactions yet. Start by using the fraud detector!
              </p>
              <button
                onClick={() => navigate("/fraud-detector")}
                className="mt-4 px-6 py-2 bg-[#17C3B2] text-white rounded-lg hover:bg-[#0D9488] transition-colors"
              >
                Go to Fraud Detector
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Amount
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Time
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Category
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Status
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">
                      Probability
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.slice(0, 10).map((txn, idx) => (
                    <tr
                      key={idx}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-3 px-4">
                        ₹{parseFloat(txn.amount).toFixed(2)}
                      </td>
                      <td className="py-3 px-4">{txn.time_of_day}:00 hrs</td>
                      <td className="py-3 px-4">
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                          Cat {txn.merchant_category}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        {txn.predicted_label === 1 ? (
                          <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                            🔴 Fraud
                          </span>
                        ) : (
                          <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                            ✓ Safe
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        {(parseFloat(txn.predicted_probability) * 100).toFixed(
                          1,
                        )}
                        %
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {transactions.length > 10 && (
                <div className="text-center mt-4 text-gray-500 text-sm">
                  Showing 10 of {transactions.length} transactions
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default UserProfile;
