import React, { useState, useMemo } from "react";
import {
  FiSearch,
  FiChevronDown,
  FiChevronUp,
  FiMinus,
  FiPlus,
  FiShoppingCart,
  FiFilter,
} from "react-icons/fi";
import { products } from "../assets/dummyData";

/* ==========================================
   1. Product Card Component (Modernized)
========================================== */
const ProductCard = ({ product }) => {
  const [quantity, setQuantity] = useState(0);

  const inc = () => setQuantity((q) => q + 1);
  const dec = () =>
    setQuantity((q) => {
      if (q <= 1) return 0;
      return q - 1;
    });

  return (
    <div className="group relative bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-2xl overflow-hidden hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-900/20 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
      {/* Image Area with Gradient Overlay */}
      <div className="relative h-48 p-6 bg-gradient-to-b from-slate-800/50 to-transparent flex items-center justify-center">
        <div className="absolute inset-0 bg-emerald-500/5 group-hover:bg-emerald-500/10 transition-colors duration-300" />
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain drop-shadow-lg transform group-hover:scale-110 transition-transform duration-500"
        />
        {/* Badge (Optional) */}
        <div className="absolute top-3 right-3 bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2 py-1 rounded-full border border-emerald-500/30 backdrop-blur-md">
          {product.instok ? "Instock" : "noinstock"}
        </div>
      </div>

      {/* Content Area */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="mb-4">
          <h3 className="text-lg font-bold text-white mb-1 group-hover:text-emerald-400 transition-colors line-clamp-1">
            {product.name}
          </h3>
          <p className="text-sm text-slate-400 line-clamp-2">
            Premium organic quality
          </p>
        </div>

        <div className="mt-auto">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xl font-bold text-white">
              ₹{product.price}
            </span>
            <span className="text-xs text-slate-500 line-through decoration-emerald-500/50">
              ₹{(product.price * 1.2).toFixed(0)}
            </span>
          </div>

          {/* Action Buttons */}
          {quantity === 0 ? (
            <button
              onClick={() => setQuantity(1)}
              className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold text-sm transition-all duration-300 shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 flex items-center justify-center gap-2 active:scale-[0.98]"
            >
              Add to Cart <FiShoppingCart className="text-lg" />
            </button>
          ) : (
            <div className="w-full h-[46px] bg-slate-900/80 border border-emerald-500/50 rounded-xl flex items-center justify-between px-1 shadow-inner relative overflow-hidden">
              {/* Decrement */}
              <button
                onClick={dec}
                className="w-10 h-full flex items-center justify-center text-emerald-400 hover:bg-emerald-500/20 rounded-lg transition-colors active:scale-90"
              >
                <FiMinus />
              </button>

              {/* Count */}
              <div className="font-bold text-white tabular-nums select-none animate-in fade-in zoom-in duration-200">
                {quantity}
              </div>

              {/* Increment */}
              <button
                onClick={inc}
                className="w-10 h-full flex items-center justify-center text-emerald-400 hover:bg-emerald-500/20 rounded-lg transition-colors active:scale-90"
              >
                <FiPlus />
              </button>

              {/* Progress Bar Effect at bottom */}
              <div
                className="absolute bottom-0 left-0 h-0.5 bg-emerald-500 transition-all duration-300"
                style={{ width: `${Math.min(quantity * 10, 100)}%` }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ==========================================
   2. Category Section Component
========================================== */
const CategorySection = ({ title, products, isSearching }) => {
  const [open, setOpen] = useState(false);

  // Auto-expand if searching, otherwise stick to limit
  const showAll = isSearching || open;
  const visibleProducts = showAll ? products : products.slice(0, 4);

  if (products.length === 0) return null;

  return (
    <section className="mb-16 animate-fade-in-up">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-8 bg-gradient-to-b from-emerald-400 to-teal-600 rounded-full"></span>
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            {title}
          </h2>
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-xs text-slate-400 font-mono">
          {products.length}
        </span>
        <div className="flex-grow h-px bg-gradient-to-r from-emerald-900/50 to-transparent" />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8">
        {visibleProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {/* Show More Button */}
      {!isSearching && products.length > 4 && (
        <div className="flex justify-center mt-10">
          <div className="relative group">
            <div className="absolute inset-0 bg-emerald-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <button
              onClick={() => setOpen(!open)}
              className="relative flex items-center gap-2 px-8 py-2.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300 hover:text-white hover:border-emerald-500/50 hover:bg-slate-700 transition-all duration-300"
            >
              <span className="text-sm font-medium">
                {open ? "Show Less" : "Discover More"}
              </span>
              {open ? <FiChevronUp /> : <FiChevronDown />}
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

/* ==========================================
   3. Main Page Component
========================================== */
const ProductsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const categories = [
    "Fruits",
    "Vegetables",
    "Dairy",
    "Beverages",
    "Snacks",
    "Seafood",
    "Bakery",
    "Meat",
  ];

  // Filtering Logic
  const filteredData = useMemo(() => {
    const term = searchTerm.toLowerCase().trim();
    const filterCategory = (category) =>
      products.filter(
        (p) =>
          p.category === category &&
          (!term || p.name.toLowerCase().includes(term))
      );

    const result = {};
    categories.forEach((cat) => (result[cat] = filterCategory(cat)));
    return result;
  }, [searchTerm]);

  const hasResults = Object.values(filteredData).some((arr) => arr.length > 0);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-emerald-500/30 pb-24 relative overflow-x-hidden">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-emerald-900/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-teal-900/10 rounded-full blur-[120px]" />
      </div>

      {/* Header & Search */}
      <div className="relative pt-24 pb-16 px-4 text-center z-10">
        <h1 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">
          Our{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-500">
            Products
          </span>
        </h1>
        <p className="text-slate-400 max-w-lg mx-auto mb-10 text-lg">
          Explore our curated selection of premium organic goods, fresh from the
          farm to your table.
        </p>

        {/* Floating Search Bar */}
        <div className="max-w-2xl mx-auto relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl opacity-20 group-hover:opacity-40 blur transition duration-500"></div>
          <div className="relative bg-slate-900/90 backdrop-blur-xl border border-slate-700/50 rounded-2xl flex items-center p-2 shadow-2xl">
            <FiSearch className="text-2xl text-slate-500 ml-4 mr-3" />
            <input
              type="text"
              placeholder="Search for apples, milk, bread..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent outline-none border-none focus:ring-0 text-white placeholder-slate-500 text-lg h-12"
            />
            {/* Filter Icon (Visual only) */}
            <div className="hidden sm:flex items-center gap-2 px-4 border-l border-slate-700 text-slate-400 text-sm font-medium cursor-pointer hover:text-emerald-400 transition-colors">
              <FiFilter /> Filter
            </div>
          </div>
        </div>

        {searchTerm && (
          <p className="mt-4 text-emerald-400/80 text-sm font-medium animate-pulse">
            Searching for "{searchTerm}"...
          </p>
        )}
      </div>

      {/* Categories Grid */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {hasResults ? (
          categories.map((cat) => (
            <CategorySection
              key={cat}
              title={cat}
              products={filteredData[cat]}
              isSearching={!!searchTerm}
            />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in-up">
            <div className="w-24 h-24 bg-slate-800/50 rounded-full flex items-center justify-center mb-6">
              <FiSearch className="text-4xl text-slate-600" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">
              No products found
            </h3>
            <p className="text-slate-400 mb-8">
              We couldn't find anything matching "{searchTerm}".
            </p>
            <button
              onClick={() => setSearchTerm("")}
              className="px-8 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition-all shadow-lg shadow-emerald-600/20"
            >
              Clear Search
            </button>
          </div>
        )}
      </div>

    </div>
  );
};

export default ProductsPage;
