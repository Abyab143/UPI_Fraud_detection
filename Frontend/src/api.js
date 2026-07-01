const API_BASE = "http://localhost:5000/api";

// ==================== AUTH APIs ====================
export const loginUser = async (credentials) => {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Login failed");
  return data;
};

export const registerUser = async (credentials) => {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Signup failed");
  return data;
};

export const getUserProfile = async (token) => {
  const res = await fetch(`${API_BASE}/auth/me`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to fetch profile");
  return data;
};

export const logoutUser = async () => {
  const res = await fetch(`${API_BASE}/auth/logout`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Logout failed");
  return data;
};

// ==================== FRAUD DETECTION APIs ====================
export const getSampleTransactions = async () => {
  const res = await fetch(`${API_BASE}/fraud/sample-data`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to fetch sample data");
  return data.data || [];
};

export const predictFraud = async (transactionData, userId = null) => {
  const payload = {
    ...transactionData,
    userId,
  };
  const res = await fetch(`${API_BASE}/fraud/predict`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Prediction failed");
  return data;
};

export const submitFeedback = async (
  transactionId,
  correct_label,
  userId = null,
) => {
  const payload = {
    transactionId,
    correct_label,
    userId,
  };
  const res = await fetch(`${API_BASE}/fraud/feedback`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Feedback submission failed");
  return data;
};

export const getModelStats = async () => {
  const res = await fetch(`${API_BASE}/fraud/model-stats`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to fetch model stats");
  return data.statistics || {};
};

export const getUserTransactionHistory = async (userId, token) => {
  const res = await fetch(`${API_BASE}/fraud/history/${userId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to fetch history");
  return data.data || [];
};
