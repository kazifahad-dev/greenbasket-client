"use client";

import ProductCard, { ProductSkeleton } from "@/components/ProductCard";
import { useFetch } from "@/lib/useFetch";
import type { Product } from "@/lib/types";

export default function ProductGrid({ url, emptyText }: { url: string; emptyText: string }) {
  const { data, loading, error } = useFetch<{ data: Product[] }>(url);

  if (loading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <ProductSkeleton key={i} />
        ))}
      </div>
    );
  }
  if (error) return <p className="rounded-xl bg-red-50 p-6 text-center text-red-700">{error}</p>;
  if (!data?.data.length) return <p className="rounded-xl bg-white p-10 text-center">{emptyText}</p>;

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {data.data.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}