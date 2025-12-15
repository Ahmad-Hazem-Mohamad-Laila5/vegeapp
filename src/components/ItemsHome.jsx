import React, { useEffect, useState } from "react";
import { itemsHomeStyles } from "../assets/dummyStyles";
import BannerHome from "./BannerHome";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import {
  FiList,
  FiBarChart,
  FiShoppingBag,
  FiX,
  FiPackage,
  FiTrendingUp,
} from "react-icons/fi";
import { categories, products } from "../assets/dummyData";
import { GiCartwheel } from "react-icons/gi";

const ItemsHome = () => {
  // ✅ FIX localStorage
  const [activeCategory, setActiveCategory] = useState(() => {
    return localStorage.getItem("activeCategory") || "All";
  });

  useEffect(() => {
    localStorage.setItem("activeCategory", activeCategory);
  }, [activeCategory]);

  const navigate = useNavigate();
  const { cart, addToCart, updateQuantity, removeFromCart } = useCart();
  const [searchTerm, setSearchTerm] = useState("");

  // ✅ Search logic
  const productMatchesSearch = (product, term) => {
    if (!term) return true;
    const words = term.trim().toLowerCase().split(/\s+/);
    return words.every((word) => product.name.toLowerCase().includes(word));
  };

  const searchProducts = searchTerm
    ? products.filter((p) => productMatchesSearch(p, searchTerm))
    : activeCategory === "All"
    ? products
    : products.filter((p) => p.category === activeCategory);

  // ✅ Quantity helpers
  const getQuantity = (id) => {
    const item = cart.find((i) => i.id === id);
    return item ? item.quantity : 0;
  };

  const redirectToItemsPage = () => {
    navigate("/items", { state: { category: activeCategory } });
  };

  const handleIncrease = (product) => {
    addToCart(product, 1);
  };

  const handleDecrease = (product) => {
    const qty = getQuantity(product.id);
    if (qty > 1) updateQuantity(product.id, "dec");
    else removeFromCart(product.id);
  };

  const handleSearch = (term) => setSearchTerm(term);

  // ✅ FIX "All" value
  const sidebarCategory = [
    {
      name: "All Items",
      icon: <FiList className="text-lg" />,
      value: "All",
    },
    ...categories,
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100">
      {/* Banner */}
      <BannerHome onSearch={handleSearch} />

      <div className="flex flex-col lg:flex-row flex-1 max-w-[1920px] mx-auto gap-4 lg:gap-6 px-4 lg:px-6 pb-8">
        {/* ==================== SIDEBAR - DESKTOP ==================== */}
        <aside className="hidden lg:block w-72 xl:w-80 bg-white shadow-xl rounded-2xl h-fit sticky top-24 border border-slate-200/60 overflow-hidden">
          {/* Sidebar Header */}
          <div className="relative bg-gradient-to-br from-emerald-500 via-green-500 to-teal-500 p-6 overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>

            <div className="relative z-10">
              <div className="flex items-center space-x-3 mb-2">
                <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                  <FiShoppingBag className="text-2xl text-white" />
                </div>
                <h1
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    textShadow: "2px 2px 4px rgba(0,0,0,0.2)",
                  }}
                  className="text-3xl font-bold text-white"
                >
                  FreshCart
                </h1>
              </div>
              <p className="text-emerald-50 text-sm font-medium">
                Browse our categories
              </p>
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
          </div>

          {/* Category List */}
          <div className="p-4">
            <ul className="space-y-2">
              {sidebarCategory.map((cat, index) => (
                <li
                  key={cat.name}
                  style={{
                    animation: `slideIn 0.3s ease-out ${index * 0.05}s both`,
                  }}
                >
                  <button
                    onClick={() => {
                      setActiveCategory(cat.value || cat.name);
                      setSearchTerm("");
                    }}
                    className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-xl transition-all duration-300 group relative overflow-hidden ${
                      activeCategory === (cat.value || cat.name) && !searchTerm
                        ? "bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-lg shadow-emerald-500/30 scale-105"
                        : "text-slate-700 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-green-50 hover:scale-102"
                    }`}
                  >
                    {/* Background Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 to-green-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                    <div
                      className={`relative z-10 flex items-center justify-center w-10 h-10 rounded-lg transition-all duration-300 ${
                        activeCategory === (cat.value || cat.name) &&
                        !searchTerm
                          ? "bg-white/20 text-white"
                          : "bg-slate-100 text-emerald-600 group-hover:bg-emerald-100"
                      }`}
                    >
                      {cat.icon}
                    </div>

                    <span className="relative z-10 font-semibold text-base flex-1 text-left">
                      {cat.name}
                    </span>

                    {/* Active Indicator */}
                    {activeCategory === (cat.value || cat.name) &&
                      !searchTerm && (
                        <div className="relative z-10 w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      )}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Sidebar Footer */}
          <div className="p-4 mt-4 border-t border-slate-200/60">
            <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl p-4 border border-emerald-200/50">
              <div className="flex items-center justify-center space-x-2">
                <FiTrendingUp className="text-emerald-600" />
                <p className="text-sm text-slate-700 font-medium">
                  Fresh products daily
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* ==================== MAIN CONTENT ==================== */}
        <main className="flex-1 space-y-6">
          {/* Mobile Categories - Horizontal Scroll */}
          <div className="lg:hidden -mx-4 px-4">
            <div className="relative">
              {/* Gradient Edges */}
              <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none"></div>
              <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none"></div>

              <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-hide snap-x snap-mandatory">
                {sidebarCategory.map((cat) => (
                  <button
                    key={cat.name}
                    onClick={() => {
                      setActiveCategory(cat.value || cat.name);
                      setSearchTerm("");
                    }}
                    className={`flex items-center space-x-2 px-5 py-3 rounded-full font-semibold text-sm whitespace-nowrap transition-all duration-300 snap-start shadow-md ${
                      activeCategory === (cat.value || cat.name) && !searchTerm
                        ? "bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-lg shadow-emerald-500/40 scale-105"
                        : "bg-white text-slate-700 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-green-50 hover:shadow-lg border border-slate-200"
                    }`}
                  >
                    <span
                      className={`text-lg ${
                        activeCategory === (cat.value || cat.name) &&
                        !searchTerm
                          ? "text-white"
                          : "text-emerald-600"
                      }`}
                    >
                      {cat.icon}
                    </span>
                    <span>{cat.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Search Result Banner */}
          {searchTerm && (
            <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-2xl p-4 shadow-md border border-blue-200/50">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <FiPackage className="text-blue-600 text-lg" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 font-medium">
                      Search results for
                    </p>
                    <p className="text-lg font-bold text-slate-800">
                      "{searchTerm}"
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSearchTerm("")}
                  className="flex items-center space-x-2 px-4 py-2 bg-white hover:bg-red-50 text-slate-700 hover:text-red-600 rounded-xl font-semibold transition-all duration-300 shadow-sm border border-slate-200 hover:border-red-300 group"
                >
                  <FiX className="group-hover:rotate-90 transition-transform duration-300" />
                  <span>Clear</span>
                </button>
              </div>
            </div>
          )}

          {/* Products Section */}
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200/60 overflow-hidden">
            {/* Section Header */}
            <div className="bg-gradient-to-r from-slate-50 to-gray-50 px-6 py-5 border-b border-slate-200/60">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div>
                  <h2 className="text-2xl font-bold text-slate-800 mb-1">
                    {searchTerm
                      ? "Search Results"
                      : activeCategory === "All"
                      ? "Featured Products"
                      : `Best ${activeCategory}`}
                  </h2>
                  <p className="text-sm text-slate-500">
                    {searchProducts.length} product
                    {searchProducts.length !== 1 ? "s" : ""} available
                  </p>
                </div>

                {/* Active Filter Badge */}
                {!searchTerm && activeCategory !== "All" && (
                  <div className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-emerald-50 to-green-50 rounded-full border border-emerald-200/50">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-semibold text-emerald-700">
                      {activeCategory} Filter Active
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Products Grid */}
            <div className="p-6">
              {searchProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
                  {searchProducts.map((product) => {
                    const qty = getQuantity(product.id);
                    return (
                      <div
                        key={product.id}
                        className="group bg-white rounded-2xl border-2 border-slate-200 hover:border-emerald-400 hover:shadow-2xl hover:shadow-emerald-500/20 transition-all duration-300 overflow-hidden hover:-translate-y-1"
                      >
                        {/* Product Image */}
                        <div className="relative overflow-hidden bg-gradient-to-br from-slate-100 to-gray-100 aspect-square">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            onError={(e) => {
                              e.target.src = "/no-image.png";
                            }}
                          />
                          {/* Overlay on Hover */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                          {/* Stock Badge */}
                          <div className="absolute top-3 right-3 px-3 py-1 bg-emerald-500 text-white text-xs font-bold rounded-full shadow-lg">
                            In Stock
                          </div>
                        </div>

                        {/* Product Info */}
                        <div className="p-4 space-y-3">
                          <h3 className="font-bold text-lg text-slate-800 line-clamp-2 min-h-[3.5rem] group-hover:text-emerald-600 transition-colors">
                            {product.name}
                          </h3>

                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-xs text-slate-500 font-medium">
                                Price
                              </p>
                              <p className="text-2xl font-bold text-emerald-600">
                                ${product.price?.toFixed(2) || "0.00"}
                              </p>
                            </div>
                          </div>

                          {/* Add to Cart / Quantity Controls */}
                          {qty === 0 ? (
                            <button
                              onClick={() => handleIncrease(product)}
                              className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group/btn"
                            >
                              <GiCartwheel className="text-xl group-hover/btn:rotate-180 transition-transform duration-500" />
                              <span>Add to Cart</span>
                            </button>
                          ) : (
                            <div className="flex items-center justify-between bg-gradient-to-r from-emerald-50 to-green-50 rounded-xl p-2 border-2 border-emerald-300">
                              <button
                                onClick={() => handleDecrease(product)}
                                className="w-10 h-10 flex items-center justify-center bg-white hover:bg-red-50 text-slate-700 hover:text-red-600 font-bold rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border border-slate-200 hover:border-red-300"
                              >
                                -
                              </button>
                              <span className="text-xl font-bold text-emerald-700 px-4">
                                {qty}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(product.id, "inc")
                                }
                                className="w-10 h-10 flex items-center justify-center bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
                              >
                                +
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                // No Products Found
                <div className="text-center py-16">
                  <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-slate-100 to-gray-100 rounded-full mb-6">
                    <FiPackage className="text-5xl text-slate-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-700 mb-2">
                    No Products Found
                  </h3>
                  <p className="text-slate-500 mb-6">
                    Try adjusting your search or browse other categories
                  </p>
                  <button
                    onClick={() => setSearchTerm("")}
                    className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <FiX />
                    <span>Clear Search</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* View All Button */}
          {!searchTerm && searchProducts.length > 0 && (
            <div className="text-center">
              <button
                onClick={redirectToItemsPage}
                className="inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 hover:from-emerald-600 hover:via-green-600 hover:to-teal-600 text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 group"
              >
                <span className="text-lg">
                  View All{" "}
                  {activeCategory === "All" ? "Products" : activeCategory}
                </span>
                <FiBarChart className="text-xl group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Custom Animations */}
      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        @media (max-width: 640px) {
          .aspect-square {
            aspect-ratio: 1 / 1;
          }
        }
      `}</style>
    </div>
  );
};

export default ItemsHome;

// import React, { useEffect, useState } from "react";
// import BannerHome from "./BannerHome";
// import { useNavigate } from "react-router-dom";
// import { useCart } from "../context/CartContext";
// import { FiList, FiBarChart, FiX } from "react-icons/fi";
// import { categories, products } from "../assets/dummyData";
// import { GiCartwheel } from "react-icons/gi";

// const ItemsHome = () => {
//   const [activeCategory, setActiveCategory] = useState(() => {
//     return localStorage.getItem("activeCategory") || "All";
//   });

//   useEffect(() => {
//     localStorage.setItem("activeCategory", activeCategory);
//   }, [activeCategory]);

//   const navigate = useNavigate();
//   const { cart, addToCart, updateQuantity, removeFromCart } = useCart();
//   const [searchTerm, setSearchTerm] = useState("");

//   const productMatchesSearch = (product, term) => {
//     if (!term) return true;
//     const words = term.trim().toLowerCase().split(/\s+/);
//     return words.every((word) => product.name.toLowerCase().includes(word));
//   };

//   const searchProducts = searchTerm
//     ? products.filter((p) => productMatchesSearch(p, searchTerm))
//     : activeCategory === "All"
//     ? products
//     : products.filter((p) => p.category === activeCategory);

//   const getQuantity = (id) => {
//     const item = cart.find((i) => i.id === id);
//     return item ? item.quantity : 0;
//   };

//   const redirectToItemsPage = () => {
//     navigate("/items", { state: { category: activeCategory } });
//   };

//   const handleIncrease = (product) => {
//     addToCart(product, 1);
//   };

//   const handleDecrease = (product) => {
//     const qty = getQuantity(product.id);
//     if (qty > 1) updateQuantity(product.id, "dec");
//     else removeFromCart(product.id);
//   };

//   const handleSearch = (term) => setSearchTerm(term);

//   const sidebarCategory = [
//     {
//       name: "All Items",
//       icon: <FiList className="text-lg" />,
//       value: "All",
//     },
//     ...categories,
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100">
//       <BannerHome onSearch={handleSearch} />

//       <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         <div className="flex flex-col lg:flex-row gap-8">

//           <aside className="lg:w-80 flex-shrink-0">
//             <div className="sticky top-24 bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">

//               <div className="relative bg-gradient-to-r from-emerald-600 to-green-600 p-6 overflow-hidden">
//                 <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
//                 <div className="relative">
//                   <h1 className="text-2xl font-bold text-white mb-1">FreshCart</h1>
//                   <p className="text-emerald-100 text-sm">Browse by category</p>
//                 </div>
//               </div>

//               <div className="p-4">
//                 <ul className="space-y-2">
//                   {sidebarCategory.map((cat) => {
//                     const isActive = activeCategory === (cat.value || cat.name) && !searchTerm;
//                     return (
//                       <li key={cat.name}>
//                         <button
//                           onClick={() => {
//                             setActiveCategory(cat.value || cat.name);
//                             setSearchTerm("");
//                           }}
//                           className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-2xl font-medium transition-all duration-300 group ${
//                             isActive
//                               ? "bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg shadow-emerald-500/30"
//                               : "text-gray-700 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-green-50 hover:text-emerald-700"
//                           }`}
//                         >
//                           <span className={`text-xl transition-transform duration-300 ${
//                             isActive ? "scale-110" : "group-hover:scale-110"
//                           }`}>
//                             {cat.icon}
//                           </span>
//                           <span className="flex-1 text-left">{cat.name}</span>
//                           {isActive && (
//                             <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
//                           )}
//                         </button>
//                       </li>
//                     );
//                   })}
//                 </ul>
//               </div>
//             </div>
//           </aside>

//           <main className="flex-1 min-w-0">
//             {searchTerm && (
//               <div className="mb-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-6 border-2 border-blue-100">
//                 <div className="flex items-center justify-between flex-wrap gap-4">
//                   <div className="flex items-center space-x-3">
//                     <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg">
//                       <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//                       </svg>
//                     </div>
//                     <div>
//                       <p className="text-gray-600 text-sm">Searching for</p>
//                       <p className="text-xl font-bold text-gray-900">"{searchTerm}"</p>
//                     </div>
//                   </div>
//                   <button
//                     onClick={() => setSearchTerm("")}
//                     className="flex items-center space-x-2 px-4 py-2 bg-white hover:bg-gray-50 text-gray-700 rounded-xl font-medium transition-all duration-300 shadow-sm hover:shadow"
//                   >
//                     <FiX className="w-4 h-4" />
//                     <span>Clear Search</span>
//                   </button>
//                 </div>
//               </div>
//             )}

//             <div className="mb-8">
//               <h2 className="text-4xl font-bold text-gray-900 mb-2">
//                 {searchTerm
//                   ? "Search Results"
//                   : activeCategory === "All"
//                   ? "Featured Products"
//                   : `Best ${activeCategory}`}
//               </h2>
//               <div className="h-1 w-24 bg-gradient-to-r from-emerald-500 to-green-600 rounded-full"></div>
//             </div>

//             {searchProducts.length > 0 ? (
//               <>
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
//                   {searchProducts.map((product) => {
//                     const qty = getQuantity(product.id);
//                     return (
//                       <div
//                         key={product.id}
//                         className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl border border-gray-100 overflow-hidden transition-all duration-500 hover:-translate-y-2"
//                       >
//                         <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 aspect-square">
//                           <img
//                             src={product.image}
//                             alt={product.name}
//                             className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                             onError={(e) => {
//                               e.target.src = "/no-image.png";
//                             }}
//                           />
//                           <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//                         </div>

//                         <div className="p-5">
//                           <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-2 min-h-[3.5rem]">
//                             {product.name}
//                           </h3>

//                           <div className="flex items-center justify-between mb-4">
//                             <p className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
//                               ${product.price?.toFixed(2) || "0.00"}
//                             </p>
//                           </div>

//                           {qty === 0 ? (
//                             <button
//                               onClick={() => handleIncrease(product)}
//                               className="w-full flex items-center justify-center space-x-2 px-6 py-3.5 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white rounded-2xl font-semibold transition-all duration-300 shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 hover:scale-105 active:scale-95 group"
//                             >
//                               <GiCartwheel className="text-xl group-hover:rotate-12 transition-transform" />
//                               <span>Add to Cart</span>
//                             </button>
//                           ) : (
//                             <div className="flex items-center justify-between bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-2 border-2 border-emerald-200">
//                               <button
//                                 onClick={() => handleDecrease(product)}
//                                 className="w-10 h-10 flex items-center justify-center bg-white hover:bg-red-500 text-gray-700 hover:text-white rounded-xl font-bold transition-all duration-300 shadow-sm hover:shadow-lg hover:scale-110 active:scale-95"
//                               >
//                                 −
//                               </button>
//                               <span className="text-xl font-bold text-emerald-700 px-4">
//                                 {qty}
//                               </span>
//                               <button
//                                 onClick={() => updateQuantity(product.id, "inc")}
//                                 className="w-10 h-10 flex items-center justify-center bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white rounded-xl font-bold transition-all duration-300 shadow-lg shadow-emerald-500/30 hover:scale-110 active:scale-95"
//                               >
//                                 +
//                               </button>
//                             </div>
//                           )}
//                         </div>
//                       </div>
//                     );
//                   })}
//                 </div>

//                 {!searchTerm && (
//                   <div className="text-center">
//                     <button
//                       onClick={redirectToItemsPage}
//                       className="inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 group"
//                     >
//                       <span>
//                         View All {activeCategory === "All" ? "Products" : activeCategory}
//                       </span>
//                       <FiBarChart className="text-xl group-hover:translate-x-1 transition-transform" />
//                     </button>
//                   </div>
//                 )}
//               </>
//             ) : (

//               <div className="flex flex-col items-center justify-center py-20 px-4">
//                 <div className="w-32 h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mb-6 shadow-inner">
//                   <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//                   </svg>
//                 </div>
//                 <h3 className="text-2xl font-bold text-gray-900 mb-2">No Products Found</h3>
//                 <p className="text-gray-600 mb-6 text-center max-w-md">
//                   We couldn't find any products matching your search. Try different keywords or browse our categories.
//                 </p>
//                 <button
//                   onClick={() => setSearchTerm("")}
//                   className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white rounded-2xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
//                 >
//                   <FiX className="w-5 h-5" />
//                   <span>Clear Search</span>
//                 </button>
//               </div>
//             )}
//           </main>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ItemsHome;
