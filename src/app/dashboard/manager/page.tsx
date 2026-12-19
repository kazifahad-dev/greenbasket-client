"use client";

import Link from "next/link";
import StatCard from "@/components/dashboard/StatCard";
import StatsCharts from "@/components/dashboard/StatsCharts";
import { useFetch } from "@/lib/useFetch";

type ManagerStats = {
  totalProducts: number;
  availableProducts: number;
  lowStockProducts: number;
  outOfStockProducts: number;
  totalOrders: number;
  pendingOrders: number;
  completedOrders: number;
  totalSales: number;
  byStatus: { status: string; count: number }[];
  monthlySales: { month: string; total: number }[];
};

export default function ManagerOverview() {
  const { data, loading, error } = useFetch<{ data: ManagerStats }>("/api/stats/manager");
  const s = data?.data;

  if (error) {
    return (
      <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
        <p className="text-xl font-semibold">{error}</p>
        <p className="mt-2 text-ink/70">শুরু করতে আগে আপনার store তৈরি করুন।</p>
        <Link href="/dashboard/manager/store" className="mt-6 inline-block rounded-full bg-accent px-6 py-3 font-semibold text-white">
          Create Store
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-primary">Overview</h1>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Products" value={s?.totalProducts} loading={loading} />
        <StatCard label="Available Products" value={s?.availableProducts} loading={loading} />
        <StatCard label="Low Stock Products" value={s?.lowStockProducts} loading={loading} />
        <StatCard label="Out of Stock Products" value={s?.outOfStockProducts} loading={loading} />
        <StatCard label="Total Orders" value={s?.totalOrders} loading={loading} />
        <StatCard label="Pending Orders" value={s?.pendingOrders} loading={loading} />
        <StatCard label="Completed Orders" value={s?.completedOrders} loading={loading} />
        <StatCard label="Total Sales" value={s ? `৳${s.totalSales}` : 0} loading={loading} />
      </div>

      {s && <StatsCharts byStatus={s.byStatus} monthlySales={s.monthlySales} />}
    </div>
  );
}