"use client";
import { createContext, useContext, useSyncExternalStore } from "react";
import type { Product } from "@/lib/types";
import { finalPrice } from "@/lib/types";

export type CartItem = {
  productId: string;
  name: string;
  image: string;
  unit: string;
  price: number;
  regularPrice: number;
  storeId: string;
  storeName: string;
  stock: number;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  count: number;
  total: number;
  addItem: (product: Product) => void;
  setQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const KEY = "greenbasket-cart";
const EMPTY: CartItem[] = [];


const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedItems: CartItem[] = EMPTY;

function readCart(): CartItem[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {}
  if (raw === cachedRaw) return cachedItems;

  cachedRaw = raw;
  try {
    cachedItems = raw ? JSON.parse(raw) : EMPTY;
  } catch {
    cachedItems = EMPTY;
  }
  return cachedItems;
}

function writeCart(items: CartItem[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {}
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(subscribe, readCart, () => EMPTY);

  function setItems(update: (prev: CartItem[]) => CartItem[]) {
    writeCart(update(readCart()));
  }

  function addItem(product: Product) {
    setItems((prev) => {
      const found = prev.find((i) => i.productId === product._id);
      if (found) {
        return prev.map((i) =>
          i.productId === product._id ? { ...i, quantity: Math.min(i.quantity + 1, product.stock) } : i
        );
      }
      return [
        ...prev,
        {
          productId: product._id,
          name: product.name,
          image: product.image,
          unit: product.unit,
          price: finalPrice(product),
          regularPrice: product.price,
          storeId: product.store?._id ?? "",
          storeName: product.store?.name ?? "",
          stock: product.stock,
          quantity: 1,
        },
      ];
    });
  }

  function setQuantity(productId: string, quantity: number) {
    setItems((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, quantity: Math.max(1, Math.min(quantity, i.stock)) } : i))
    );
  }

  function removeItem(productId: string) {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  }

  const value: CartContextValue = {
    items,
    count: items.reduce((sum, i) => sum + i.quantity, 0),
    total: items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    addItem,
    setQuantity,
    removeItem,
    clear: () => setItems(() => []),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}