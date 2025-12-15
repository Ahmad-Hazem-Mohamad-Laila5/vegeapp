import React, { useState } from "react";
import {
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiYoutube,
  FiMail,
  FiPhone,
  FiMapPin,
  FiSend,
  FiHeart,
  FiShield,
  FiTruck,
  FiClock,
  FiArrowUp,
  FiCheck,
} from "react-icons/fi";
import {
  FaCcMastercard,
  FaCcApplePay,
  FaCcPaypal,
  FaCcAmex,
} from "react-icons/fa";
import { RiVisaFill } from "react-icons/ri";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Social Links with colors
  const socialLinks = [
    {
      icon: FiFacebook,
      url: "https://www.facebook.com/",
      color: "hover:bg-blue-600",
      label: "Facebook",
    },
    {
      icon: FiTwitter,
      url: "https://twitter.com/",
      color: "hover:bg-sky-500",
      label: "Twitter",
    },
    {
      icon: FiInstagram,
      url: "https://www.instagram.com/",
      color: "hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-500",
      label: "Instagram",
    },
    {
      icon: FiYoutube,
      url: "https://www.youtube.com/",
      color: "hover:bg-red-600",
      label: "YouTube",
    },
  ];

  // Quick Links
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Items", path: "/items" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "FAQs", path: "/faqs" },
  ];

  // Features
  const features = [
    {
      icon: FiTruck,
      title: "Free Shipping",
      desc: "On orders over $50",
    },
    {
      icon: FiShield,
      title: "Secure Payment",
      desc: "100% Protected",
    },
    {
      icon: FiClock,
      title: "24/7 Support",
      desc: "Dedicated support",
    },
  ];

  // Payment Methods
  const paymentMethods = [
    { icon: RiVisaFill, name: "Visa" },
    { icon: FaCcMastercard, name: "Mastercard" },
    { icon: FaCcApplePay, name: "Apple Pay" },
    { icon: FaCcPaypal, name: "PayPal" },
    { icon: FaCcAmex, name: "Amex" },
  ];

  // Newsletter submission
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail("");
      }, 3000);
    }
  };

  // Scroll to top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Show scroll button on scroll
  React.useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Features Bar */}
      <div className="bg-gradient-to-r from-emerald-50 via-green-50 to-teal-50 border-y border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center space-x-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 group"
              >
                <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="text-2xl text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-lg">
                    {feature.title}
                  </h4>
                  <p className="text-sm text-slate-600">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <footer className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-300 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-96 h-96 bg-emerald-500/5 rounded-full -top-48 -right-48 animate-pulse"></div>
          <div className="absolute w-80 h-80 bg-green-500/5 rounded-full -bottom-40 -left-40 animate-pulse animation-delay-1000"></div>
          <div className="absolute w-64 h-64 bg-teal-500/5 rounded-full top-1/2 left-1/2 animate-pulse animation-delay-2000"></div>
        </div>

        {/* Decorative Top Border */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          {/* Main Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Brand Section - spans 4 columns */}
            <div className="lg:col-span-4 space-y-6">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold mb-2">
                  <span className="bg-gradient-to-r from-emerald-400 via-green-400 to-teal-400 bg-clip-text text-transparent">
                    Hazem
                  </span>{" "}
                  <span className="text-white">Market</span>
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full"></div>
              </div>

              <p className="text-slate-400 leading-relaxed text-sm lg:text-base">
                Bringing you the freshest organic produce since 2010. Our
                mission is to deliver farm-fresh goodness straight to your
                doorstep with love and care.
              </p>

              {/* Social Links */}
              <div>
                <p className="text-sm font-semibold text-slate-300 mb-3">
                  Connect With Us
                </p>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit our ${social.label} page`}
                      className={`group relative w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg ${social.color}`}
                    >
                      <social.icon className="text-xl text-slate-300 group-hover:text-white transition-colors" />
                      <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-700 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        {social.label}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Links - spans 3 columns */}
            <div className="lg:col-span-3">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                <span className="w-1 h-6 bg-gradient-to-b from-emerald-500 to-green-500 rounded-full mr-3"></span>
                Quick Links
              </h3>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.path}
                      className="group flex items-center text-slate-400 hover:text-emerald-400 transition-all duration-300"
                    >
                      <span className="w-0 h-0.5 bg-emerald-500 group-hover:w-4 transition-all duration-300 mr-0 group-hover:mr-2 rounded-full"></span>
                      <span className="text-sm lg:text-base group-hover:translate-x-1 transition-transform duration-300">
                        {link.name}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info - spans 5 columns */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                  <span className="w-1 h-6 bg-gradient-to-b from-emerald-500 to-green-500 rounded-full mr-3"></span>
                  Contact Us
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start space-x-4 group">
                    <div className="flex-shrink-0 w-10 h-10 bg-slate-800 group-hover:bg-emerald-600 rounded-lg flex items-center justify-center transition-colors duration-300">
                      <FiMapPin className="text-emerald-400 group-hover:text-white transition-colors" />
                    </div>
                    <div className="flex-1">
                      <p className="text-slate-300 text-sm lg:text-base">
                        123 Fresh Street, Organic District
                      </p>
                      <p className="text-slate-500 text-xs mt-1">
                        City, State 12345
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start space-x-4 group">
                    <div className="flex-shrink-0 w-10 h-10 bg-slate-800 group-hover:bg-emerald-600 rounded-lg flex items-center justify-center transition-colors duration-300">
                      <FiPhone className="text-emerald-400 group-hover:text-white transition-colors" />
                    </div>
                    <div className="flex-1">
                      <p className="text-slate-300 text-sm lg:text-base">
                        +1 (548) 887-4887
                      </p>
                      <p className="text-slate-500 text-xs mt-1">
                        Mon-Fri 9am-6pm
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start space-x-4 group">
                    <div className="flex-shrink-0 w-10 h-10 bg-slate-800 group-hover:bg-emerald-600 rounded-lg flex items-center justify-center transition-colors duration-300">
                      <FiMail className="text-emerald-400 group-hover:text-white transition-colors" />
                    </div>
                    <div className="flex-1">
                      <p className="text-slate-300 text-sm lg:text-base">
                        info@hazemmarket.com
                      </p>
                      <p className="text-slate-500 text-xs mt-1">
                        24/7 Email Support
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Newsletter */}
              {/* <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50">
                <div className="flex items-center space-x-2 mb-3">
                  <FiMail className="text-emerald-400 text-xl" />
                  <h4 className="text-lg font-bold text-white">Newsletter</h4>
                </div>
                <p className="text-slate-400 text-sm mb-4">
                  Subscribe to get special offers and updates
                </p>

                <form onSubmit={handleSubscribe} className="space-y-3">
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-slate-300 placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={subscribed}
                    className={`w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl font-semibold transition-all duration-300 ${
                      subscribed
                        ? "bg-green-600 text-white"
                        : "bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white shadow-lg hover:shadow-xl"
                    }`}
                  >
                    {subscribed ? (
                      <>
                        <FiCheck className="text-xl" />
                        <span>Subscribed!</span>
                      </>
                    ) : (
                      <>
                        <FiSend className="text-lg" />
                        <span>Subscribe Now</span>
                      </>
                    )}
                  </button>
                </form>

                <p className="text-xs text-slate-500 mt-3 leading-relaxed">
                  By subscribing, you agree to our Privacy Policy and consent to
                  receive updates.
                </p>
              </div> */}
            </div>
          </div>

          {/* Payment Methods & Bottom Bar */}
          <div className="mt-12 pt-8 border-t border-slate-700/50 space-y-6">
            {/* Payment Methods */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <p className="text-sm text-slate-400 mb-3 flex items-center justify-center md:justify-start space-x-2">
                  <FiShield className="text-emerald-400" />
                  <span>Secure Payment Methods</span>
                </p>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                  {paymentMethods.map((method, index) => (
                    <div
                      key={index}
                      className="group relative w-14 h-10 bg-white rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-md"
                      title={method.name}
                    >
                      <method.icon className="text-2xl text-slate-700" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Trust Badges */}
              <div className="flex items-center space-x-4">
                <div className="px-4 py-2 bg-slate-800 rounded-lg border border-emerald-500/30">
                  <p className="text-xs text-emerald-400 font-semibold">
                    SSL Secured
                  </p>
                </div>
                <div className="px-4 py-2 bg-slate-800 rounded-lg border border-emerald-500/30">
                  <p className="text-xs text-emerald-400 font-semibold">
                    100% Safe
                  </p>
                </div>
              </div>
            </div>

            {/* Copyright */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-800">
              <p className="text-sm text-slate-500 text-center md:text-left">
                © {new Date().getFullYear()} Hazem Market. All rights reserved.
              </p>

              <div className="flex items-center space-x-2 text-sm text-slate-500">
                <span>Designed with</span>
                <FiHeart className="text-red-500 animate-pulse" />
                <span>by</span>
                <a
                  href="https://github.com/hazemlaila"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
                >
                  Hazem Laila
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white rounded-full shadow-2xl hover:shadow-emerald-500/50 flex items-center justify-center transition-all duration-300 hover:scale-110 group"
          aria-label="Scroll to top"
        >
          <FiArrowUp className="text-xl group-hover:-translate-y-1 transition-transform duration-300" />
        </button>
      )}

      {/* Custom Animations */}
      <style>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }

        .animation-delay-1000 {
          animation-delay: 1s;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        @media (max-width: 768px) {
          .lg\\:col-span-4,
          .lg\\:col-span-3,
          .lg\\:col-span-5 {
            grid-column: span 1;
          }
        }
      `}</style>
    </>
  );
};

export default Footer;
// import React, { useState } from "react";
// import {
//   FiFacebook,
//   FiInstagram,
//   FiTwitter,
//   FiYoutube,
//   FiMail,
//   FiPhone,
//   FiMapPin,
//   FiSend,
//   FiHeart,
//   FiShield,
//   FiTruck, // لم تعد مستخدمة ولكن تم الإبقاء عليها في حال الحاجة
//   FiClock, // لم تعد مستخدمة
//   FiArrowUp,
//   FiCheck,
// } from "react-icons/fi";
// import {
//   FaCcMastercard,
//   FaCcApplePay,
//   FaCcPaypal,
//   FaCcAmex,
// } from "react-icons/fa";
// import { RiVisaFill } from "react-icons/ri";

// const Footer = () => {
//   const [email, setEmail] = useState("");
//   const [subscribed, setSubscribed] = useState(false);
//   const [showScrollTop, setShowScrollTop] = useState(false);

//   // Social Links with colors (لم تتغير)
//   const socialLinks = [
//     {
//       icon: FiFacebook,
//       url: "https://www.facebook.com/",
//       color: "hover:bg-blue-600",
//       label: "Facebook",
//     },
//     {
//       icon: FiTwitter,
//       url: "https://twitter.com/",
//       color: "hover:bg-sky-500",
//       label: "Twitter",
//     },
//     {
//       icon: FiInstagram,
//       url: "https://www.instagram.com/",
//       color: "hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-500",
//       label: "Instagram",
//     },
//     {
//       icon: FiYoutube,
//       url: "https://www.youtube.com/",
//       color: "hover:bg-red-600",
//       label: "YouTube",
//     },
//   ];

//   // Quick Links (لم تتغير)
//   const quickLinks = [
//     { name: "Home", path: "/" },
//     { name: "Items", path: "/items" },
//     { name: "About Us", path: "/about" },
//     { name: "Contact", path: "/contact" },
//     { name: "FAQs", path: "/faqs" },
//   ];

//   // Payment Methods (لم تتغير)
//   const paymentMethods = [
//     { icon: RiVisaFill, name: "Visa" },
//     { icon: FaCcMastercard, name: "Mastercard" },
//     { icon: FaCcApplePay, name: "Apple Pay" },
//     { icon: FaCcPaypal, name: "PayPal" },
//     { icon: FaCcAmex, name: "Amex" },
//   ];

//   // Newsletter submission (لم تتغير)
//   const handleSubscribe = (e) => {
//     e.preventDefault();
//     if (email) {
//       setSubscribed(true);
//       setTimeout(() => {
//         setSubscribed(false);
//         setEmail("");
//       }, 3000);
//     }
//   };

//   // Scroll to top (لم تتغير)
//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   // Show scroll button on scroll (لم تتغير)
//   React.useEffect(() => {
//     const handleScroll = () => {
//       setShowScrollTop(window.scrollY > 400);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <>
//       {/* تم حذف قسم "Features Bar" (المربعات العلوية) بالكامل
//        */}

//       {/* Main Footer */}
//       <footer className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-300 overflow-hidden">
//         {/* Animated Background Elements (لم تتغير) */}
//         <div className="absolute inset-0 overflow-hidden pointer-events-none">
//           <div className="absolute w-96 h-96 bg-emerald-500/5 rounded-full -top-48 -right-48 animate-pulse"></div>
//           <div className="absolute w-80 h-80 bg-green-500/5 rounded-full -bottom-40 -left-40 animate-pulse animation-delay-1000"></div>
//           <div className="absolute w-64 h-64 bg-teal-500/5 rounded-full top-1/2 left-1/2 animate-pulse animation-delay-2000"></div>
//         </div>

//         {/* Decorative Top Border (لم تتغير) */}
//         <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent"></div>

//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
//           {/* New Central Newsletter Section - قسم النيوزليتر الجديد في المنتصف */}
//           <div className="mb-12">
//             <div className="max-w-xl mx-auto text-center bg-slate-800/70 backdrop-blur-sm rounded-3xl p-8 md:p-10 border border-slate-700/50 shadow-2xl shadow-emerald-900/50">
//               <div className="flex items-center justify-center space-x-2 rtl:space-x-reverse mb-3">
//                 <FiMail className="text-emerald-400 text-2xl" />
//                 <h4 className="text-2xl font-bold text-white">
//                   اشترك في النشرة الإخبارية
//                 </h4>
//               </div>
//               <p className="text-slate-400 text-base mb-6">
//                 كن أول من يعلم بآخر عروضنا، المنتجات الجديدة، والخصومات الحصرية!
//               </p>

//               <form onSubmit={handleSubscribe} className="space-y-4">
//                 <div className="relative">
//                   <input
//                     type="email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     placeholder="أدخل بريدك الإلكتروني"
//                     className="w-full px-5 py-3 bg-slate-900 border border-slate-700 rounded-xl text-slate-300 placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all text-center"
//                     required
//                     aria-label="Email address for newsletter"
//                   />
//                 </div>
//                 <button
//                   type="submit"
//                   disabled={subscribed}
//                   className={`w-full flex items-center justify-center space-x-2 rtl:space-x-reverse py-3 px-4 rounded-xl font-semibold transition-all duration-300 ${
//                     subscribed
//                       ? "bg-green-600 text-white cursor-not-allowed"
//                       : "bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white shadow-lg hover:shadow-xl shadow-emerald-500/30"
//                   }`}
//                 >
//                   {subscribed ? (
//                     <>
//                       <FiCheck className="text-xl" />
//                       <span>تم الاشتراك بنجاح!</span>
//                     </>
//                   ) : (
//                     <>
//                       <FiSend className="text-lg" />
//                       <span>اشترك الآن</span>
//                     </>
//                   )}
//                 </button>
//               </form>

//               <p className="text-xs text-slate-500 mt-4 leading-relaxed">
//                 بالاشتراك، أنت توافق على سياسة الخصوصية الخاصة بنا واستلام
//                 التحديثات.
//               </p>
//             </div>
//           </div>
//           {/* نهاية قسم النيوزليتر الجديد */}

//           {/* Main Grid for Links and Contact */}
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-10 gap-8 lg:gap-12 pt-8 border-t border-slate-700/50">
//             {/* Brand Section - spans 4 columns */}
//             <div className="lg:col-span-4 space-y-6">
//               <div>
//                 <h2 className="text-3xl lg:text-4xl font-bold mb-2">
//                   <span className="bg-gradient-to-r from-emerald-400 via-green-400 to-teal-400 bg-clip-text text-transparent">
//                     Hazem
//                   </span>{" "}
//                   <span className="text-white">Market</span>
//                 </h2>
//                 <div className="w-20 h-1 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full"></div>
//               </div>

//               <p className="text-slate-400 leading-relaxed text-sm lg:text-base">
//                 Bringing you the freshest organic produce since 2010. Our
//                 mission is to deliver farm-fresh goodness straight to your
//                 doorstep with love and care.
//               </p>

//               {/* Social Links */}
//               <div>
//                 <p className="text-sm font-semibold text-slate-300 mb-3">
//                   Connect With Us
//                 </p>
//                 <div className="flex flex-wrap gap-3">
//                   {socialLinks.map((social, index) => (
//                     <a
//                       key={index}
//                       href={social.url}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       aria-label={`Visit our ${social.label} page`}
//                       className={`group relative w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg ${social.color}`}
//                     >
//                       <social.icon className="text-xl text-slate-300 group-hover:text-white transition-colors" />
//                       <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-700 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
//                         {social.label}
//                       </span>
//                     </a>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Quick Links - spans 3 columns */}
//             <div className="lg:col-span-3">
//               <h3 className="text-xl font-bold text-white mb-6 flex items-center">
//                 <span className="w-1 h-6 bg-gradient-to-b from-emerald-500 to-green-500 rounded-full mr-3"></span>
//                 Quick Links
//               </h3>
//               <ul className="space-y-3">
//                 {quickLinks.map((link, index) => (
//                   <li key={index}>
//                     <a
//                       href={link.path}
//                       className="group flex items-center text-slate-400 hover:text-emerald-400 transition-all duration-300"
//                     >
//                       <span className="w-0 h-0.5 bg-emerald-500 group-hover:w-4 transition-all duration-300 mr-0 group-hover:mr-2 rounded-full"></span>
//                       <span className="text-sm lg:text-base group-hover:translate-x-1 transition-transform duration-300">
//                         {link.name}
//                       </span>
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             {/* Contact Info - spans 3 columns */}
//             <div className="lg:col-span-3">
//               <h3 className="text-xl font-bold text-white mb-6 flex items-center">
//                 <span className="w-1 h-6 bg-gradient-to-b from-emerald-500 to-green-500 rounded-full mr-3"></span>
//                 Contact Us
//               </h3>
//               <ul className="space-y-4">
//                 <li className="flex items-start space-x-4 group rtl:space-x-reverse">
//                   <div className="flex-shrink-0 w-10 h-10 bg-slate-800 group-hover:bg-emerald-600 rounded-lg flex items-center justify-center transition-colors duration-300">
//                     <FiMapPin className="text-emerald-400 group-hover:text-white transition-colors" />
//                   </div>
//                   <div className="flex-1">
//                     <p className="text-slate-300 text-sm lg:text-base">
//                       123 Fresh Street, Organic District
//                     </p>
//                     <p className="text-slate-500 text-xs mt-1">
//                       City, State 12345
//                     </p>
//                   </div>
//                 </li>
//                 <li className="flex items-start space-x-4 group rtl:space-x-reverse">
//                   <div className="flex-shrink-0 w-10 h-10 bg-slate-800 group-hover:bg-emerald-600 rounded-lg flex items-center justify-center transition-colors duration-300">
//                     <FiPhone className="text-emerald-400 group-hover:text-white transition-colors" />
//                   </div>
//                   <div className="flex-1">
//                     <p className="text-slate-300 text-sm lg:text-base">
//                       +1 (548) 887-4887
//                     </p>
//                     <p className="text-slate-500 text-xs mt-1">
//                       Mon-Fri 9am-6pm
//                     </p>
//                   </div>
//                 </li>
//                 <li className="flex items-start space-x-4 group rtl:space-x-reverse">
//                   <div className="flex-shrink-0 w-10 h-10 bg-slate-800 group-hover:bg-emerald-600 rounded-lg flex items-center justify-center transition-colors duration-300">
//                     <FiMail className="text-emerald-400 group-hover:text-white transition-colors" />
//                   </div>
//                   <div className="flex-1">
//                     <p className="text-slate-300 text-sm lg:text-base">
//                       info@hazemmarket.com
//                     </p>
//                     <p className="text-slate-500 text-xs mt-1">
//                       24/7 Email Support
//                     </p>
//                   </div>
//                 </li>
//               </ul>
//             </div>
//           </div>

//           {/* Payment Methods & Bottom Bar (لم يتغير) */}
//           <div className="mt-12 pt-8 border-t border-slate-700/50 space-y-6">
//             {/* Payment Methods */}
//             <div className="flex flex-col md:flex-row items-center justify-between gap-6">
//               <div className="text-center md:text-left">
//                 <p className="text-sm text-slate-400 mb-3 flex items-center justify-center md:justify-start space-x-2 rtl:space-x-reverse">
//                   <FiShield className="text-emerald-400" />
//                   <span>Secure Payment Methods</span>
//                 </p>
//                 <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
//                   {paymentMethods.map((method, index) => (
//                     <div
//                       key={index}
//                       className="group relative w-14 h-10 bg-white rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-md"
//                       title={method.name}
//                     >
//                       <method.icon className="text-2xl text-slate-700" />
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Trust Badges */}
//               <div className="flex items-center space-x-4">
//                 <div className="px-4 py-2 bg-slate-800 rounded-lg border border-emerald-500/30">
//                   <p className="text-xs text-emerald-400 font-semibold">
//                     SSL Secured
//                   </p>
//                 </div>
//                 <div className="px-4 py-2 bg-slate-800 rounded-lg border border-emerald-500/30">
//                   <p className="text-xs text-emerald-400 font-semibold">
//                     100% Safe
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Copyright */}
//             <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-800">
//               <p className="text-sm text-slate-500 text-center md:text-left">
//                 © {new Date().getFullYear()} Hazem Market. All rights reserved.
//               </p>

//               <div className="flex items-center space-x-2 text-sm text-slate-500 rtl:space-x-reverse">
//                 <span>Designed with</span>
//                 <FiHeart className="text-red-500 animate-pulse" />
//                 <span>by</span>
//                 <a
//                   href="https://github.com/hazemlaila"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
//                 >
//                   Hazem Laila
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>
//       </footer>

//       {/* Scroll to Top Button (لم يتغير) */}
//       {showScrollTop && (
//         <button
//           onClick={scrollToTop}
//           className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white rounded-full shadow-2xl hover:shadow-emerald-500/50 flex items-center justify-center transition-all duration-300 hover:scale-110 group"
//           aria-label="Scroll to top"
//         >
//           <FiArrowUp className="text-xl group-hover:-translate-y-1 transition-transform duration-300" />
//         </button>
//       )}

//       {/* Custom Animations (تم الحفاظ عليها) */}
//       <style>{`
//         /* ... Custom Animations CSS ... */
//         @keyframes pulse {
//           0%, 100% {
//             opacity: 1;
//           }
//           50% {
//             opacity: 0.5;
//           }
//         }

//         .animation-delay-1000 {
//           animation-delay: 1s;
//         }

//         .animation-delay-2000 {
//           animation-delay: 2s;
//         }

//         /* Adjusting for the new 10-column grid */
//         @media (min-width: 1024px) {
//           .lg\\:col-span-4 {
//             grid-column: span 4 / span 4;
//           }
//           .lg\\:col-span-3 {
//             grid-column: span 3 / span 3;
//           }
//         }
//         /* Adding RTL support for a cleaner appearance */
//         .rtl\\:space-x-reverse > * + * {
//             margin-right: 1rem !important;
//             margin-left: 0 !important;
//         }
//       `}</style>
//     </>
//   );
// };

// export default Footer;

// import React, { useState } from "react";
// import {
//   FiFacebook,
//   FiInstagram,
//   FiTwitter,
//   FiYoutube,
//   FiMail,
//   FiPhone,
//   FiMapPin,
//   FiSend,
//   FiHeart,
//   FiShield,
//   FiTruck,
//   FiClock,
//   FiArrowUp,
//   FiCheck,
// } from "react-icons/fi";
// import {
//   FaCcMastercard,
//   FaCcApplePay,
//   FaCcPaypal,
//   FaCcAmex,
// } from "react-icons/fa";
// import { RiVisaFill } from "react-icons/ri";

// const Footer = () => {
//   const [email, setEmail] = useState("");
//   const [subscribed, setSubscribed] = useState(false);
//   const [showScrollTop, setShowScrollTop] = useState(false);

//   // Social Links with colors
//   const socialLinks = [
//     {
//       icon: FiFacebook,
//       url: "https://www.facebook.com/",
//       color: "hover:bg-blue-600",
//       label: "Facebook",
//     },
//     {
//       icon: FiTwitter,
//       url: "https://twitter.com/",
//       color: "hover:bg-sky-500",
//       label: "Twitter",
//     },
//     {
//       icon: FiInstagram,
//       url: "https://www.instagram.com/",
//       color: "hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-500",
//       label: "Instagram",
//     },
//     {
//       icon: FiYoutube,
//       url: "https://www.youtube.com/",
//       color: "hover:bg-red-600",
//       label: "YouTube",
//     },
//   ];

//   // Quick Links
//   const quickLinks = [
//     { name: "Home", path: "/" },
//     { name: "Items", path: "/items" },
//     { name: "About Us", path: "/about" },
//     { name: "Contact", path: "/contact" },
//     { name: "FAQs", path: "/faqs" },
//   ];

//   // Features
//   const features = [
//     {
//       icon: FiTruck,
//       title: "Free Shipping",
//       desc: "On orders over $50",
//     },
//     {
//       icon: FiShield,
//       title: "Secure Payment",
//       desc: "100% Protected",
//     },
//     {
//       icon: FiClock,
//       title: "24/7 Support",
//       desc: "Dedicated support",
//     },
//   ];

//   // Payment Methods
//   const paymentMethods = [
//     { icon: RiVisaFill, name: "Visa" },
//     { icon: FaCcMastercard, name: "Mastercard" },
//     { icon: FaCcApplePay, name: "Apple Pay" },
//     { icon: FaCcPaypal, name: "PayPal" },
//     { icon: FaCcAmex, name: "Amex" },
//   ];

//   // Newsletter submission
//   const handleSubscribe = (e) => {
//     e.preventDefault();
//     if (email) {
//       setSubscribed(true);
//       setTimeout(() => {
//         setSubscribed(false);
//         setEmail("");
//       }, 3000);
//     }
//   };

//   // Scroll to top
//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   // Show scroll button on scroll
//   React.useEffect(() => {
//     const handleScroll = () => {
//       setShowScrollTop(window.scrollY > 400);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <>
//       {/* Features Bar */}
//       <div className="bg-gradient-to-r from-emerald-50 via-green-50 to-teal-50 border-y border-emerald-100">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             {features.map((feature, index) => (
//               <div
//                 key={index}
//                 className="flex items-center space-x-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 group"
//               >
//                 <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
//                   <feature.icon className="text-2xl text-white" />
//                 </div>
//                 <div>
//                   <h4 className="font-bold text-slate-800 text-lg">
//                     {feature.title}
//                   </h4>
//                   <p className="text-sm text-slate-600">{feature.desc}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Main Footer */}
//       <footer className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-300 overflow-hidden">
//         {/* Animated Background Elements */}
//         <div className="absolute inset-0 overflow-hidden pointer-events-none">
//           <div className="absolute w-96 h-96 bg-emerald-500/5 rounded-full -top-48 -right-48 animate-pulse"></div>
//           <div className="absolute w-80 h-80 bg-green-500/5 rounded-full -bottom-40 -left-40 animate-pulse animation-delay-1000"></div>
//           <div className="absolute w-64 h-64 bg-teal-500/5 rounded-full top-1/2 left-1/2 animate-pulse animation-delay-2000"></div>
//         </div>

//         {/* Decorative Top Border */}
//         <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent"></div>

//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
//           {/* Main Grid */}
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
//             {/* Brand Section - spans 4 columns */}
//             <div className="lg:col-span-4 space-y-6">
//               <div>
//                 <h2 className="text-3xl lg:text-4xl font-bold mb-2">
//                   <span className="bg-gradient-to-r from-emerald-400 via-green-400 to-teal-400 bg-clip-text text-transparent">
//                     Hazem
//                   </span>{" "}
//                   <span className="text-white">Market</span>
//                 </h2>
//                 <div className="w-20 h-1 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full"></div>
//               </div>

//               <p className="text-slate-400 leading-relaxed text-sm lg:text-base">
//                 Bringing you the freshest organic produce since 2010. Our
//                 mission is to deliver farm-fresh goodness straight to your
//                 doorstep with love and care.
//               </p>

//               {/* Social Links */}
//               <div>
//                 <p className="text-sm font-semibold text-slate-300 mb-3">
//                   Connect With Us
//                 </p>
//                 <div className="flex flex-wrap gap-3">
//                   {socialLinks.map((social, index) => (
//                     <a
//                       key={index}
//                       href={social.url}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       aria-label={`Visit our ${social.label} page`}
//                       className={`group relative w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg ${social.color}`}
//                     >
//                       <social.icon className="text-xl text-slate-300 group-hover:text-white transition-colors" />
//                       <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-700 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
//                         {social.label}
//                       </span>
//                     </a>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Quick Links - spans 3 columns */}
//             <div className="lg:col-span-3">
//               <h3 className="text-xl font-bold text-white mb-6 flex items-center">
//                 <span className="w-1 h-6 bg-gradient-to-b from-emerald-500 to-green-500 rounded-full mr-3"></span>
//                 Quick Links
//               </h3>
//               <ul className="space-y-3">
//                 {quickLinks.map((link, index) => (
//                   <li key={index}>
//                     <a
//                       href={link.path}
//                       className="group flex items-center text-slate-400 hover:text-emerald-400 transition-all duration-300"
//                     >
//                       <span className="w-0 h-0.5 bg-emerald-500 group-hover:w-4 transition-all duration-300 mr-0 group-hover:mr-2 rounded-full"></span>
//                       <span className="text-sm lg:text-base group-hover:translate-x-1 transition-transform duration-300">
//                         {link.name}
//                       </span>
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             {/* Contact Info - spans 5 columns */}
//             <div className="lg:col-span-5 space-y-6">
//               <div>
//                 <h3 className="text-xl font-bold text-white mb-6 flex items-center">
//                   <span className="w-1 h-6 bg-gradient-to-b from-emerald-500 to-green-500 rounded-full mr-3"></span>
//                   Contact Us
//                 </h3>
//                 <ul className="space-y-4">
//                   <li className="flex items-start space-x-4 group">
//                     <div className="flex-shrink-0 w-10 h-10 bg-slate-800 group-hover:bg-emerald-600 rounded-lg flex items-center justify-center transition-colors duration-300">
//                       <FiMapPin className="text-emerald-400 group-hover:text-white transition-colors" />
//                     </div>
//                     <div className="flex-1">
//                       <p className="text-slate-300 text-sm lg:text-base">
//                         123 Fresh Street, Organic District
//                       </p>
//                       <p className="text-slate-500 text-xs mt-1">
//                         City, State 12345
//                       </p>
//                     </div>
//                   </li>
//                   <li className="flex items-start space-x-4 group">
//                     <div className="flex-shrink-0 w-10 h-10 bg-slate-800 group-hover:bg-emerald-600 rounded-lg flex items-center justify-center transition-colors duration-300">
//                       <FiPhone className="text-emerald-400 group-hover:text-white transition-colors" />
//                     </div>
//                     <div className="flex-1">
//                       <p className="text-slate-300 text-sm lg:text-base">
//                         +1 (548) 887-4887
//                       </p>
//                       <p className="text-slate-500 text-xs mt-1">
//                         Mon-Fri 9am-6pm
//                       </p>
//                     </div>
//                   </li>
//                   <li className="flex items-start space-x-4 group">
//                     <div className="flex-shrink-0 w-10 h-10 bg-slate-800 group-hover:bg-emerald-600 rounded-lg flex items-center justify-center transition-colors duration-300">
//                       <FiMail className="text-emerald-400 group-hover:text-white transition-colors" />
//                     </div>
//                     <div className="flex-1">
//                       <p className="text-slate-300 text-sm lg:text-base">
//                         info@hazemmarket.com
//                       </p>
//                       <p className="text-slate-500 text-xs mt-1">
//                         24/7 Email Support
//                       </p>
//                     </div>
//                   </li>
//                 </ul>
//               </div>

//               {/* Newsletter */}
//               <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50">
//                 <div className="flex items-center space-x-2 mb-3">
//                   <FiMail className="text-emerald-400 text-xl" />
//                   <h4 className="text-lg font-bold text-white">Newsletter</h4>
//                 </div>
//                 <p className="text-slate-400 text-sm mb-4">
//                   Subscribe to get special offers and updates
//                 </p>

//                 <form onSubmit={handleSubscribe} className="space-y-3">
//                   <div className="relative">
//                     <input
//                       type="email"
//                       value={email}
//                       onChange={(e) => setEmail(e.target.value)}
//                       placeholder="Enter your email"
//                       className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-slate-300 placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
//                       required
//                     />
//                   </div>
//                   <button
//                     type="submit"
//                     disabled={subscribed}
//                     className={`w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl font-semibold transition-all duration-300 ${
//                       subscribed
//                         ? "bg-green-600 text-white"
//                         : "bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white shadow-lg hover:shadow-xl"
//                     }`}
//                   >
//                     {subscribed ? (
//                       <>
//                         <FiCheck className="text-xl" />
//                         <span>Subscribed!</span>
//                       </>
//                     ) : (
//                       <>
//                         <FiSend className="text-lg" />
//                         <span>Subscribe Now</span>
//                       </>
//                     )}
//                   </button>
//                 </form>

//                 <p className="text-xs text-slate-500 mt-3 leading-relaxed">
//                   By subscribing, you agree to our Privacy Policy and consent to
//                   receive updates.
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Payment Methods & Bottom Bar */}
//           <div className="mt-12 pt-8 border-t border-slate-700/50 space-y-6">
//             {/* Payment Methods */}
//             <div className="flex flex-col md:flex-row items-center justify-between gap-6">
//               <div className="text-center md:text-left">
//                 <p className="text-sm text-slate-400 mb-3 flex items-center justify-center md:justify-start space-x-2">
//                   <FiShield className="text-emerald-400" />
//                   <span>Secure Payment Methods</span>
//                 </p>
//                 <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
//                   {paymentMethods.map((method, index) => (
//                     <div
//                       key={index}
//                       className="group relative w-14 h-10 bg-white rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-md"
//                       title={method.name}
//                     >
//                       <method.icon className="text-2xl text-slate-700" />
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Trust Badges */}
//               <div className="flex items-center space-x-4">
//                 <div className="px-4 py-2 bg-slate-800 rounded-lg border border-emerald-500/30">
//                   <p className="text-xs text-emerald-400 font-semibold">
//                     SSL Secured
//                   </p>
//                 </div>
//                 <div className="px-4 py-2 bg-slate-800 rounded-lg border border-emerald-500/30">
//                   <p className="text-xs text-emerald-400 font-semibold">
//                     100% Safe
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Copyright */}
//             <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-800">
//               <p className="text-sm text-slate-500 text-center md:text-left">
//                 © {new Date().getFullYear()} Hazem Market. All rights reserved.
//               </p>

//               <div className="flex items-center space-x-2 text-sm text-slate-500">
//                 <span>Designed with</span>
//                 <FiHeart className="text-red-500 animate-pulse" />
//                 <span>by</span>
//                 <a
//                   href="https://github.com/hazemlaila"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
//                 >
//                   Hazem Laila
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>
//       </footer>

//       {/* Scroll to Top Button */}
//       {showScrollTop && (
//         <button
//           onClick={scrollToTop}
//           className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white rounded-full shadow-2xl hover:shadow-emerald-500/50 flex items-center justify-center transition-all duration-300 hover:scale-110 group"
//           aria-label="Scroll to top"
//         >
//           <FiArrowUp className="text-xl group-hover:-translate-y-1 transition-transform duration-300" />
//         </button>
//       )}

//       {/* Custom Animations */}
//       <style>{`
//         @keyframes pulse {
//           0%, 100% {
//             opacity: 1;
//           }
//           50% {
//             opacity: 0.5;
//           }
//         }

//         .animation-delay-1000 {
//           animation-delay: 1s;
//         }

//         .animation-delay-2000 {
//           animation-delay: 2s;
//         }

//         /* Re-enabling the grid structure for larger screens */
//         @media (min-width: 1024px) {
//           .lg\\:col-span-4 {
//             grid-column: span 4 / span 4;
//           }
//           .lg\\:col-span-3 {
//             grid-column: span 3 / span 3;
//           }
//           .lg\\:col-span-5 {
//             grid-column: span 5 / span 5;
//           }
//         }
//       `}</style>
//     </>
//   );
// };

// export default Footer;

// import React, { useState, useEffect } from "react";
// import {
//   FiFacebook,
//   FiInstagram,
//   FiTwitter,
//   FiYoutube,
//   FiMail,
//   FiPhone,
//   FiMapPin,
//   FiSend,
//   FiHeart,
//   FiShield,
//   FiTruck,
//   FiClock,
//   FiArrowUp,
//   FiCheck,
// } from "react-icons/fi";
// import {
//   FaCcMastercard,
//   FaCcApplePay,
//   FaCcPaypal,
//   FaCcAmex,
// } from "react-icons/fa";
// import { RiVisaFill } from "react-icons/ri";

// const Footer = () => {
//   const [email, setEmail] = useState("");
//   const [subscribed, setSubscribed] = useState(false);
//   const [showScrollTop, setShowScrollTop] = useState(false);

//   // Social Links
//   const socialLinks = [
//     {
//       icon: FiFacebook,
//       url: "#",
//       label: "Facebook",
//       color: "hover:text-blue-500",
//     },
//     {
//       icon: FiTwitter,
//       url: "#",
//       label: "Twitter",
//       color: "hover:text-sky-400",
//     },
//     {
//       icon: FiInstagram,
//       url: "#",
//       label: "Instagram",
//       color: "hover:text-pink-500",
//     },
//     {
//       icon: FiYoutube,
//       url: "#",
//       label: "YouTube",
//       color: "hover:text-red-500",
//     },
//   ];

//   // Quick Links
//   const quickLinks = [
//     { name: "Home", path: "/" },
//     { name: "Organic Items", path: "/items" },
//     { name: "Our Story", path: "/about" },
//     { name: "Contact Support", path: "/contact" },
//     { name: "FAQs", path: "/faqs" },
//   ];

//   // Features
//   const features = [
//     { icon: FiTruck, title: "Free Shipping", desc: "Orders over $50" },
//     { icon: FiShield, title: "Secure Payment", desc: "100% Protected" },
//     { icon: FiClock, title: "24/7 Support", desc: "Dedicated team" },
//   ];

//   // Payment Methods
//   const paymentMethods = [
//     { icon: RiVisaFill, name: "Visa" },
//     { icon: FaCcMastercard, name: "Mastercard" },
//     { icon: FaCcApplePay, name: "Apple Pay" },
//     { icon: FaCcPaypal, name: "PayPal" },
//     { icon: FaCcAmex, name: "Amex" },
//   ];

//   const handleSubscribe = (e) => {
//     e.preventDefault();
//     if (email) {
//       setSubscribed(true);
//       setTimeout(() => {
//         setSubscribed(false);
//         setEmail("");
//       }, 3000);
//     }
//   };

//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   useEffect(() => {
//     const handleScroll = () => {
//       setShowScrollTop(window.scrollY > 400);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <footer className="relative bg-[#0f172a] text-slate-300 font-sans selection:bg-emerald-500/30">
//       {/* Background Gradients */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-emerald-900/10 blur-[100px]" />
//         <div className="absolute top-[20%] right-[0%] w-[40%] h-[40%] rounded-full bg-teal-900/10 blur-[100px]" />
//       </div>

//       {/* Top Border Line */}
//       <div className="w-full h-px bg-gradient-to-r from-transparent via-emerald-800/50 to-transparent" />

//       <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-8">
//         {/* Top Section: Features Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
//           {features.map((feature, index) => (
//             <div
//               key={index}
//               className="group flex items-center gap-4 p-5 rounded-2xl bg-slate-800/40 border border-slate-700/50 hover:border-emerald-500/30 hover:bg-slate-800/60 transition-all duration-300"
//             >
//               <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 flex items-center justify-center border border-emerald-500/20 group-hover:scale-110 transition-transform duration-300">
//                 <feature.icon className="text-xl text-emerald-400" />
//               </div>
//               <div>
//                 <h4 className="font-bold text-slate-100">{feature.title}</h4>
//                 <p className="text-sm text-slate-500">{feature.desc}</p>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Main Content Grid (Bento Style) */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
//           {/* Brand & Description (4 Columns) */}
//           <div className="lg:col-span-4 flex flex-col justify-between space-y-8">
//             <div>
//               <h2 className="text-3xl font-bold tracking-tight text-white mb-4">
//                 Hazem<span className="text-emerald-500">.</span>Market
//               </h2>
//               <p className="text-slate-400 leading-relaxed text-sm lg:text-base max-w-sm">
//                 Experience the true taste of nature. We deliver premium organic
//                 produce directly from certified local farms to your kitchen
//                 table, ensuring freshness in every bite.
//               </p>
//             </div>

//             {/* Socials */}
//             <div className="flex gap-3">
//               {socialLinks.map((social, index) => (
//                 <a
//                   key={index}
//                   href={social.url}
//                   className={`w-10 h-10 rounded-lg bg-slate-800/50 flex items-center justify-center border border-slate-700 hover:border-slate-600 transition-all duration-300 group ${social.color}`}
//                   aria-label={social.label}
//                 >
//                   <social.icon className="text-lg transition-transform duration-300 group-hover:-translate-y-0.5" />
//                 </a>
//               ))}
//             </div>
//           </div>

//           {/* Links & Contact (4 Columns) */}
//           <div className="lg:col-span-4 grid grid-cols-2 gap-8">
//             {/* Navigation */}
//             <div>
//               <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-6">
//                 Explore
//               </h3>
//               <ul className="space-y-4">
//                 {quickLinks.map((link, idx) => (
//                   <li key={idx}>
//                     <a
//                       href={link.path}
//                       className="text-sm text-slate-400 hover:text-emerald-400 transition-colors duration-200 flex items-center gap-2 group"
//                     >
//                       <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/0 group-hover:bg-emerald-500 transition-all duration-300" />
//                       {link.name}
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             {/* Contact Small */}
//             <div>
//               <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-6">
//                 Visit Us
//               </h3>
//               <ul className="space-y-4 text-sm text-slate-400">
//                 <li className="flex gap-3">
//                   <FiMapPin className="text-emerald-500 shrink-0 mt-1" />
//                   <span>
//                     123 Organic Dist,
//                     <br />
//                     Fresh City, FC 12345
//                   </span>
//                 </li>
//                 <li className="flex gap-3">
//                   <FiPhone className="text-emerald-500 shrink-0 mt-1" />
//                   <span>+1 (548) 887-4887</span>
//                 </li>
//                 <li className="flex gap-3">
//                   <FiMail className="text-emerald-500 shrink-0 mt-1" />
//                   <span>help@hazem.market</span>
//                 </li>
//               </ul>
//             </div>
//           </div>

//           {/* Newsletter Card (4 Columns - Full Height Style) */}
//           <div className="lg:col-span-4">
//             <div className="h-full rounded-3xl bg-gradient-to-br from-emerald-900/40 to-slate-900/40 border border-emerald-500/20 p-6 relative overflow-hidden group">
//               {/* Decorative Blur */}
//               <div className="absolute -top-10 -right-10 w-32 h-32 bg-emerald-500/20 blur-[60px] group-hover:bg-emerald-500/30 transition-all duration-500" />

//               <div className="relative z-10 flex flex-col h-full justify-center text-center lg:text-left">
//                 <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-4 mx-auto lg:mx-0 text-emerald-400">
//                   <FiMail className="text-2xl" />
//                 </div>
//                 <h3 className="text-xl font-bold text-white mb-2">
//                   Weekly Freshness
//                 </h3>
//                 <p className="text-sm text-slate-400 mb-6">
//                   Subscribe for exclusive organic deals and healthy recipes.
//                 </p>

//                 <form onSubmit={handleSubscribe} className="space-y-3">
//                   <div className="relative group/input">
//                     <input
//                       type="email"
//                       value={email}
//                       onChange={(e) => setEmail(e.target.value)}
//                       placeholder="email@example.com"
//                       className="w-full bg-slate-950/50 border border-slate-700 text-slate-200 text-sm rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all placeholder:text-slate-600"
//                     />
//                   </div>
//                   <button
//                     type="submit"
//                     disabled={subscribed}
//                     className="w-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold py-3 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/20 hover:shadow-emerald-900/40 active:scale-[0.98]"
//                   >
//                     {subscribed ? (
//                       <>
//                         <FiCheck /> <span>Joined!</span>
//                       </>
//                     ) : (
//                       <>
//                         <span>Subscribe</span> <FiSend />
//                       </>
//                     )}
//                   </button>
//                 </form>
//                 <p className="text-[10px] text-slate-500 mt-4 text-center lg:text-left">
//                   No spam, unsubscribe anytime.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Footer Bottom */}
//         <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
//           <p className="text-slate-500 text-sm">
//             © {new Date().getFullYear()} Hazem Market Inc. All rights reserved.
//           </p>

//           <div className="flex items-center gap-4 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
//             {paymentMethods.map((Method, idx) => (
//               <Method.icon key={idx} className="text-2xl text-slate-300" />
//             ))}
//           </div>

//           <div className="flex items-center gap-1 text-sm text-slate-500">
//             <span>Made with</span>
//             <FiHeart className="text-emerald-500 w-4 h-4 animate-pulse" />
//             <span>by</span>
//             <a href="#" className="text-emerald-400 hover:underline">
//               Hazem Laila
//             </a>
//           </div>
//         </div>
//       </div>

//       {/* Scroll To Top */}
//       <button
//         onClick={scrollToTop}
//         className={`fixed bottom-8 right-8 p-3 rounded-full bg-emerald-600 text-white shadow-2xl shadow-emerald-500/40 transition-all duration-500 z-50 hover:-translate-y-1 ${
//           showScrollTop
//             ? "opacity-100 translate-y-0"
//             : "opacity-0 translate-y-10 pointer-events-none"
//         }`}
//       >
//         <FiArrowUp className="text-xl" />
//       </button>
//     </footer>
//   );
// };

// export default Footer;

{
  /*----------------------------------prepixlty--------------------------------- */
}
// import React, { useState } from "react";
// import {
//   FiFacebook,
//   FiInstagram,
//   FiTwitter,
//   FiYoutube,
//   FiMail,
//   FiPhone,
//   FiMapPin,
//   FiSend,
//   FiHeart,
//   FiShield,
//   FiTruck,
//   FiClock,
//   FiArrowUp,
//   FiCheck,
// } from "react-icons/fi";
// import { RiVisaFill } from "react-icons/ri";
// import {
//   FaCcMastercard,
//   FaCcApplePay,
//   FaCcPaypal,
//   FaCcAmex,
// } from "react-icons/fa";

// const Footer = () => {
//   const [email, setEmail] = useState("");
//   const [subscribed, setSubscribed] = useState(false);
//   const [showScrollTop, setShowScrollTop] = useState(false);

//   // Social Links with colors
//   const socialLinks = [
//     {
//       icon: FiFacebook,
//       url: "https://www.facebook.com/",
//       color: "hover:bg-blue-600",
//       label: "Facebook",
//     },
//     {
//       icon: FiTwitter,
//       url: "https://twitter.com/",
//       color: "hover:bg-sky-500",
//       label: "Twitter",
//     },
//     {
//       icon: FiInstagram,
//       url: "https://www.instagram.com/",
//       color: "hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-500",
//       label: "Instagram",
//     },
//     {
//       icon: FiYoutube,
//       url: "https://www.youtube.com/",
//       color: "hover:bg-red-600",
//       label: "YouTube",
//     },
//   ];

//   // Quick Links
//   const quickLinks = [
//     { name: "Home", path: "/" },
//     { name: "Items", path: "/items" },
//     { name: "About Us", path: "/about" },
//     { name: "Contact", path: "/contact" },
//     { name: "FAQs", path: "/faqs" },
//   ];

//   // Features
//   const features = [
//     {
//       icon: FiTruck,
//       title: "Free Shipping",
//       desc: "On orders over $50",
//     },
//     {
//       icon: FiShield,
//       title: "Secure Payment",
//       desc: "100% Protected",
//     },
//     {
//       icon: FiClock,
//       title: "24/7 Support",
//       desc: "Dedicated support",
//     },
//   ];

//   // Payment Methods
//   const paymentMethods = [
//     { icon: RiVisaFill, name: "Visa" },
//     { icon: FaCcMastercard, name: "Mastercard" },
//     { icon: FaCcApplePay, name: "Apple Pay" },
//     { icon: FaCcPaypal, name: "PayPal" },
//     { icon: FaCcAmex, name: "Amex" },
//   ];

//   // Newsletter submission
//   const handleSubscribe = (e) => {
//     e.preventDefault();
//     if (email) {
//       setSubscribed(true);
//       setTimeout(() => {
//         setSubscribed(false);
//         setEmail("");
//       }, 3000);
//     }
//   };

//   // Scroll to top
//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   // Show scroll button on scroll
//   React.useEffect(() => {
//     const handleScroll = () => {
//       setShowScrollTop(window.scrollY > 400);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <>
//       {/* Features Bar */}
//       <div className="bg-gradient-to-r from-emerald-50 via-green-50 to-teal-50 border-y border-emerald-100">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             {features.map((feature, index) => (
//               <div
//                 key={index}
//                 className="flex items-center space-x-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 group"
//               >
//                 <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
//                   <feature.icon className="text-2xl text-white" />
//                 </div>
//                 <div>
//                   <h4 className="font-bold text-slate-800 text-lg">
//                     {feature.title}
//                   </h4>
//                   <p className="text-sm text-slate-600">{feature.desc}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Main Footer */}
//       <footer className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-300 overflow-hidden">
//         {/* Animated Background Elements */}
//         <div className="absolute inset-0 overflow-hidden pointer-events-none">
//           <div className="absolute w-96 h-96 bg-emerald-500/5 rounded-full -top-48 -right-48 animate-pulse"></div>
//           <div className="absolute w-80 h-80 bg-green-500/5 rounded-full -bottom-40 -left-40 animate-pulse animation-delay-1000"></div>
//           <div className="absolute w-64 h-64 bg-teal-500/5 rounded-full top-1/2 left-1/2 animate-pulse animation-delay-2000"></div>
//         </div>

//         {/* Decorative Top Border */}
//         <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent"></div>

//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
//           {/* Main Grid */}
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
//             {/* Brand Section - spans 4 columns */}
//             <div className="lg:col-span-4 space-y-6">
//               <div>
//                 <h2 className="text-3xl lg:text-4xl font-bold mb-2">
//                   <span className="bg-gradient-to-r from-emerald-400 via-green-400 to-teal-400 bg-clip-text text-transparent">
//                     Hazem
//                   </span>{" "}
//                   <span className="text-white">Market</span>
//                 </h2>
//                 <div className="w-20 h-1 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full"></div>
//               </div>

//               <p className="text-slate-400 leading-relaxed text-sm lg:text-base">
//                 Bringing you the freshest organic produce since 2010. Our
//                 mission is to deliver farm-fresh goodness straight to your
//                 doorstep with love and care.
//               </p>

//               {/* Social Links */}
//               <div>
//                 <p className="text-sm font-semibold text-slate-300 mb-3">
//                   Connect With Us
//                 </p>
//                 <div className="flex flex-wrap gap-3">
//                   {socialLinks.map((social, index) => (
//                     <a
//                       key={index}
//                       href={social.url}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       aria-label={`Visit our ${social.label} page`}
//                       className={`group relative w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg ${social.color}`}
//                     >
//                       <social.icon className="text-xl text-slate-300 group-hover:text-white transition-colors" />
//                       <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-700 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
//                         {social.label}
//                       </span>
//                     </a>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Quick Links - spans 3 columns */}
//             <div className="lg:col-span-3">
//               <h3 className="text-xl font-bold text-white mb-6 flex items-center">
//                 <span className="w-1 h-6 bg-gradient-to-b from-emerald-500 to-green-500 rounded-full mr-3"></span>
//                 Quick Links
//               </h3>
//               <ul className="space-y-3">
//                 {quickLinks.map((link, index) => (
//                   <li key={index}>
//                     <a
//                       href={link.path}
//                       className="group flex items-center text-slate-400 hover:text-emerald-400 transition-all duration-300"
//                     >
//                       <span className="w-0 h-0.5 bg-emerald-500 group-hover:w-4 transition-all duration-300 mr-0 group-hover:mr-2 rounded-full"></span>
//                       <span className="text-sm lg:text-base group-hover:translate-x-1 transition-transform duration-300">
//                         {link.name}
//                       </span>
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             {/* Contact Info - spans 5 columns */}
//             <div className="lg:col-span-5">
//               <h3 className="text-xl font-bold text-white mb-6 flex items-center">
//                 <span className="w-1 h-6 bg-gradient-to-b from-emerald-500 to-green-500 rounded-full mr-3"></span>
//                 Contact Us
//               </h3>
//               <ul className="space-y-4">
//                 <li className="flex items-start space-x-4 group">
//                   <div className="flex-shrink-0 w-10 h-10 bg-slate-800 group-hover:bg-emerald-600 rounded-lg flex items-center justify-center transition-colors duration-300">
//                     <FiMapPin className="text-emerald-400 group-hover:text-white transition-colors" />
//                   </div>
//                   <div className="flex-1">
//                     <p className="text-slate-300 text-sm lg:text-base">
//                       123 Fresh Street, Organic District
//                     </p>
//                     <p className="text-slate-500 text-xs mt-1">
//                       City, State 12345
//                     </p>
//                   </div>
//                 </li>
//                 <li className="flex items-start space-x-4 group">
//                   <div className="flex-shrink-0 w-10 h-10 bg-slate-800 group-hover:bg-emerald-600 rounded-lg flex items-center justify-center transition-colors duration-300">
//                     <FiPhone className="text-emerald-400 group-hover:text-white transition-colors" />
//                   </div>
//                   <div className="flex-1">
//                     <p className="text-slate-300 text-sm lg:text-base">
//                       +1 (548) 887-4887
//                     </p>
//                     <p className="text-slate-500 text-xs mt-1">
//                       Mon-Fri 9am-6pm
//                     </p>
//                   </div>
//                 </li>
//                 <li className="flex items-start space-x-4 group">
//                   <div className="flex-shrink-0 w-10 h-10 bg-slate-800 group-hover:bg-emerald-600 rounded-lg flex items-center justify-center transition-colors duration-300">
//                     <FiMail className="text-emerald-400 group-hover:text-white transition-colors" />
//                   </div>
//                   <div className="flex-1">
//                     <p className="text-slate-300 text-sm lg:text-base">
//                       info@hazemmarket.com
//                     </p>
//                     <p className="text-slate-500 text-xs mt-1">
//                       24/7 Email Support
//                     </p>
//                   </div>
//                 </li>
//               </ul>
//             </div>

//             {/* Newsletter Section - Full Width and Centered */}
//             <div className="lg:col-span-12">
//               <div className="max-w-2xl mx-auto bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 lg:p-8 border border-slate-700/50">
//                 <div className="flex items-center justify-center space-x-2 mb-3">
//                   <FiMail className="text-emerald-400 text-xl" />
//                   <h4 className="text-lg font-bold text-white">
//                     Newsletter
//                   </h4>
//                 </div>
//                 <p className="text-slate-400 text-sm text-center mb-4">
//                   Subscribe to get special offers and updates
//                 </p>

//                 <form onSubmit={handleSubscribe} className="space-y-3">
//                   <div className="relative">
//                     <input
//                       type="email"
//                       value={email}
//                       onChange={(e) => setEmail(e.target.value)}
//                       placeholder="Enter your email"
//                       className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-slate-300 placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
//                       required
//                     />
//                   </div>
//                   <button
//                     type="submit"
//                     disabled={subscribed}
//                     className={`w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl font-semibold transition-all duration-300 ${
//                       subscribed
//                         ? "bg-green-600 text-white"
//                         : "bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white shadow-lg hover:shadow-xl"
//                     }`}
//                   >
//                     {subscribed ? (
//                       <>
//                         <FiCheck className="text-xl" />
//                         <span>Subscribed!</span>
//                       </>
//                     ) : (
//                       <>
//                         <FiSend className="text-lg" />
//                         <span>Subscribe Now</span>
//                       </>
//                     )}
//                   </button>
//                 </form>

//                 <p className="text-xs text-slate-500 mt-3 leading-relaxed text-center">
//                   By subscribing, you agree to our Privacy Policy and consent to
//                   receive updates.
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Payment Methods & Bottom Bar */}
//           <div className="mt-12 pt-8 border-t border-slate-700/50 space-y-6">
//             {/* Payment Methods */}
//             <div className="flex flex-col md:flex-row items-center justify-between gap-6">
//               <div className="text-center md:text-left">
//                 <p className="text-sm text-slate-400 mb-3 flex items-center justify-center md:justify-start space-x-2">
//                   <FiShield className="text-emerald-400" />
//                   <span>Secure Payment Methods</span>
//                 </p>
//                 <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
//                   {paymentMethods.map((method, index) => (
//                     <div
//                       key={index}
//                       className="group relative w-14 h-10 bg-white rounded-lg flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-md"
//                       title={method.name}
//                     >
//                       <method.icon className="text-2xl text-slate-700" />
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Trust Badges */}
//               <div className="flex items-center space-x-4">
//                 <div className="px-4 py-2 bg-slate-800 rounded-lg border border-emerald-500/30">
//                   <p className="text-xs text-emerald-400 font-semibold">
//                     SSL Secured
//                   </p>
//                 </div>
//                 <div className="px-4 py-2 bg-slate-800 rounded-lg border border-emerald-500/30">
//                   <p className="text-xs text-emerald-400 font-semibold">
//                     100% Safe
//                   </p>
//                 </div>
//               </div>
//             </div>

//             {/* Copyright */}
//             <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-800">
//               <p className="text-sm text-slate-500 text-center md:text-left">
//                 © {new Date().getFullYear()} Hazem Market. All rights reserved.
//               </p>

//               <div className="flex items-center space-x-2 text-sm text-slate-500">
//                 <span>Designed with</span>
//                 <FiHeart className="text-red-500 animate-pulse" />
//                 <span>by</span>
//                 <a
//                   href="https://github.com/hazemlaila"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
//                 >
//                   Hazem Laila
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>
//       </footer>

//       {/* Scroll to Top Button */}
//       {showScrollTop && (
//         <button
//           onClick={scrollToTop}
//           className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white rounded-full shadow-2xl hover:shadow-emerald-500/50 flex items-center justify-center transition-all duration-300 hover:scale-110 group"
//           aria-label="Scroll to top"
//         >
//           <FiArrowUp className="text-xl group-hover:-translate-y-1 transition-transform duration-300" />
//         </button>
//       )}

//       {/* Custom Animations */}
//       <style>{`
//         @keyframes pulse {
//           0%, 100% {
//             opacity: 1;
//           }
//           50% {
//             opacity: 0.5;
//           }
//         }

//         .animation-delay-1000 {
//           animation-delay: 1s;
//         }

//         .animation-delay-2000 {
//           animation-delay: 2s;
//         }

//         @media (max-width: 768px) {
//           .lg\\:col-span-4,
//           .lg\\:col-span-3,
//           .lg\\:col-span-5,
//           .lg\\:col-span-12 {
//             grid-column: span 1;
//           }
//         }
//       `}</style>
//     </>
//   );
// };

// export default Footer;

{
  /*----------------------------------cloud ai---------------------------------------- */
}
// import React, { useState, useEffect } from "react";
// import {
//   FiBookmark,
//   FiFacebook,
//   FiInstagram,
//   FiLink,
//   FiMail,
//   FiMapPin,
//   FiPhone,
//   FiTwitter,
//   FiYoutube,
//   FiSend,
//   FiCheck,
//   FiArrowUp,
//   FiHeart,
//   FiShield,
// } from "react-icons/fi";
// import { RiVisaFill } from "react-icons/ri";
// import {
//   FaCcMastercard,
//   FaCcApplePay,
//   FaCcPaypal,
//   FaCcAmex,
// } from "react-icons/fa";

// const Footer = () => {
//   const [email, setEmail] = useState("");
//   const [subscribed, setSubscribed] = useState(false);
//   const [showScrollTop, setShowScrollTop] = useState(false);

//   const socialLinks = [
//     {
//       icon: FiFacebook,
//       url: "https://www.facebook.com/",
//       label: "Facebook",
//       gradient: "from-blue-600 to-blue-500",
//     },
//     {
//       icon: FiTwitter,
//       url: "https://twitter.com/",
//       label: "Twitter",
//       gradient: "from-sky-500 to-blue-500",
//     },
//     {
//       icon: FiInstagram,
//       url: "https://www.instagram.com/",
//       label: "Instagram",
//       gradient: "from-purple-600 via-pink-600 to-rose-500",
//     },
//     {
//       icon: FiYoutube,
//       url: "https://www.youtube.com/",
//       label: "YouTube",
//       gradient: "from-red-600 to-red-500",
//     },
//   ];

//   const quickLinks = ["Home", "Items", "Contact", "About", "FAQs"];

//   const paymentMethods = [
//     { icon: RiVisaFill, name: "Visa" },
//     { icon: FaCcMastercard, name: "Mastercard" },
//     { icon: FaCcApplePay, name: "Apple Pay" },
//     { icon: FaCcPaypal, name: "PayPal" },
//     { icon: FaCcAmex, name: "Amex" },
//   ];

//   const handleSubscribe = (e) => {
//     e.preventDefault();
//     if (email) {
//       setSubscribed(true);
//       setTimeout(() => {
//         setSubscribed(false);
//         setEmail("");
//       }, 3000);
//     }
//   };

//   const scrollToTop = () => {
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   useEffect(() => {
//     const handleScroll = () => {
//       setShowScrollTop(window.scrollY > 400);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <>
//       <footer className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-300 overflow-hidden">

//         <div className="absolute inset-0 opacity-10">
//           <div
//             className="absolute inset-0"
//             style={{
//               backgroundImage:
//                 "radial-gradient(circle at 2px 2px, rgba(16, 185, 129, 0.3) 1px, transparent 0)",
//               backgroundSize: "50px 50px",
//             }}
//           ></div>
//         </div>

//         <div className="absolute inset-0 overflow-hidden pointer-events-none">
//           <div className="absolute w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -top-48 -right-48 animate-pulse"></div>
//           <div
//             className="absolute w-80 h-80 bg-green-500/10 rounded-full blur-3xl -bottom-40 -left-40 animate-pulse"
//             style={{ animationDelay: "1s" }}
//           ></div>
//           <div
//             className="absolute w-64 h-64 bg-teal-500/10 rounded-full blur-3xl top-1/2 left-1/2 animate-pulse"
//             style={{ animationDelay: "2s" }}
//           ></div>
//         </div>

//         <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent"></div>

//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">

//             <div className="space-y-6">
//               <div>
//                 <h2 className="text-4xl font-bold mb-3 leading-tight">
//                   <span className="bg-gradient-to-r from-emerald-400 via-green-400 to-teal-400 bg-clip-text text-transparent">
//                     Hazem
//                   </span>
//                   <br />
//                   <span className="text-white">Market</span>
//                 </h2>
//                 <div className="w-20 h-1.5 bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500 rounded-full"></div>
//               </div>

//               <p className="text-slate-400 leading-relaxed text-sm">
//                 Bringing you the freshest organic produce since 2010. Our
//                 mission is to deliver farm-fresh goodness straight to your
//                 doorstep.
//               </p>

//               <div className="space-y-3">
//                 <p className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
//                   Connect With Us
//                 </p>
//                 <div className="flex flex-wrap gap-3">
//                   {socialLinks.map((social, index) => (
//                     <a
//                       key={index}
//                       href={social.url}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       aria-label={social.label}
//                       className="group relative w-11 h-11 bg-slate-800/50 backdrop-blur-sm rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 overflow-hidden"
//                     >
//                       <div
//                         className={`absolute inset-0 bg-gradient-to-br ${social.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
//                       ></div>
//                       <social.icon className="relative text-lg text-slate-300 group-hover:text-white transition-colors z-10" />
//                     </a>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             <div>
//               <h3 className="text-xl font-bold text-white mb-6 relative inline-flex items-center">
//                 <FiLink className="text-emerald-400 mr-2" />
//                 Quick Links
//                 <span className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full"></span>
//               </h3>
//               <ul className="space-y-3">
//                 {quickLinks.map((link, index) => (
//                   <li key={index}>
//                     <a
//                       href={`/${link.toLowerCase()}`}
//                       className="group flex items-center text-slate-400 hover:text-emerald-400 transition-all duration-300"
//                     >
//                       <span className="w-0 h-px bg-gradient-to-r from-emerald-500 to-green-500 group-hover:w-6 transition-all duration-300 mr-0 group-hover:mr-3"></span>
//                       <span className="group-hover:translate-x-1 transition-transform duration-300">
//                         {link}
//                       </span>
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             <div>
//               <h3 className="text-xl font-bold text-white mb-6 relative inline-flex items-center">
//                 <FiPhone className="text-emerald-400 mr-2" />
//                 Contact Us
//                 <span className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full"></span>
//               </h3>
//               <ul className="space-y-4">
//                 <li className="flex items-start space-x-3 group">
//                   <div className="flex-shrink-0 w-10 h-10 bg-slate-800/50 backdrop-blur-sm group-hover:bg-gradient-to-br group-hover:from-emerald-500 group-hover:to-green-600 rounded-xl flex items-center justify-center transition-all duration-300">
//                     <FiMapPin className="text-emerald-400 group-hover:text-white transition-colors" />
//                   </div>
//                   <div>
//                     <p className="text-slate-300 text-sm">123 Fresh Street</p>
//                     <p className="text-slate-500 text-xs mt-0.5">
//                       City, State 12345
//                     </p>
//                   </div>
//                 </li>
//                 <li className="flex items-start space-x-3 group">
//                   <div className="flex-shrink-0 w-10 h-10 bg-slate-800/50 backdrop-blur-sm group-hover:bg-gradient-to-br group-hover:from-emerald-500 group-hover:to-green-600 rounded-xl flex items-center justify-center transition-all duration-300">
//                     <FiPhone className="text-emerald-400 group-hover:text-white transition-colors" />
//                   </div>
//                   <div>
//                     <p className="text-slate-300 text-sm">+1 (548) 887-4887</p>
//                     <p className="text-slate-500 text-xs mt-0.5">
//                       Mon-Fri 9am-6pm
//                     </p>
//                   </div>
//                 </li>
//                 <li className="flex items-start space-x-3 group">
//                   <div className="flex-shrink-0 w-10 h-10 bg-slate-800/50 backdrop-blur-sm group-hover:bg-gradient-to-br group-hover:from-emerald-500 group-hover:to-green-600 rounded-xl flex items-center justify-center transition-all duration-300">
//                     <FiMail className="text-emerald-400 group-hover:text-white transition-colors" />
//                   </div>
//                   <div>
//                     <p className="text-slate-300 text-sm">
//                       info@hazemmarket.com
//                     </p>
//                     <p className="text-slate-500 text-xs mt-0.5">
//                       24/7 Support
//                     </p>
//                   </div>
//                 </li>
//               </ul>
//             </div>

//             <div>
//               <h3 className="text-xl font-bold text-white mb-6 relative inline-flex items-center">
//                 <FiMail className="text-emerald-400 mr-2" />
//                 Newsletter
//                 <span className="absolute -bottom-2 left-0 w-12 h-1 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full"></span>
//               </h3>

//               <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 overflow-hidden">
//                 <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-green-500/5"></div>

//                 <div className="relative space-y-4">
//                   <p className="text-slate-400 text-sm leading-relaxed">
//                     Subscribe to get special offers, free giveaways, and
//                     once-in-a-lifetime deals.
//                   </p>

//                   <form onSubmit={handleSubscribe} className="space-y-3">
//                     <input
//                       type="email"
//                       value={email}
//                       onChange={(e) => setEmail(e.target.value)}
//                       placeholder="Enter your email"
//                       className="w-full px-4 py-3 bg-slate-900/50 backdrop-blur-sm border border-slate-700 rounded-xl text-slate-300 placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
//                       required
//                     />
//                     <button
//                       type="submit"
//                       disabled={subscribed}
//                       className={`w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl font-semibold transition-all duration-300 ${
//                         subscribed
//                           ? "bg-green-600 text-white"
//                           : "bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:scale-105 active:scale-95"
//                       }`}
//                     >
//                       {subscribed ? (
//                         <>
//                           <FiCheck className="text-xl" />
//                           <span>Subscribed!</span>
//                         </>
//                       ) : (
//                         <>
//                           <FiSend className="text-lg" />
//                           <span>Subscribe</span>
//                         </>
//                       )}
//                     </button>
//                   </form>

//                   <p className="text-xs text-slate-500 leading-relaxed">
//                     By subscribing, you agree to our Privacy Policy and consent
//                     to receive updates.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent mb-8"></div>

//           <div className="space-y-8">
//             <div className="flex flex-col md:flex-row items-center justify-between gap-6">
//               <div className="text-center md:text-left w-full md:w-auto">
//                 <div className="flex items-center justify-center md:justify-start space-x-2 mb-4">
//                   <FiShield className="text-emerald-400" />
//                   <p className="text-sm text-slate-400 font-medium">
//                     Secure Payment Methods
//                   </p>
//                 </div>
//                 <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
//                   {paymentMethods.map((method, index) => (
//                     <div
//                       key={index}
//                       className="group relative w-14 h-10 bg-white rounded-lg flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-md hover:shadow-lg"
//                       title={method.name}
//                     >
//                       <method.icon className="text-2xl text-slate-700" />
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               <div className="flex flex-wrap items-center justify-center gap-3">
//                 <div className="px-4 py-2 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-emerald-500/30">
//                   <p className="text-xs text-emerald-400 font-semibold">
//                     SSL Secured
//                   </p>
//                 </div>
//                 <div className="px-4 py-2 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-emerald-500/30">
//                   <p className="text-xs text-emerald-400 font-semibold">
//                     100% Safe
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-800">
//               <p className="text-sm text-slate-500 text-center md:text-left">
//                 © {new Date().getFullYear()} Hazem Market. All rights reserved.
//               </p>

//               <div className="flex items-center space-x-2 text-sm text-slate-500">
//                 <span>Designed with</span>
//                 <FiHeart className="text-red-500 animate-pulse" />
//                 <span>by</span>
//                 <a
//                   href="https://github.com/hazemlaila"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
//                 >
//                   Hazem Laila
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>
//       </footer>

//       {showScrollTop && (
//         <button
//           onClick={scrollToTop}
//           className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-gradient-to-br from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white rounded-2xl shadow-2xl hover:shadow-emerald-500/50 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 group"
//           aria-label="Scroll to top"
//         >
//           <FiArrowUp className="text-2xl group-hover:-translate-y-1 transition-transform duration-300" />
//         </button>
//       )}
//     </>
//   );
// };

// export default Footer;
