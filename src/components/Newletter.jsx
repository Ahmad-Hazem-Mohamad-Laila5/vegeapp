import React, { useState } from "react";
import { FiMail, FiCheck, FiSend, FiLoader } from "react-icons/fi"; // إضافة أيقونة التحميل

const Newsletter = () => {
  // تصحيح الاسم
  const [status, setStatus] = useState("idle"); // idle, loading, success
  const [email, setEmail] = useState("");
  const [error, setError] = useState(""); // لحفظ رسائل الخطأ

  const validateEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Please enter your email address.");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setStatus("loading");

    // محاكاة طلب API
    setTimeout(() => {
      setStatus("success");
      setEmail("");

      // إعادة تعيين الحالة بعد 3 ثوانٍ
      setTimeout(() => {
        setStatus("idle");
      }, 3000);
    }, 1500);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {" "}
      <h1 className="font-bold items-center text-2xl flex justify-center text-center my-5">
        News letter
      </h1>
      {/* تحسين العرض والتوسيط */}
      <div className="bg-white backdrop-blur-md rounded-2xl p-6 border border-slate-700/50 shadow-xl">
        {/* Header */}
        <div className="flex items-center space-x-3 mb-3">
          <div className="p-2 bg-emerald-500/10 rounded-lg">
            <FiMail className="text-emerald-400 text-xl" />
          </div>
          <h4 className="text-lg font-bold text-white tracking-wide">
            Newsletter
          </h4>
        </div>

        <p className="text-slate-400 text-sm mb-6 leading-relaxed">
          Subscribe to our weekly newsletter to get special offers, fresh
          updates, and exclusive content delivered to your inbox.
        </p>

        <form onSubmit={handleSubscribe} className="space-y-4">
          <div className="relative group">
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError(""); // إخفاء الخطأ عند الكتابة
              }}
              placeholder="Enter your email address"
              disabled={status === "loading" || status === "success"}
              className={`w-full px-4 py-3.5 bg-slate-900/80 border rounded-xl text-slate-300 placeholder-slate-500 focus:outline-none focus:ring-2 transition-all duration-300
                ${
                  error
                    ? "border-red-500/50 focus:border-red-500 focus:ring-red-500/20"
                    : "border-slate-700 focus:border-emerald-500 focus:ring-emerald-500/20 group-hover:border-slate-600"
                }
                disabled:opacity-60 disabled:cursor-not-allowed
              `}
            />
          </div>

          {/* Error Message */}
          {error && (
            <p className="text-xs text-red-400 ml-1 animate-pulse">{error}</p>
          )}

          <button
            type="submit"
            disabled={status === "loading" || status === "success"}
            className={`w-full flex items-center justify-center space-x-2 py-3.5 px-4 rounded-xl font-semibold transition-all duration-300 transform active:scale-[0.98]
              ${
                status === "success"
                  ? "bg-green-600 text-white cursor-default"
                  : "bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-lg hover:shadow-emerald-500/25"
              }
              disabled:opacity-80 disabled:cursor-not-allowed
            `}
          >
            {status === "loading" ? (
              <>
                <FiLoader className="text-lg animate-spin" />
                <span>Processing...</span>
              </>
            ) : status === "success" ? (
              <>
                <FiCheck className="text-xl" />
                <span>Subscribed Successfully!</span>
              </>
            ) : (
              <>
                <FiSend className="text-lg" />
                <span>Subscribe Now</span>
              </>
            )}
          </button>
        </form>

        <p className="text-[11px] text-slate-500 mt-4 text-center">
          No spam, we promise. Unsubscribe at any time.
        </p>
      </div>
    </div>
  );
};

export default Newsletter;
