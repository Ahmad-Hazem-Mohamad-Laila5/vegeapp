import React, { useRef, useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import { navItems } from "../assets/Dummy";
import {
  FiMenu,
  FiShoppingCart,
  FiUser,
  FiX,
  FiLogOut,
  FiLogIn,
} from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { navbarStyles } from "../assets/dummyStyles";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { cartCount } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState(location.pathname);
  const [isOpen, setIsOpen] = useState(false);
  const [cartBounce, setCartBounce] = useState(false);
  const prevCartCountRef = useRef(cartCount);
  const mobileMenuRef = useRef(null);

  // Auth state
  const [isLoggedIn, setIsLoggedIn] = useState(
    Boolean(localStorage.getItem("authToken"))
  );

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Update active tab on location change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActiveTab(location.pathname);
  }, [location.pathname]);

  // Cart bounce effect
  useEffect(() => {
    if (cartCount > prevCartCountRef.current) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCartBounce(true);
      setTimeout(() => setCartBounce(false), 500);
    }
    prevCartCountRef.current = cartCount;
  }, [cartCount]);

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userData");
    window.dispatchEvent(new Event("authStateChanged"));
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <>
      <nav
        className={`fixed w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-slate-900/95 backdrop-blur-xl shadow-2xl shadow-black/20 h-16"
            : "bg-gradient-to-r from-slate-900/90 via-slate-800/90 to-slate-900/90 backdrop-blur-lg h-20"
        }`}
      >
        {/* Decorative border gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/60 to-transparent"></div>

        {/* Animated particles background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-24 h-24 bg-emerald-500/5 rounded-full -top-12 left-1/4 animate-float"></div>
          <div className="absolute w-32 h-32 bg-green-500/5 rounded-full -bottom-16 left-2/3 animate-float-slow"></div>
          <div className="absolute w-16 h-16 bg-teal-500/5 rounded-full -top-8 right-1/4 animate-float-slower"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`flex justify-between items-center transition-all duration-500 ${
              scrolled ? "h-16" : "h-20"
            }`}
          >
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center space-x-3 group transition-all duration-300 hover:scale-105"
            >
              <div className="relative">
                <img
                  src={logo}
                  alt="Logo"
                  className={`transition-all duration-500 ${
                    scrolled ? "h-10 w-10" : "h-12 w-12"
                  } rounded-xl shadow-lg group-hover:shadow-emerald-500/50`}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/20 to-green-600/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-emerald-400 via-green-400 to-teal-400 bg-clip-text text-transparent tracking-tight">
                Hazem Market
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-2">
              {navItems.map((item, index) => (
                <Link
                  key={index}
                  to={item.path}
                  className={`relative px-4 py-2 rounded-xl font-medium transition-all duration-300 group ${
                    activeTab === item.path
                      ? "text-emerald-400"
                      : "text-slate-300 hover:text-emerald-300"
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <span
                      className={`text-lg transition-transform duration-300 ${
                        activeTab === item.path
                          ? "scale-125"
                          : "group-hover:scale-110"
                      }`}
                    >
                      {item.icon}
                    </span>
                    <span className="relative">
                      {item.name}
                      <span
                        className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-emerald-400 to-green-400 rounded-full transition-all duration-300 ${
                          activeTab === item.path
                            ? "w-full opacity-100"
                            : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100"
                        }`}
                      ></span>
                    </span>
                  </div>

                  {/* Background effect on hover */}
                  <div
                    className={`absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-500/10 to-green-500/10 opacity-0 group-hover:opacity-100 transition-opacity -z-10 ${
                      activeTab === item.path ? "opacity-100" : ""
                    }`}
                  ></div>
                </Link>
              ))}
            </div>

            {/* Right side icons */}
            <div className="flex items-center space-x-3">
              {/* Login/Logout Desktop */}
              {isLoggedIn ? (
                <button
                  onClick={handleLogout}
                  className="hidden lg:flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-red-500/10 to-rose-500/10 hover:from-red-500/20 hover:to-rose-500/20 text-slate-300 hover:text-red-400 transition-all duration-300 group"
                >
                  <FiLogOut className="h-5 w-5 group-hover:rotate-12 transition-transform" />
                  <span className="font-medium">Logout</span>
                </button>
              ) : (
                <Link
                  to="/login"
                  className="hidden lg:flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500/10 to-green-500/10 hover:from-emerald-500/20 hover:to-green-500/20 text-slate-300 hover:text-emerald-400 transition-all duration-300 group"
                >
                  <FiLogIn className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  <span className="font-medium">Login</span>
                </Link>
              )}

              {/* Cart Button */}
              <Link
                to="/cart"
                className="relative p-3 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 transition-all duration-300 group"
              >
                <FiShoppingCart
                  className={`h-5 w-5 text-slate-300 group-hover:text-emerald-400 transition-all ${
                    cartBounce ? "animate-bounce" : ""
                  }`}
                />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-bold text-white bg-gradient-to-r from-emerald-500 to-green-600 rounded-full shadow-lg shadow-emerald-500/50 transform transition-transform duration-300 group-hover:scale-110">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-3 rounded-xl bg-slate-800/50 hover:bg-slate-700/50 transition-colors"
                aria-label={isOpen ? "Close menu" : "Open menu"}
              >
                {isOpen ? (
                  <FiX className="h-6 w-6 text-slate-300" />
                ) : (
                  <FiMenu className="h-6 w-6 text-slate-300" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 z-40 transition-all duration-300 ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={() => setIsOpen(false)}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

        {/* Menu Panel */}
        <div
          ref={mobileMenuRef}
          className={`absolute right-0 top-0 bottom-0 w-4/5 max-w-sm bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 shadow-2xl transform transition-transform duration-500 ease-out ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-700/50">
            <div className="flex items-center space-x-3">
              <img
                src={logo}
                alt="Logo"
                className="h-10 w-10 rounded-xl shadow-lg"
              />
              <span className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent">
                Hazem Market
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-xl hover:bg-slate-700/50 transition-colors"
              aria-label="Close menu"
            >
              <FiX className="h-6 w-6 text-slate-300" />
            </button>
          </div>

          {/* Navigation Items */}
          <div className="p-4 space-y-2 overflow-y-auto max-h-[calc(100vh-180px)]">
            {navItems.map((item, idx) => (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center space-x-3 p-4 rounded-xl transition-all duration-300 ${
                  activeTab === item.path
                    ? "bg-gradient-to-r from-emerald-500/20 to-green-500/20 text-emerald-400"
                    : "text-slate-300 hover:bg-slate-700/30 hover:text-emerald-300"
                }`}
                style={{
                  transitionDelay: isOpen ? `${idx * 50}ms` : "0ms",
                  opacity: isOpen ? 1 : 0,
                  transform: `translateX(${isOpen ? 0 : "20px"})`,
                }}
                onClick={() => setIsOpen(false)}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="text-lg font-medium">{item.name}</span>
              </Link>
            ))}
          </div>

          {/* Bottom Actions */}
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-700/50 bg-slate-900/50 backdrop-blur-sm">
            {isLoggedIn ? (
              <button
                onClick={() => {
                  handleLogout();
                  setIsOpen(false);
                }}
                className="w-full flex items-center justify-center space-x-2 p-4 bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <FiLogOut className="h-5 w-5 group-hover:rotate-12 transition-transform" />
                <span>Logout</span>
              </button>
            ) : (
              <Link
                to="/login"
                className="w-full flex items-center justify-center space-x-2 p-4 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group"
                onClick={() => setIsOpen(false)}
              >
                <FiLogIn className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                <span>Login</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Custom animations */}
      <style>{navbarStyles.customCSS}</style>
    </>
  );
};

export default Navbar;
