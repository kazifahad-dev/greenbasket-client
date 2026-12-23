export default function Skeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div className="space-y-3 p-6" role="status" aria-label="Loading">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-10 animate-pulse rounded-lg bg-primary/10" />
      ))}
    </div>
  );
}