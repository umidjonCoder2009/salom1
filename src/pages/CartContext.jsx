import { createContext, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (item) => {
    // Har bir itemga unikal cartId qo‘shamiz
    const uniqueItem = { ...item, cartId: Date.now() + Math.random() };
    setCartItems((prev) => [...prev, uniqueItem]);
  };

  const removeFromCart = (cartId) => {
    // Faqat tanlangan mahsulotni o‘chirish
    setCartItems((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}
