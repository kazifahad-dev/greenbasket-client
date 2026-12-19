export default function StatCard({ label, value, loading }: { label: string; value?: number | string; loading?: boolean }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <p className="text-sm text-ink/60">{label}</p>
      <p className="mt-2 text-3xl font-bold text-primary">{loading ? "…" : value ?? 0}</p>
    </div>
  );
}