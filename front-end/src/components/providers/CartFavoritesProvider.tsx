"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import type { CartItem, Product } from "@/types/craft";

interface ToastItem {
  id: number;
  message: string;
}

interface CartFavoritesContextValue {
  items: CartItem[];
  favorites: number[];
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (product: Product, quantity?: number, toastText?: string) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  toggleFavorite: (productId: number) => void;
  isFavorite: (productId: number) => boolean;
  notify: (message: string) => void;
  totalItems: number;
  subtotalMad: number;
}

const CartFavoritesContext = createContext<CartFavoritesContextValue | null>(null);

export function CartFavoritesProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(() => {
      if (!active) return;
      try {
        const savedCart = localStorage.getItem("7erayfi-cart");
        const savedFavs = localStorage.getItem("7erayfi-favs");
        if (savedCart) setItems(JSON.parse(savedCart));
        if (savedFavs) setFavorites(JSON.parse(savedFavs));
      } catch {
        // Ignore corrupt local storage
      }
      setHydrated(true);
    }, 0);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("7erayfi-cart", JSON.stringify(items));
  }, [items, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("7erayfi-favs", JSON.stringify(favorites));
  }, [favorites, hydrated]);

  const notify = useCallback((message: string) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev.slice(-2), { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const addToCart = useCallback(
    (product: Product, quantity = 1, toastText?: string) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.product.id === product.id);
        if (existing) {
          return prev.map((i) =>
            i.product.id === product.id
              ? { ...i, quantity: Math.min(product.inStock, i.quantity + quantity) }
              : i
          );
        }
        return [...prev, { product, quantity }];
      });
      if (toastText) notify(toastText);
    },
    [notify]
  );

  const removeFromCart = useCallback((productId: number) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: number, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.product.id !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.product.id === productId ? { ...i, quantity } : i))
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const toggleFavorite = useCallback((productId: number) => {
    setFavorites((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  }, []);

  const isFavorite = useCallback(
    (productId: number) => favorites.includes(productId),
    [favorites]
  );

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotalMad = items.reduce((sum, i) => sum + i.product.priceMad * i.quantity, 0);

  return (
    <CartFavoritesContext.Provider
      value={{
        items,
        favorites,
        isCartOpen,
        setCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleFavorite,
        isFavorite,
        notify,
        totalItems,
        subtotalMad,
      }}
    >
      {children}

      {/* Floating Moroccan Saffron Toast Stack */}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-6 end-6 z-[90] flex flex-col gap-2.5"
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 18, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-[var(--gold)]/60 bg-[var(--bg-dark-section)] px-4 py-2.5 text-sm font-medium text-[#F6EEDC] shadow-xl backdrop-blur-md"
            >
              <Sparkles className="h-4 w-4 text-[var(--gold)]" />
              <span>{toast.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </CartFavoritesContext.Provider>
  );
}

export function useCartFavorites() {
  const ctx = useContext(CartFavoritesContext);
  if (!ctx) throw new Error("useCartFavorites must be used inside CartFavoritesProvider");
  return ctx;
}
