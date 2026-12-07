"use client";

import { createContext, useContext, useEffect, useState } from "react";

const BagContext = createContext(null);
const STORAGE_KEY = "april_cart_v1";

export function BagProvider({ children }) {
  const [items, setItems] = useState([]);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // ignore storage read errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage write errors
    }
  }, [items, hydrated]);

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  const addItem = (product, size, openDrawer = true) => {
    setItems((prev) => {
      const existing = prev.find(
        (i) => i.slug === product.slug && i.size === size
      );
      if (existing) {
        return prev.map((i) =>
          i.slug === product.slug && i.size === size
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [
        ...prev,
        {
          slug: product.slug,
          name: product.name,
          category: product.category,
          price_cents: product.price_cents,
          image: product.image || "/images/tuxedo-model.jpg",
          size,
          quantity: 1,
        },
      ];
    });
    if (openDrawer) setIsOpen(true);
  };

  const updateQuantity = (slug, size, delta) => {
    setItems((prev) =>
      prev
        .map((i) =>
          i.slug === slug && i.size === size
            ? { ...i, quantity: i.quantity + delta }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const removeItem = (slug, size) => {
    setItems((prev) =>
      prev.filter((i) => !(i.slug === slug && i.size === size))
    );
  };

  const clearBag = () => setItems([]);

  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalCents = items.reduce(
    (sum, i) => sum + i.price_cents * i.quantity,
    0
  );

  return (
    <BagContext.Provider
      value={{
        items,
        count,
        totalCents,
        isOpen,
        openCart,
        closeCart,
        addItem,
        updateQuantity,
        removeItem,
        clearBag,
      }}
    >
      {children}
    </BagContext.Provider>
  );
}

export function useBag() {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error("useBag must be used inside BagProvider");
  return ctx;
}
