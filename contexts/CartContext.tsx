import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Ad } from '../types';

interface CartContextType {
  cartItems: Ad[];
  addToCart: (ad: Ad) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  total: number;
  isInCart: (id: string) => boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<Ad[]>([]);

  const addToCart = (ad: Ad) => {
    // Prevent duplicates
    if (!isInCart(ad.id)) {
      setCartItems(prev => [...prev, ad]);
    }
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const isInCart = (id: string) => {
    return cartItems.some(item => item.id === id);
  };

  // Defensively cast price to Number to prevent string concatenation (e.g. 0 + "1300" = "01300")
  const total = cartItems.reduce((sum, item) => sum + Number(item.price), 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart, total, isInCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};