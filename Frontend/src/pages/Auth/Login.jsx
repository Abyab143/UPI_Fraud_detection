import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "./ AuthLayout.jsx";
import AuthForm from "../../componennts/Authentication/AuthForm.jsx";
import AuthSocial from "../../componennts/Authentication/AuthSocial.jsx";
import { loginUser } from "../../api.js";
import { useAuth } from "../../context/AuthContext.jsx";

const Login = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (formData) => {
    setLoading(true);
    setError("");
    try {
      const response = await loginUser(formData);
      console.log("Logged in:", response);

      // Store token and user data
      if (response.token && response.user) {
        login(response.token, response.user);
        navigate("/fraud-detector");
      }
    } catch (error) {
      console.error("Login error:", error.message);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Sign in to your account"
      subtitle="Secure your UPI transactions with our protection system"
    >
      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md">
          <p className="text-red-700 text-sm">{error}</p>
        </div>
      )}
      <AuthForm type="login" onSubmit={handleSubmit} loading={loading} />

      <div className="mt-6">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-[#4B5563]">
              Or continue with
            </span>
          </div>
        </div>

        <AuthSocial />

        <div className="mt-6 text-center">
          <p className="text-sm text-[#4B5563]">
            Don't have an account?{" "}
            <button
              onClick={() => navigate("/signup")}
              className="font-medium text-[#17C3B2] hover:text-[#0D9488]"
            >
              Sign up
            </button>
          </p>
        </div>
      </div>
    </AuthLayout>
  );
};

export default Login;
