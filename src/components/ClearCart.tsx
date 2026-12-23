"use client";

import { useEffect } from "react";
import { useCart } from "@/context/CartContext";


export default function ClearCart() {
  const { clear } = useCart();

  useEffect(() => {
    clear();
    
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}