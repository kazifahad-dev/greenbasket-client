"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type Props = {
  byStatus: { status: string; count: number }[];
  monthlySales: { month: string; total: number }[];
  salesTitle?: string;
  salesName?: string;
};

function ChartBox({ title, empty, children }: { title: string; empty: boolean; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h3 className="font-bold text-primary">{title}</h3>
      <div className="mt-4 h-64">
        {empty ? (
          <p className="flex h-full items-center justify-center text-ink/60">এখনো কোনো ডেটা নেই</p>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            {children as React.ReactElement}
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}

export default function StatsCharts({ byStatus, monthlySales, salesTitle = "Monthly sales (৳)", salesName = "Sales" }: Props) {
  return (
    <div className="mt-8 grid gap-6 xl:grid-cols-2">
      <ChartBox title="Orders by status" empty={byStatus.length === 0}>
        <BarChart data={byStatus}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="status" tick={{ fontSize: 11 }} />
          <YAxis allowDecimals={false} />
          <Tooltip />
          <Bar dataKey="count" name="Orders" fill="#14532d" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ChartBox>

      <ChartBox title={salesTitle} empty={monthlySales.length === 0}>
        <BarChart data={monthlySales}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 11 }} />
          <YAxis />
          <Tooltip />
          <Bar dataKey="total" name={salesName} fill="#c2410c" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ChartBox>
    </div>
  );
}