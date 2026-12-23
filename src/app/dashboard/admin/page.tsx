"use client";

import StatCard from "@/components/dashboard/StatCard";
import StatsCharts from "@/components/dashboard/StatsCharts";
import { useFetch } from "@/lib/useFetch";

type AdminStats = {
  totalCustomers: number;
  totalManagers: number;
  totalStores: number;
  totalProducts: number;
  totalOrders: number;
  pendingOrders: number;
  completedOrders: number;
  cancelledOrders: number;
  totalSales: number;
  byStatus: { status: string; count: number }[];
  monthlySales: { month: string; total: number }[];
};

export default function AdminOverview() {
  const { data, loading, error } = useFetch<{ data: AdminStats }>("/api/stats/admin");
  const s = data?.data;

  return (
    <div>
      <h1 className="text-3xl font-bold text-primary">Overview</h1>
      {error && <p className="mt-6 rounded-xl bg-red-50 p-4 text-red-700">{error}</p>}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Customers" value={s?.totalCustomers} loading={loading} />
        <StatCard label="Store Managers" value={s?.totalManagers} loading={loading} />
        <StatCard label="Total Stores" value={s?.totalStores} loading={loading} />
        <StatCard label="Total Products" value={s?.totalProducts} loading={loading} />
        <StatCard label="Total Orders" value={s?.totalOrders} loading={loading} />
        <StatCard label="Pending Orders" value={s?.pendingOrders} loading={loading} />
        <StatCard label="Delivered Orders" value={s?.completedOrders} loading={loading} />
        <StatCard label="Total Revenue" value={s ? `৳${s.totalSales}` : 0} loading={loading} />
      </div>

      {s && <StatsCharts byStatus={s.byStatus} monthlySales={s.monthlySales} />}
    </div>
  );
}