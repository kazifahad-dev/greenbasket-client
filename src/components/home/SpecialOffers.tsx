"use client";

import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/home/SectionHeading";
import { ProductSkeleton } from "@/components/ProductCard";
import { useFetch } from "@/lib/useFetch";
import { discountPercent, finalPrice, type Product } from "@/lib/types";

export default function SpecialOffers() {
  const { data, loading, error } = useFetch<{ data: Product[] }>("/api/products?offer=true&limit=4");

  return (
    <section className="bg-primary/5 py-16">
      <Reveal className="mx-auto max-w-6xl px-4">
        <SectionHeading title="Special Offers" subtitle="Grab these discounts while they last" />

        {loading && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        )}
        {error && <p className="rounded-xl bg-red-50 p-6 text-center text-red-700">{error}</p>}
        {!loading && !error && !data?.data.length && (
          <p className="rounded-xl bg-white p-10 text-center">এখন কোনো অফার চলছে না।</p>
        )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {data?.data.map((p) => (
            <div key={p._id} className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="relative aspect-4/3 bg-primary/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt={p.name} className="h-full w-full object-cover" loading="lazy" />
                <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-bold text-white">
                  Save {discountPercent(p)}%
                </span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="line-clamp-1 text-lg font-bold">{p.name}</h3>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-xl font-bold text-primary">৳{finalPrice(p)}</span>
                  <span className="text-sm text-ink/50 line-through">৳{p.price}</span>
                </div>
                <Link
                  href={`/shop/${p._id}`}
                  className="mt-auto rounded-full bg-accent px-4 py-2 text-center text-sm font-semibold text-white"
                >
                  Shop Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}