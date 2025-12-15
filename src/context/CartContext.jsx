import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem("cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Sync with localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Add item or increase quantity
  const addToCart = (item, qty = 1) => {
    setCart((prev) => {
      const exist = prev.find((ci) => ci.id === item.id);
      if (exist) {
        return prev.map((ci) =>
          ci.id === item.id ? { ...ci, quantity: ci.quantity + qty } : ci
        );
      }
      return [...prev, { ...item, quantity: qty }];
    });
  };

  // Remove item
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((ci) => ci.id !== id));
  };

  // Clear cart
  const clearCart = () => setCart([]);

  // Update quantity (inc / dec)
  const updateQuantity = (id, type) => {
    setCart((prev) =>
      prev
        .map((ci) => {
          if (ci.id !== id) return ci;
          const newQty = type === "inc" ? ci.quantity + 1 : ci.quantity - 1;
          return { ...ci, quantity: newQty };
        })
        .filter((ci) => ci.quantity > 0)
    );
  };

  // Total price
  const getCartTotal = () =>
    cart.reduce((sum, ci) => sum + ci.price * ci.quantity, 0);

  // Total count
  const cartCount = cart.reduce((count, ci) => count + ci.quantity, 0);

  const value = {
    cart,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getCartTotal,
    cartCount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
};
