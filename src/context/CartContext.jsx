import React, { createContext, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product, size) => {
    const existing = cartItems.find(
      (item) => item.id === product.id && item.size === size
    );

    if (existing) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, size, quantity: 1 }]);
    }
  };

  const removeFromCart = (id, size) => {
    setCartItems(cartItems.filter((item) => !(item.id === id && item.size === size)));
  };

  const incrementQty = (item) => {
    setCartItems(
      cartItems.map((i) =>
        i.id === item.id && i.size === item.size
          ? { ...i, quantity: i.quantity + 1 }
          : i
      )
    );
  };

  const decrementQty = (item) => {
    setCartItems(
      cartItems
        .map((i) =>
          i.id === item.id && i.size === item.size
            ? { ...i, quantity: Math.max(i.quantity - 1, 1) }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        incrementQty,
        decrementQty,
        cartCount,
        total,
        setCartItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
