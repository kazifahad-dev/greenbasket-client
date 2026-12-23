"use client";

import Skeleton from "@/components/dashboard/Skeleton";
import { useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import { useFetch } from "@/lib/useFetch";

type Manager = {
  id: string;
  name: string;
  email: string;
  image: string;
  isActive: boolean;
  storeName: string | null;
};

export default function ManageManagersPage() {
  const [version, setVersion] = useState(0);
  const { data, loading, error } = useFetch<{ data: Manager[] }>(`/api/admin/managers?v=${version}`);
  const managers = data?.data ?? [];

  async function toggle(m: Manager) {
    const next = !m.isActive;
    if (!window.confirm(`${m.name}-এর account ${next ? "চালু" : "বন্ধ"} করবেন?`)) return;
    try {
      await api(`/api/admin/managers/${m.id}/status`, { method: "PATCH", body: { isActive: next } });
      toast.success(next ? "Account চালু হয়েছে" : "Account বন্ধ হয়েছে");
      setVersion((v) => v + 1);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "আপডেট করা যায়নি");
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-primary">Manage Store Managers</h1>
      {error && <p className="mt-6 rounded-xl bg-red-50 p-4 text-red-700">{error}</p>}

      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-sm">
        {loading ? (
          <Skeleton />
        ) : managers.length === 0 ? (
          <p className="p-12 text-center">এখনো কোনো Store Manager নেই।</p>
        ) : (
          <table className="w-full min-w-176 text-left text-sm">
            <thead className="border-b border-primary/10 text-ink/60">
              <tr>
                <th className="p-4">Manager</th>
                <th className="p-4">Email</th>
                <th className="p-4">Store</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {managers.map((m) => (
                <tr key={m.id} className="border-b border-primary/5 last:border-0">
                  <td className="p-4 font-semibold">{m.name}</td>
                  <td className="p-4">{m.email}</td>
                  <td className="p-4">{m.storeName ?? <span className="text-ink/40">No store</span>}</td>
                  <td className="p-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${m.isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                      {m.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="p-4">
                    <button
                      type="button"
                      onClick={() => toggle(m)}
                      className={`rounded-full px-4 py-1 text-xs font-semibold ${m.isActive ? "border border-red-600 text-red-600" : "bg-primary text-white"}`}
                    >
                      {m.isActive ? "Deactivate" : "Activate"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}