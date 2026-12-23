"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { useCart } from "@/context/CartContext";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { DELIVERY_CHARGE } from "@/lib/constants";

const PHONE = /^(?:\+?88)?01[3-9]\d{8}$/;

export default function CheckoutPage() {
  const router = useRouter();
  const { items, total, clear } = useCart();
  const { data: session } = authClient.useSession();

  const [name, setName] = useState<string | null>(null);
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"COD" | "SSLCOMMERZ">("COD");
  const [phoneError, setPhoneError] = useState("");
  const [loading, setLoading] = useState(false);

  if (items.length === 0 && !loading) {
    return (
      <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
        <p className="text-xl font-semibold">Checkout করার মতো কিছু নেই</p>
        <Link href="/shop" className="mt-6 inline-block rounded-full bg-accent px-6 py-3 font-semibold text-white">
          Go to Shop
        </Link>
      </div>
    );
  }

  const regularTotal = items.reduce((sum, i) => sum + (i.regularPrice ?? i.price) * i.quantity, 0);
  const discount = regularTotal - total;
  const storeCount = new Set(items.map((i) => i.storeId || i.storeName)).size;
  const delivery = storeCount * DELIVERY_CHARGE;
  const payable = total + delivery;

  const customerName = name ?? session?.user?.name ?? "";
  const input = "mt-1 w-full rounded-lg border border-primary/20 px-4 py-3 outline-none focus:border-primary";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // স্পেস ও হাইফেন বাদ দিয়ে যাচাই করা হয় (যেমন "+880 1357 091290")
    const cleanPhone = phone.replace(/[\s-]/g, "");
    if (!PHONE.test(cleanPhone)) {
      setPhoneError("সঠিক মোবাইল নম্বর দিন (যেমন 01712345678)");
      return;
    }
    setPhoneError("");
    setLoading(true);

    try {
      const order = await api<{ data: { _id: string }[] }>("/api/orders", {
        method: "POST",
        body: {
          items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
          delivery: { name: customerName, phone: cleanPhone, address },
          paymentMethod,
        },
      });

      if (paymentMethod === "COD") {
        clear();
        toast.success("অর্ডার সফল হয়েছে");
        router.push("/payment/cod");
        return;
      }

      try {
        const pay = await api<{ url: string }>("/api/payments/init", {
          method: "POST",
          body: { orderIds: order.data.map((o) => o._id) },
        });
        window.location.href = pay.url;
      } catch (err) {
        clear(); // অর্ডার তৈরি হয়ে গেছে, My Orders থেকে Pay Now করা যাবে
        toast.error(err instanceof Error ? err.message : "পেমেন্ট শুরু করা যায়নি");
        router.push("/payment/fail");
      }
    } catch (err) {
      setLoading(false);
      toast.error(err instanceof Error ? err.message : "অর্ডার করা যায়নি");
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-primary">Checkout</h1>

      <form onSubmit={handleSubmit} className="mt-6 grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-primary">Delivery Address</h2>
            <div className="mt-4 space-y-4">
              <div>
                <label htmlFor="name" className="text-sm font-medium">Customer Name</label>
                <input id="name" required value={customerName} onChange={(e) => setName(e.target.value)} className={input} />
              </div>
              <div>
                <label htmlFor="phone" className="text-sm font-medium">Contact Number</label>
                <input id="phone" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01XXXXXXXXX" className={input} />
                {phoneError && <p className="mt-1 text-sm text-red-600">{phoneError}</p>}
              </div>
              <div>
                <label htmlFor="address" className="text-sm font-medium">Delivery Address</label>
                <textarea id="address" required rows={3} value={address} onChange={(e) => setAddress(e.target.value)} className={input} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-primary">Payment Method</h2>
            <div className="mt-4 space-y-3">
              {[
                { value: "COD", label: "Cash on Delivery", text: "পণ্য হাতে পেয়ে টাকা দিন" },
                { value: "SSLCOMMERZ", label: "Pay online (SSLCommerz)", text: "কার্ড, মোবাইল ব্যাংকিং বা নেট ব্যাংকিং" },
              ].map((m) => (
                <label key={m.value} className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 ${paymentMethod === m.value ? "border-primary bg-primary/5" : "border-primary/20"}`}>
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === m.value}
                    onChange={() => setPaymentMethod(m.value as "COD" | "SSLCOMMERZ")}
                    className="mt-1"
                  />
                  <span>
                    <span className="block font-semibold">{m.label}</span>
                    <span className="text-sm text-ink/60">{m.text}</span>
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-primary">Order Summary</h2>
          <ul className="mt-4 space-y-1 text-sm">
            {items.map((i) => (
              <li key={i.productId} className="flex justify-between gap-2">
                <span className="truncate">{i.name} × {i.quantity}</span>
                <span>৳{i.price * i.quantity}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 space-y-2 border-t border-primary/10 pt-4">
            <div className="flex justify-between"><span>Subtotal</span><span>৳{regularTotal}</span></div>
            <div className="flex justify-between text-green-700"><span>Discount</span><span>− ৳{discount}</span></div>
            <div className="flex justify-between"><span>Delivery ({storeCount} store)</span><span>৳{delivery}</span></div>
            <div className="flex justify-between border-t border-primary/10 pt-2 text-lg font-bold text-primary">
              <span>Payable</span><span>৳{payable}</span>
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full rounded-full bg-accent px-6 py-3 font-semibold text-white disabled:opacity-60"
          >
            {loading ? "Processing..." : paymentMethod === "COD" ? "Place Order" : "Pay Now"}
          </button>
        </aside>
      </form>
    </div>
  );
}