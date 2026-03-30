import React from "react";
import "./Login.css";



const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="login-card w-full max-w-md bg-white p-8 rounded-2xl border border-gray-100">
        
        {/* Title */}
        <h2 className="text-2xl font-semibold text-center text-gray-800">
          ElkCore
        </h2>
        <p className="text-center text-gray-400 text-sm mb-6">
          Welcome back
        </p>

        {/* Email */}
        <div className="mb-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Password */}
        <div className="mb-2">
          <input
            type="password"
            placeholder="••••"
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Forgot Password */}
        <div className="text-right mb-5">
          <a href="#" className="text-sm text-blue-500 hover:underline">
            Forgot password?
          </a>
        </div>

        {/* Sign In Button */}
        <button className="primary-btn">
          Sign in →
        </button>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-gray-200"></div>
          <span className="px-3 text-gray-400 text-sm">or</span>
          <div className="flex-1 h-px bg-gray-200"></div>
        </div>

        {/* Google Button */}
        <button className="google-btn">
          Continue with Google
        </button>

        {/* Register */}
        <p className="text-center text-sm text-gray-400 mt-6">
          Don’t have an account?{" "}
          <a href="/register" className="text-blue-500 hover:underline">
            Create one
          </a>
        </p>

      </div>
    </div>
  );
};

export default Login;