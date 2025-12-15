import React, { useState } from "react";
import {
  FiSearch,
  FiBox,
  FiFilter,
  FiCalendar,
  FiPackage,
  FiTruck,
  FiCheckCircle,
  FiXCircle,
  FiShoppingBag,
} from "react-icons/fi";

const MyOrders = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  // بيانات وهمية للعرض (يمكن استبدالها ببيانات حقيقية)
  const orders = [
    {
      id: "ORD-12345",
      date: "Dec 10, 2024",
      items: [
        { name: "Organic Apples", quantity: 2, image: "/apple.jpg" },
        { name: "Fresh Bananas", quantity: 3, image: "/banana.jpg" },
      ],
      total: 45.99,
      status: "Delivered",
    },
    {
      id: "ORD-12344",
      date: "Dec 8, 2024",
      items: [{ name: "Green Tea", quantity: 1, image: "/tea.jpg" }],
      total: 12.5,
      status: "Shipped",
    },
    {
      id: "ORD-12343",
      date: "Dec 5, 2024",
      items: [
        { name: "Orange Juice", quantity: 2, image: "/juice.jpg" },
        { name: "Yogurt", quantity: 4, image: "/yogurt.jpg" },
      ],
      total: 28.75,
      status: "Processing",
    },
  ];

  const getStatusBadge = (status) => {
    const statusConfig = {
      Delivered: {
        icon: FiCheckCircle,
        gradient: "from-green-500 to-emerald-600",
        bg: "bg-green-500/10",
        border: "border-green-500/30",
        text: "text-green-400",
      },
      Shipped: {
        icon: FiTruck,
        gradient: "from-blue-500 to-cyan-600",
        bg: "bg-blue-500/10",
        border: "border-blue-500/30",
        text: "text-blue-400",
      },
      Processing: {
        icon: FiPackage,
        gradient: "from-amber-500 to-orange-600",
        bg: "bg-amber-500/10",
        border: "border-amber-500/30",
        text: "text-amber-400",
      },
      Cancelled: {
        icon: FiXCircle,
        gradient: "from-red-500 to-rose-600",
        bg: "bg-red-500/10",
        border: "border-red-500/30",
        text: "text-red-400",
      },
    };

    const config = statusConfig[status] || statusConfig.Processing;
    const Icon = config.icon;

    return (
      <span
        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl ${config.bg} border ${config.border} ${config.text} text-sm font-semibold`}
      >
        <Icon className="text-lg" />
        <span className="hidden sm:inline">{status}</span>
      </span>
    );
  };

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.items.some((item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    const matchesFilter =
      filterStatus === "All" || order.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-0 left-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 w-64 h-64 bg-green-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      {/* Grid Background */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, rgba(16, 185, 129, 0.3) 1px, transparent 0)",
            backgroundSize: "50px 50px",
          }}
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        {/* Header Section */}
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            Order History
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            My{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-green-400 to-teal-400 bg-clip-text text-transparent">
              Orders
            </span>
          </h1>
          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Track, return, or buy things again. You can see your order history
            and details here.
          </p>
        </div>

        {/* Search & Filter Section */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative group">
            <input
              type="text"
              placeholder="Search by order ID, product name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 text-slate-200 placeholder-slate-500 text-sm sm:text-base rounded-2xl py-4 pl-12 pr-5 focus:outline-none focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-300"
            />
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-emerald-400 transition-colors">
              <FiSearch className="text-xl" />
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            {["All", "Processing", "Shipped", "Delivered", "Cancelled"].map(
              (status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    filterStatus === status
                      ? "bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg shadow-emerald-500/30"
                      : "bg-slate-800/50 border border-slate-700/50 text-slate-300 hover:bg-slate-800 hover:text-white hover:border-emerald-500/30"
                  }`}
                >
                  {status}
                </button>
              )
            )}
          </div>
        </div>

        {/* Orders Display */}
        {filteredOrders.length > 0 ? (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <div
                key={order.id}
                className="group bg-slate-800/30 backdrop-blur-md border border-slate-700/50 rounded-3xl overflow-hidden hover:border-emerald-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-500/10"
              >
                <div className="p-6 sm:p-8">
                  {/* Mobile & Desktop Layout */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Order Info - Left Side */}
                    <div className="lg:col-span-8 space-y-4">
                      {/* Order ID & Date */}
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-700/50">
                        <div>
                          <p className="text-slate-400 text-xs font-medium mb-1">
                            Order ID
                          </p>
                          <p className="text-white text-lg font-bold">
                            {order.id}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 text-slate-400">
                          <FiCalendar className="text-emerald-400" />
                          <span className="text-sm">{order.date}</span>
                        </div>
                      </div>

                      {/* Items List */}
                      <div className="space-y-3">
                        {order.items.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-4 p-3 bg-slate-900/30 rounded-2xl border border-slate-700/30"
                          >
                            <div className="w-16 h-16 bg-slate-700/50 rounded-xl flex items-center justify-center flex-shrink-0">
                              <FiShoppingBag className="text-2xl text-emerald-400" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-white font-semibold text-sm sm:text-base truncate">
                                {item.name}
                              </p>
                              <p className="text-slate-400 text-xs sm:text-sm">
                                Quantity: {item.quantity}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Divider (Desktop only) */}
                    <div className="hidden lg:block lg:col-span-0">
                      <div className="w-px h-full bg-gradient-to-b from-transparent via-slate-700 to-transparent"></div>
                    </div>

                    {/* Total & Status - Right Side */}
                    <div className="lg:col-span-3 flex flex-col justify-between gap-4">
                      <div className="space-y-4">
                        {/* Total */}
                        <div className="p-4 bg-slate-900/50 rounded-2xl border border-slate-700/50">
                          <p className="text-slate-400 text-xs font-medium mb-1">
                            Total Amount
                          </p>
                          <p className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent">
                            ${order.total.toFixed(2)}
                          </p>
                        </div>

                        {/* Status Badge */}
                        <div>
                          <p className="text-slate-400 text-xs font-medium mb-2">
                            Order Status
                          </p>
                          {getStatusBadge(order.status)}
                        </div>
                      </div>

                      {/* Action Button */}
                      <button className="w-full py-3 px-4 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white rounded-2xl font-semibold transition-all duration-300 shadow-lg shadow-emerald-500/20 hover:shadow-xl hover:scale-105 active:scale-95">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="bg-slate-800/30 backdrop-blur-md border border-slate-700/50 rounded-3xl overflow-hidden shadow-2xl">
            <div className="min-h-[500px] flex flex-col items-center justify-center p-8 sm:p-12 text-center">
              <div className="mb-8 relative group">
                <div className="absolute inset-0 bg-emerald-500/20 rounded-full blur-3xl group-hover:bg-emerald-500/30 transition-all duration-500"></div>
                <div className="relative w-28 h-28 bg-slate-800/80 border-2 border-slate-700 rounded-full flex items-center justify-center">
                  <FiBox className="text-5xl text-emerald-400/80" />
                </div>
              </div>

              <h3 className="text-white text-2xl sm:text-3xl font-bold mb-3">
                No Orders Found
              </h3>
              <p className="text-slate-400 text-sm sm:text-base max-w-md leading-relaxed mb-8">
                {searchTerm || filterStatus !== "All"
                  ? "We couldn't find any orders matching your search. Try adjusting your filters."
                  : "You haven't placed any orders yet. Start shopping to see your order history here."}
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                {(searchTerm || filterStatus !== "All") && (
                  <button
                    onClick={() => {
                      setSearchTerm("");
                      setFilterStatus("All");
                    }}
                    className="px-8 py-3.5 rounded-2xl bg-slate-800/50 border border-slate-700/50 text-slate-300 hover:bg-slate-800 hover:text-white hover:border-emerald-500/30 font-semibold transition-all duration-300"
                  >
                    Clear Filters
                  </button>
                )}
                <button className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300">
                  Start Shopping
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrders;
