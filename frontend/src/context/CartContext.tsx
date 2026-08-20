import React, { createContext, useContext, useState, useEffect } from 'react';
import { MenuItem, CartItem } from '../types';

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: MenuItem) => void;
  removeFromCart: (itemId: string | number) => void;
  increaseQuantity: (itemId: string | number) => void;
  decreaseQuantity: (itemId: string | number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartCount: () => number;
  getItemQuantity: (itemId: string | number) => number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'laura_indian_cafe_cart_v1';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      console.warn('Failed to save cart to localStorage', e);
    }
  }, [cart]);

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((ci) => String(ci.item.id) === String(item.id));
      if (existing) {
        return prev.map((ci) =>
          String(ci.item.id) === String(item.id)
            ? { ...ci, quantity: ci.quantity + 1 }
            : ci
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string | number) => {
    setCart((prev) => prev.filter((ci) => String(ci.item.id) !== String(itemId)));
  };

  const increaseQuantity = (itemId: string | number) => {
    setCart((prev) =>
      prev.map((ci) =>
        String(ci.item.id) === String(itemId)
          ? { ...ci, quantity: ci.quantity + 1 }
          : ci
      )
    );
  };

  const decreaseQuantity = (itemId: string | number) => {
    setCart((prev) => {
      const existing = prev.find((ci) => String(ci.item.id) === String(itemId));
      if (existing && existing.quantity > 1) {
        return prev.map((ci) =>
          String(ci.item.id) === String(itemId)
            ? { ...ci, quantity: ci.quantity - 1 }
            : ci
        );
      }
      return prev.filter((ci) => String(ci.item.id) !== String(itemId));
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, ci) => total + ci.item.price * ci.quantity, 0);
  };

  const getCartCount = () => {
    return cart.reduce((count, ci) => count + ci.quantity, 0);
  };

  const getItemQuantity = (itemId: string | number) => {
    const found = cart.find((ci) => String(ci.item.id) === String(itemId));
    return found ? found.quantity : 0;
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        getCartTotal,
        getCartCount,
        getItemQuantity,
        isCartOpen,
        setIsCartOpen,
      }}
    >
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
