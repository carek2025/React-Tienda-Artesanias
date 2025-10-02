import React, { createContext, useState, useContext } from "react";
import toast from "react-hot-toast";

// 1. Creamos el contexto
export const CartContext = createContext();

// Hook personalizado para usar el contexto más fácilmente
export const useCart = () => useContext(CartContext);

// context/CartContext.js
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [cartStatus, setCartStatus] = useState("en_carrito");
  // estados: en_carrito | pendiente | pagado

  const addToCart = (product) => {
    const existingItem = cartItems.find((item) => item.id === product.id);
    if (existingItem) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
    setCartStatus("en_carrito");
    toast.success(`${product.name} añadido al carrito!`);
  };

  const removeFromCart = (productId) => {
    setCartItems(cartItems.filter((item) => item.id !== productId));
    if (cartItems.length === 1) setCartStatus("en_carrito");
    toast.error("Producto eliminado del carrito.");
  };

  const processPayment = () => {
    setCartStatus("pagado");
    setCartItems([]);
    toast.success("🎉 Compra realizada con éxito");
  };

  const value = {
    cartItems,
    cartStatus,
    addToCart,
    removeFromCart,
    processPayment,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
