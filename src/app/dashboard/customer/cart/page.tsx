"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, count, total, setQuantity, removeItem } = useCart();

  if (items.length === 0) {
    return (
      <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
        <p className="text-xl font-semibold">আপনার cart খালি</p>
        <p className="mt-2 text-ink/70">পছন্দের পণ্য যোগ করতে Shop-এ যান।</p>
        <Link href="/shop" className="mt-6 inline-block rounded-full bg-accent px-6 py-3 font-semibold text-white">
          Go to Shop
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-primary">My Cart</h1>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <div className="space-y-4 xl:col-span-2">
          {items.map((item) => (
            <div key={item.productId} className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-sm sm:flex-row sm:items-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image} alt={item.name} className="h-24 w-24 shrink-0 rounded-xl object-cover" />

              <div className="min-w-0 flex-1">
                <h3 className="truncate text-lg font-bold">{item.name}</h3>
                <p className="text-sm text-ink/60">{item.storeName} · per {item.unit}</p>
                <p className="mt-1 font-semibold text-primary">৳{item.price}</p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Decrease"
                  onClick={() => setQuantity(item.productId, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                  className="h-9 w-9 rounded-full border border-primary text-lg font-bold text-primary disabled:opacity-40"
                >
                  −
                </button>
                <span className="w-8 text-center font-semibold">{item.quantity}</span>
                <button
                  type="button"
                  aria-label="Increase"
                  onClick={() => setQuantity(item.productId, item.quantity + 1)}
                  disabled={item.quantity >= item.stock}
                  className="h-9 w-9 rounded-full border border-primary text-lg font-bold text-primary disabled:opacity-40"
                >
                  +
                </button>
              </div>

              <div className="text-right sm:w-24">
                <p className="font-bold">৳{item.price * item.quantity}</p>
                <button type="button" onClick={() => removeItem(item.productId)} className="text-sm text-red-600 hover:underline">
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-primary">Cart Summary</h2>
          <div className="mt-4 flex justify-between">
            <span>Total quantity</span>
            <span className="font-semibold">{count}</span>
          </div>
          <div className="mt-2 flex justify-between">
            <span>Total price</span>
            <span className="font-semibold">৳{total}</span>
          </div>
          <p className="mt-2 text-xs text-ink/60">Delivery charge checkout-এ যোগ হবে।</p>
          <Link
            href="/dashboard/customer/checkout"
            className="mt-6 block rounded-full bg-accent px-6 py-3 text-center font-semibold text-white"
          >
            Proceed to Checkout
          </Link>
        </aside>
      </div>
    </div>
  );
}