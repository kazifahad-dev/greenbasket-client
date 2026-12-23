"use client";

import Skeleton from "@/components/dashboard/Skeleton";
import { useState } from "react";
import StatusBadge from "@/components/dashboard/StatusBadge";
import { useFetch } from "@/lib/useFetch";

type Txn = {
  id: string;
  transactionId: string | null;
  orderNumber: string;
  customer?: string;
  amount: number;
  paymentMethod: string;
  paymentStatus: string;
  paidAt: string | null;
};

const FILTERS = ["All", "Paid", "Unpaid"];

export default function TransactionsPage() {
  const [filter, setFilter] = useState("All");
  const query = filter === "All" ? "" : `?status=${filter}`;
  const { data, loading, error } = useFetch<{ data: Txn[] }>(`/api/admin/transactions${query}`);
  const rows = data?.data ?? [];

  return (
    <div>
      <h1 className="text-3xl font-bold text-primary">Manage Transactions</h1>

      <div className="mt-6 flex gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`rounded-full px-5 py-2 text-sm font-semibold ${filter === f ? "bg-primary text-white" : "border border-primary text-primary"}`}
          >
            {f}
          </button>
        ))}
      </div>

      {error && <p className="mt-6 rounded-xl bg-red-50 p-4 text-red-700">{error}</p>}

      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-sm">
        {loading ? (
          <Skeleton />
        ) : rows.length === 0 ? (
          <p className="p-12 text-center">কোনো transaction পাওয়া যায়নি।</p>
        ) : (
          <table className="w-full min-w-4xl text-left text-sm">
            <thead className="border-b border-primary/10 text-ink/60">
              <tr>
                <th className="p-4">Order No.</th>
                <th className="p-4">Transaction ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Method</th>
                <th className="p-4">Status</th>
                <th className="p-4">Paid At</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((t) => (
                <tr key={t.id} className="border-b border-primary/5 last:border-0">
                  <td className="p-4 font-semibold">{t.orderNumber}</td>
                  <td className="p-4">{t.transactionId ?? "—"}</td>
                  <td className="p-4">{t.customer}</td>
                  <td className="p-4">৳{t.amount}</td>
                  <td className="p-4">{t.paymentMethod}</td>
                  <td className="p-4"><StatusBadge value={t.paymentStatus} /></td>
                  <td className="p-4">{t.paidAt ? new Date(t.paidAt).toLocaleDateString("en-GB") : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}