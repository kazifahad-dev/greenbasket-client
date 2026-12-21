"use client";

import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/home/SectionHeading";
import { useFetch } from "@/lib/useFetch";
import type { Category } from "@/lib/types";

export default function ShopByCategory() {
  const { data, loading } = useFetch<{ data: Category[] }>("/api/categories");

  return (
    <section className="bg-primary/5 py-16">
      <Reveal className="mx-auto max-w-6xl px-4">
        <SectionHeading title="Shop by Category" subtitle="Find what you need faster" />
        {loading ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-24 animate-pulse rounded-2xl bg-white" />
            ))}
          </div>
        ) : !data?.data.length ? (
          <p className="rounded-xl bg-white p-10 text-center">এখনো কোনো category নেই।</p>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {data.data.map((c) => (
              <Link
                key={c._id}
                href={`/shop?category=${c._id}`}
                className="flex h-24 items-center justify-center rounded-2xl bg-white px-4 text-center text-lg font-semibold text-primary shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                {c.name}
              </Link>
            ))}
          </div>
        )}
      </Reveal>
    </section>
  );
}