import React from "react";
import { FiHome, FiArrowLeft, FiAlertCircle } from "react-icons/fi";

const NotFound = () => {
  // دالة للعودة للصفحة السابقة
  const goBack = () => {
    window.history.back();
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* --- خلفية متحركة وتأثيرات ضوئية --- */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* دائرة خضراء علوية */}
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-emerald-600/10 blur-[100px] animate-pulse"></div>
        {/* دائرة سماوية سفلية */}
        <div className="absolute top-[20%] right-[0%] w-[30%] h-[30%] rounded-full bg-teal-600/10 blur-[100px] animate-pulse animation-delay-2000"></div>
        {/* شبكة خفيفة في الخلفية */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
      </div>

      {/* --- المحتوى الرئيسي --- */}
      <div className="relative z-10 max-w-2xl w-full text-center">
        {/* حاوية الرقم 404 */}
        <div className="relative inline-block">
          <h1 className="text-[150px] md:text-[200px] font-black leading-none tracking-tighter bg-gradient-to-b from-emerald-400 via-teal-500 to-slate-900 bg-clip-text text-transparent select-none drop-shadow-2xl">
            404
          </h1>

          {/* أيقونة تعجب عائمة */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-emerald-500/10 text-[180px] md:text-[240px] animate-bounce-slow pointer-events-none">
            <FiAlertCircle />
          </div>
        </div>

        {/* النصوص */}
        <div className="space-y-4 mt-[-20px] md:mt-[-40px] relative z-20">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Oops! Page not found
          </h2>
          <p className="text-slate-400 text-lg max-w-md mx-auto leading-relaxed">
            The page you are looking for might have been removed, had its name
            changed, or is temporarily unavailable.
          </p>
        </div>

        {/* الأزرار */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
          {/* زر العودة للرئيسية */}
          <a
            href="/"
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            <FiHome className="text-xl group-hover:-translate-y-0.5 transition-transform" />
            <span>Back to Home</span>
          </a>

          {/* زر العودة للخلف */}
          <button
            onClick={goBack}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-slate-800 text-slate-300 border border-slate-700 font-semibold hover:bg-slate-700 hover:text-white hover:border-slate-600 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <FiArrowLeft className="text-xl" />
            <span>Go Back</span>
          </button>
        </div>

        {/* نص سفلي صغير */}
        <div className="mt-12 pt-8 border-t border-slate-800/50">
          <p className="text-slate-600 text-sm font-mono">
            Error Code: 404_NOT_FOUND
          </p>
        </div>
      </div>

      {/* --- تنسيقات إضافية للأنيميشن --- */}
      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translate(-50%, -55%); }
          50% { transform: translate(-50%, -45%); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 6s infinite ease-in-out;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
};

export default NotFound;
