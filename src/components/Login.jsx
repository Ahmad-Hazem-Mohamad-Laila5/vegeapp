import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaCheck,
  FaEye,
  FaEyeSlash,
  FaLock,
  FaUser,
  FaEnvelope,
} from "react-icons/fa";
import Logout from "./Logout";

const Login = () => {
  // --- States ---
  const [isAuthenticated, setIsAuthenticated] = useState(
    Boolean(localStorage.getItem("authToken"))
  );
  const [showToast, setShowToast] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  // --- Effects ---
  useEffect(() => {
    const handler = () => {
      setIsAuthenticated(Boolean(localStorage.getItem("authToken")));
    };
    window.addEventListener("authStateChanged", handler);
    return () => window.removeEventListener("authStateChanged", handler);
  }, []);

  if (isAuthenticated) {
    return <Logout />;
  }

  // --- Handlers ---
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.remember) {
      setError("You must agree to terms");
      return;
    }

    // محاكاة عملية تسجيل الدخول
    const token = "mock_token";
    const userData = {
      email: formData.email,
      token,
      timestamp: new Date().toISOString(),
    };

    localStorage.setItem("authToken", token);
    localStorage.setItem("userData", JSON.stringify(userData));

    setError("");
    setShowToast(true);
    window.dispatchEvent(new Event("authStateChanged"));

    setTimeout(() => {
      navigate("/");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* --- Background Effects (Matches Signup Page) --- */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-emerald-600/20 rounded-full blur-[100px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-teal-600/20 rounded-full blur-[100px]" />

      {/* --- Back Link --- */}
      <Link
        to={"/"}
        className="absolute top-8 left-8 text-slate-400 hover:text-white flex items-center gap-2 transition-all duration-300 hover:-translate-x-1 group z-20"
      >
        <FaArrowLeft className="group-hover:text-emerald-400 transition-colors" />
        <span className="text-sm font-medium">Back to home</span>
      </Link>

      {/* --- Toast Notification --- */}
      {showToast && (
        <div className="fixed top-6 right-6 bg-emerald-500 text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce z-50">
          <div className="bg-white/20 p-1 rounded-full">
            <FaCheck className="text-xs" />
          </div>
          <span className="font-medium">Login successful!</span>
        </div>
      )}

      {/* --- Login Card --- */}
      <div className="w-full max-w-md bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 shadow-2xl relative z-10">
        {/* Logo Icon */}
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/20 transform rotate-3 hover:rotate-0 transition-all duration-500">
            <FaUser className="text-3xl text-white" />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-white mb-2">
          Welcome Back
        </h2>
        <p className="text-center text-slate-400 text-sm mb-8">
          Please enter your details to sign in
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email Input */}
          <div className="space-y-1">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <FaEnvelope className="text-slate-500 group-focus-within:text-emerald-400 transition-colors" />
              </div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                required
                className="w-full bg-slate-900/50 border border-slate-700 text-slate-200 text-sm rounded-xl focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 block w-full pl-11 p-3.5 transition-all outline-none placeholder:text-slate-600"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="space-y-1">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <FaLock className="text-slate-500 group-focus-within:text-emerald-400 transition-colors" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                required
                className="w-full bg-slate-900/50 border border-slate-700 text-slate-200 text-sm rounded-xl focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 block w-full pl-11 pr-12 p-3.5 transition-all outline-none placeholder:text-slate-600"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-500 hover:text-slate-300 cursor-pointer transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          {/* Options (Remember & Forgot) */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer group select-none">
              <div className="relative flex items-center">
                <input
                  type="checkbox"
                  name="remember"
                  checked={formData.remember}
                  onChange={handleChange}
                  required
                  className="peer sr-only"
                />
                <div className="w-4 h-4 border-2 border-slate-600 rounded bg-slate-800 peer-checked:bg-emerald-500 peer-checked:border-emerald-500 transition-all"></div>
                <FaCheck className="absolute w-2.5 h-2.5 text-white left-[2px] opacity-0 peer-checked:opacity-100 transition-opacity" />
              </div>
              <span className="text-slate-400 group-hover:text-slate-300 transition-colors">
                Remember me
              </span>
            </label>
            <Link
              to="#"
              className="text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm text-center">
              {error}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-emerald-500/20 transform hover:-translate-y-0.5 transition-all duration-200 active:scale-[0.98]"
          >
            Sign In
          </button>
        </form>

        {/* Footer Link */}
        <p className="mt-8 text-center text-slate-500 text-sm">
          Don't have an account?{" "}
          <Link
            className="text-emerald-400 hover:text-emerald-300 font-bold transition-colors"
            to={"/signup"}
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
