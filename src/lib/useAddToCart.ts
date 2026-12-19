"use client";

import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useCart } from "@/context/CartContext";
import { authClient } from "@/lib/auth-client";
import type { Product } from "@/lib/types";

export function useAddToCart() {
  const router = useRouter();
  const pathname = usePathname();
  const { addItem } = useCart();
  const { data: session } = authClient.useSession();

  return function handleAdd(product: Product) {
    if (!session?.user) {
      toast.error("আগে লগইন করুন");
      router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
      return;
    }
    if (session.user.role !== "customer") {
      toast.error("শুধু customer অ্যাকাউন্ট দিয়ে কেনা যায়");
      return;
    }
    addItem(product);
    toast.success(`${product.name} cart-এ যোগ হয়েছে`);
  };
}