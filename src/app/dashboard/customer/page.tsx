"use client";

import Link from "next/link";
import Skeleton from "@/components/dashboard/Skeleton";
import StatCard from "@/components/dashboard/StatCard";
import StatsCharts from "@/components/dashboard/StatsCharts";
import { useFetch } from "@/lib/useFetch";

type RecentOrder = {
  _id: string;
  orderNumber: string;
  total: number;
  status: string;
  createdAt: string;
  store?: { name: string } | null;
};

type CustomerStats = {
  totalOrders: number;
  pendingOrders: number;
  completedOrders: number;
  cancelledOrders: number;
  recentOrders: RecentOrder[];
  byStatus: { status: string; count: number }[];
  monthlySales: { month: string; total: number }[];
};

export default function CustomerOverview() {
  const { data, loading, error } = useFetch<{ data: CustomerStats }>("/api/stats/customer");
  const stats = data?.data;

  const cards = [
    { label: "Total Orders", value: stats?.totalOrders },
    { label: "Pending Orders", value: stats?.pendingOrders },
    { label: "Completed Orders", value: stats?.completedOrders },
    { label: "Cancelled Orders", value: stats?.cancelledOrders },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-primary">Overview</h1>

      {error && <p className="mt-6 rounded-xl bg-red-50 p-4 text-red-700">{error}</p>}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <StatCard key={c.label} label={c.label} value={c.value} loading={loading} />
        ))}
      </div>

      {stats && (
        <StatsCharts
          byStatus={stats.byStatus}
          monthlySales={stats.monthlySales}
          salesTitle="Monthly spending (৳)"
          salesName="Spent"
        />
      )}

      <h2 className="mt-10 text-xl font-bold text-primary">Recent Orders</h2>
      <div className="mt-4 overflow-x-auto rounded-2xl bg-white shadow-sm">
        {loading ? (
          <Skeleton />
        ) : !stats?.recentOrders.length ? (
          <div className="p-10 text-center">
            <p className="font-semibold">এখনো কোনো অর্ডার নেই</p>
            <Link href="/shop" className="mt-4 inline-block rounded-full bg-accent px-6 py-2 font-semibold text-white">
              Start Shopping
            </Link>
          </div>
        ) : (
          <table className="w-full min-w-lg text-left text-sm">
            <thead className="border-b border-primary/10 text-ink/60">
              <tr>
                <th className="p-4">Order</th>
                <th className="p-4">Store</th>
                <th className="p-4">Date</th>
                <th className="p-4">Total</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {stats?.recentOrders.map((o) => (
                <tr key={o._id} className="border-b border-primary/5 last:border-0">
                  <td className="p-4 font-semibold">{o.orderNumber}</td>
                  <td className="p-4">{o.store?.name}</td>
                  <td className="p-4">{new Date(o.createdAt).toLocaleDateString("en-GB")}</td>
                  <td className="p-4">৳{o.total}</td>
                  <td className="p-4">{o.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}