"use client";

import Skeleton from "@/components/dashboard/Skeleton";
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
  delivery?: { name: string; phone: string };
};

const FLOW = ["Pending", "Confirmed", "Processing", "Ready for Delivery", "Out for Delivery", "Delivered"];

function nextOptions(order: Order) {
  if (order.status === "Cancelled" || order.status === "Delivered") return [];
  const options = FLOW.slice(FLOW.indexOf(order.status) + 1);
  const canCancel = order.paymentStatus === "Unpaid" && FLOW.indexOf(order.status) < 4;
  return canCancel ? [...options, "Cancelled"] : options;
}

export default function ManageOrdersPage() {
  const [version, setVersion] = useState(0);
  const { data, loading, error } = useFetch<{ data: Order[] }>(`/api/orders/store?v=${version}`);
  const orders = data?.data ?? [];

  async function handleStatus(id: string, status: string) {
    if (!status) return;
    try {
      await api(`/api/orders/${id}/status`, { method: "PATCH", body: { status } });
      toast.success("Status আপডেট হয়েছে");
      setVersion((v) => v + 1);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "আপডেট করা যায়নি");
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-primary">Manage Orders</h1>

      {error && <p className="mt-6 rounded-xl bg-red-50 p-4 text-red-700">{error}</p>}

      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-sm">
        {loading ? (
          <Skeleton />
        ) : orders.length === 0 ? (
          <p className="p-12 text-center">এখনো কোনো অর্ডার আসেনি।</p>
        ) : (
          <table className="w-full min-w-240 text-left text-sm">
            <thead className="border-b border-primary/10 text-ink/60">
              <tr>
                <th className="p-4">Order No.</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Date</th>
                <th className="p-4">Total</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Status</th>
                <th className="p-4">Update</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => {
                const options = nextOptions(o);
                return (
                  <tr key={o._id} className="border-b border-primary/5 last:border-0">
                    <td className="p-4 font-semibold">{o.orderNumber}</td>
                    <td className="p-4">
                      {o.delivery?.name}
                      <p className="text-xs text-ink/60">{o.delivery?.phone}</p>
                    </td>
                    <td className="p-4">{new Date(o.createdAt).toLocaleDateString("en-GB")}</td>
                    <td className="p-4">৳{o.total}</td>
                    <td className="p-4"><StatusBadge value={o.paymentStatus} /></td>
                    <td className="p-4"><StatusBadge value={o.status} /></td>
                    <td className="p-4">
                      {options.length === 0 ? (
                        <span className="text-ink/40">—</span>
                      ) : (
                        <select
                          value=""
                          onChange={(e) => handleStatus(o._id, e.target.value)}
                          className="rounded-lg border border-primary/20 bg-white px-3 py-2 text-sm"
                          aria-label="Update status"
                        >
                          <option value="">Update status</option>
                          {options.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      )}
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