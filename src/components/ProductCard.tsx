"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useAddToCart } from "@/lib/useAddToCart";
import { discountPercent, finalPrice, type Product } from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
  const handleAdd = useAddToCart();

  const available = product.stock > 0;
  const percent = discountPercent(product);

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-sm"
    >
      <div className="relative aspect-4/3 bg-primary/5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.image} alt={product.name} className="h-full w-full object-cover" loading="lazy" />
        {percent > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-bold text-white">
            {percent}% OFF
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary/70">
          {product.category?.name} · {product.store?.name}
        </p>
        <h3 className="mt-1 line-clamp-1 text-lg font-bold">{product.name}</h3>
        <p className="text-sm text-ink/60">per {product.unit}</p>

        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-xl font-bold text-primary">৳{finalPrice(product)}</span>
          {percent > 0 && <span className="text-sm text-ink/50 line-through">৳{product.price}</span>}
        </div>
        <p className={`mt-1 text-sm font-medium ${available ? "text-green-700" : "text-red-600"}`}>
          {available ? `In stock (${product.stock})` : "Out of stock"}
        </p>

        <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
          <Link
            href={`/shop/${product._id}`}
            className="rounded-full border border-primary px-3 py-2 text-center text-sm font-semibold text-primary hover:bg-primary/5"
          >
            View Details
          </Link>
          <button
            type="button"
            onClick={() => handleAdd(product)}
            disabled={!available}
            className="rounded-full bg-accent px-3 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function ProductSkeleton() {
  return (
    <div className="h-88 animate-pulse overflow-hidden rounded-2xl border border-primary/10 bg-white">
      <div className="aspect-4/3 bg-primary/10" />
      <div className="space-y-3 p-4">
        <div className="h-3 w-1/2 rounded bg-primary/10" />
        <div className="h-5 w-3/4 rounded bg-primary/10" />
        <div className="h-5 w-1/3 rounded bg-primary/10" />
      </div>
    </div>
  );
}