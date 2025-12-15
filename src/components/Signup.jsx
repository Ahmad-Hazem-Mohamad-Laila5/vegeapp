import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaCheck,
  FaEye,
  FaEyeSlash,
  FaUser,
  FaEnvelope,
  FaLock,
} from "react-icons/fa";

const Signup = () => {
  const [showToast, setShowToast] = useState(false);
  const [error, setError] = useState({});
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    password: "",
    remember: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => {
        setShowToast(false);
        navigate("/login");
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [showToast, navigate]);

  // form handler
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (error[name]) {
      setError((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Invalid email format";
    if (!formData.password) newErrors.password = "Password is required";

    setError(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setShowToast(true);
    }
  };

  const togglePasswordVisibility = (field) => {
    setShowPassword((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-emerald-600/20 rounded-full blur-[100px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-teal-600/20 rounded-full blur-[100px]" />

      {/* Back Link */}
      <Link
        to={"/login"}
        className="absolute top-8 left-8 text-slate-400 hover:text-white flex items-center gap-2 transition-all duration-300 hover:-translate-x-1 group z-20"
      >
        <FaArrowLeft className="group-hover:text-emerald-400 transition-colors" />
        <span className="text-sm font-medium">Back to login</span>
      </Link>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-6 right-6 bg-emerald-500 text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce z-50">
          <div className="bg-white/20 p-1 rounded-full">
            <FaCheck className="text-xs" />
          </div>
          <span className="font-medium">Account created successfully!</span>
        </div>
      )}

      {/* Signup Card */}
      <div className="w-full max-w-md bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 shadow-2xl relative z-10">
        {/* Logo Section */}
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/20 transform -rotate-3 hover:rotate-0 transition-all duration-500">
            <FaUser className="text-3xl text-white" />
          </div>
        </div>

        <h2 className="text-3xl font-bold text-center text-white mb-2">
          Create Account
        </h2>
        <p className="text-center text-slate-400 text-sm mb-8">
          Join us and start your journey
        </p>

        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* Name Input */}
          <div className="space-y-1">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <FaUser className="text-slate-500 group-focus-within:text-emerald-400 transition-colors" />
              </div>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Full Name"
                required
                className={`w-full bg-slate-900/50 border text-slate-200 text-sm rounded-xl focus:ring-2 focus:ring-emerald-500/50 block w-full pl-11 p-3.5 transition-all outline-none placeholder:text-slate-600 ${
                  error.name
                    ? "border-red-500/50 focus:border-red-500"
                    : "border-slate-700 focus:border-emerald-500"
                }`}
              />
            </div>
            {error.name && (
              <p className="text-red-400 text-xs pl-1">{error.name}</p>
            )}
          </div>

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
                className={`w-full bg-slate-900/50 border text-slate-200 text-sm rounded-xl focus:ring-2 focus:ring-emerald-500/50 block w-full pl-11 p-3.5 transition-all outline-none placeholder:text-slate-600 ${
                  error.email
                    ? "border-red-500/50 focus:border-red-500"
                    : "border-slate-700 focus:border-emerald-500"
                }`}
              />
            </div>
            {error.email && (
              <p className="text-red-400 text-xs pl-1">{error.email}</p>
            )}
          </div>

          {/* Password Input */}
          <div className="space-y-1">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <FaLock className="text-slate-500 group-focus-within:text-emerald-400 transition-colors" />
              </div>
              <input
                type={showPassword.password ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                required
                className={`w-full bg-slate-900/50 border text-slate-200 text-sm rounded-xl focus:ring-2 focus:ring-emerald-500/50 block w-full pl-11 pr-12 p-3.5 transition-all outline-none placeholder:text-slate-600 ${
                  error.password
                    ? "border-red-500/50 focus:border-red-500"
                    : "border-slate-700 focus:border-emerald-500"
                }`}
              />
              <button
                type="button"
                onClick={() => togglePasswordVisibility("password")}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-500 hover:text-slate-300 cursor-pointer transition-colors"
                aria-label={
                  showPassword.password ? "Hide password" : "Show password"
                }
              >
                {showPassword.password ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {error.password && (
              <p className="text-red-400 text-xs pl-1">{error.password}</p>
            )}
          </div>

          {/* Terms Checkbox */}
          <div className="flex items-center">
            <label className="flex items-center gap-3 cursor-pointer group select-none">
              <div className="relative flex items-center">
                <input
                  type="checkbox"
                  name="remember"
                  checked={formData.remember}
                  onChange={handleChange}
                  required
                  className="peer sr-only"
                />
                <div className="w-5 h-5 border-2 border-slate-600 rounded bg-slate-800 peer-checked:bg-emerald-500 peer-checked:border-emerald-500 transition-all"></div>
                <FaCheck className="absolute w-3 h-3 text-white left-1 opacity-0 peer-checked:opacity-100 transition-opacity" />
              </div>
              <span className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">
                I agree to the{" "}
                <span className="text-emerald-400 hover:underline">
                  terms and conditions
                </span>
              </span>
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-emerald-500/20 transform hover:-translate-y-0.5 transition-all duration-200 active:scale-[0.98]"
          >
            Create Account
          </button>
        </form>

        {/* Sign In Link */}
        <p className="mt-8 text-center text-slate-500 text-sm">
          Already have an account?{" "}
          <Link
            to={"/login"}
            className="text-emerald-400 hover:text-emerald-300 font-bold transition-colors"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
