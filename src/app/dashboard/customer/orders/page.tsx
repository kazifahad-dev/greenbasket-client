"use client";

import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import StatusBadge from "@/components/dashboard/StatusBadge";
import { api } from "@/lib/api";
import { useFetch } from "@/lib/useFetch";

type Order = {
  _id: string;
  orderNumber: string;
  total: number;
  status: string;
  paymentStatus: string;
  paymentMethod: string;
  createdAt: string;
  store?: { name: string } | null;
};

export default function MyOrdersPage() {
  const [version, setVersion] = useState(0);
  const [busyId, setBusyId] = useState("");
  const { data, loading, error } = useFetch<{ data: Order[] }>(`/api/orders/my?v=${version}`);
  const orders = data?.data ?? [];

  async function handleCancel(id: string) {
    if (!window.confirm("এই অর্ডার বাতিল করবেন?")) return;
    setBusyId(id);
    try {
      await api(`/api/orders/${id}/cancel`, { method: "PATCH" });
      toast.success("অর্ডার বাতিল হয়েছে");
      setVersion((v) => v + 1);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "বাতিল করা যায়নি");
    }
    setBusyId("");
  }

  async function handlePay(id: string) {
    setBusyId(id);
    try {
      const pay = await api<{ url: string }>("/api/payments/init", { method: "POST", body: { orderIds: [id] } });
      window.location.assign(pay.url);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "পেমেন্ট শুরু করা যায়নি");
      setBusyId("");
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-primary">My Orders</h1>

      {error && <p className="mt-6 rounded-xl bg-red-50 p-4 text-red-700">{error}</p>}

      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-sm">
        {loading ? (
          <div className="space-y-3 p-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-10 animate-pulse rounded bg-primary/10" />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-xl font-semibold">আপনি এখনো কোনো অর্ডার করেননি</p>
            <Link href="/shop" className="mt-4 inline-block rounded-full bg-accent px-6 py-3 font-semibold text-white">
              Start Shopping
            </Link>
          </div>
        ) : (
          <table className="w-full min-w-[56rem] text-left text-sm">
            <thead className="border-b border-primary/10 text-ink/60">
              <tr>
                <th className="p-4">Order No.</th>
                <th className="p-4">Store</th>
                <th className="p-4">Date</th>
                <th className="p-4">Total</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => {
                const canCancel = o.paymentStatus === "Unpaid" && (o.status === "Pending" || o.status === "Confirmed");
                const canPay = o.paymentMethod === "SSLCOMMERZ" && o.paymentStatus === "Unpaid" && o.status === "Pending";
                return (
                  <tr key={o._id} className="border-b border-primary/5 last:border-0">
                    <td className="p-4 font-semibold">{o.orderNumber}</td>
                    <td className="p-4">{o.store?.name}</td>
                    <td className="p-4">{new Date(o.createdAt).toLocaleDateString("en-GB")}</td>
                    <td className="p-4">৳{o.total}</td>
                    <td className="p-4">
                      <StatusBadge value={o.paymentStatus} />
                      <p className="mt-1 text-xs text-ink/60">{o.paymentMethod === "COD" ? "Cash on Delivery" : "SSLCommerz"}</p>
                    </td>
                    <td className="p-4"><StatusBadge value={o.status} /></td>
                    <td className="space-x-2 p-4">
                      {canPay && (
                        <button
                          type="button"
                          disabled={busyId === o._id}
                          onClick={() => handlePay(o._id)}
                          className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white disabled:opacity-50"
                        >
                          Pay Now
                        </button>
                      )}
                      {canCancel && (
                        <button
                          type="button"
                          disabled={busyId === o._id}
                          onClick={() => handleCancel(o._id)}
                          className="rounded-full border border-red-600 px-3 py-1 text-xs font-semibold text-red-600 disabled:opacity-50"
                        >
                          Cancel
                        </button>
                      )}
                      {!canPay && !canCancel && <span className="text-ink/40">—</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}