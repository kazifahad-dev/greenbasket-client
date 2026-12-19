"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { authClient } from "@/lib/auth-client";
import { discountPercent, finalPrice, type Product } from "@/lib/types";
import { useAddToCart } from "@/lib/useAddToCart";
import { useFetch } from "@/lib/useFetch";

export default function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const handleAdd = useAddToCart();
  const { data: session, isPending } = authClient.useSession();
  const loggedIn = !!session?.user;

  // session জানা না হওয়া পর্যন্ত redirect নয়, তাই reload দিলে login পেজে যাবে না
  useEffect(() => {
    if (!isPending && !loggedIn) {
      router.replace(`/login?redirect=${encodeURIComponent(`/shop/${id}`)}`);
    }
  }, [isPending, loggedIn, id, router]);

  const { data, loading, error } = useFetch<{ data: Product }>(`/api/products/${id}`);
  const product = data?.data;

  if (isPending || !loggedIn || loading) {
    return (
      <div className="mx-auto grid max-w-6xl animate-pulse gap-8 px-4 py-12 md:grid-cols-2">
        <div className="aspect-square rounded-2xl bg-primary/10" />
        <div className="space-y-4">
          <div className="h-8 w-2/3 rounded bg-primary/10" />
          <div className="h-5 w-1/3 rounded bg-primary/10" />
          <div className="h-24 rounded bg-primary/10" />
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <p className="text-xl font-semibold">{error || "পণ্য পাওয়া যায়নি"}</p>
        <Link href="/shop" className="mt-6 inline-block rounded-full bg-accent px-6 py-3 font-semibold text-white">
          Back to Shop
        </Link>
      </div>
    );
  }

  const available = product.stock > 0;
  const percent = discountPercent(product);

  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-2">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-primary/5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
        {percent > 0 && (
          <span className="absolute left-4 top-4 rounded-full bg-accent px-4 py-1 text-sm font-bold text-white">
            {percent}% OFF
          </span>
        )}
      </div>

      <div>
        <Link href="/shop" className="text-sm font-semibold text-accent hover:underline">← Back to Shop</Link>
        <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-primary/70">{product.category?.name}</p>
        <h1 className="mt-1 text-4xl font-bold text-primary">{product.name}</h1>
        <p className="mt-1 text-ink/60">per {product.unit}</p>

        <div className="mt-4 flex items-baseline gap-3">
          <span className="text-3xl font-bold text-primary">৳{finalPrice(product)}</span>
          {percent > 0 && <span className="text-lg text-ink/50 line-through">৳{product.price}</span>}
        </div>

        <p className={`mt-2 font-medium ${available ? "text-green-700" : "text-red-600"}`}>
          {available ? `In stock (${product.stock} available)` : "Out of stock"}
        </p>

        <p className="mt-6 leading-relaxed">{product.description}</p>

        <div className="mt-6 rounded-xl bg-white p-4 shadow-sm">
          <p className="text-sm text-ink/60">Sold by</p>
          <p className="font-semibold">{product.store?.name}</p>
          {product.store?.address && <p className="text-sm text-ink/70">{product.store.address}</p>}
        </div>

        <button
          type="button"
          onClick={() => handleAdd(product)}
          disabled={!available}
          className="mt-8 w-full rounded-full bg-accent px-8 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          Add to Cart
        </button>
      </div>
    </section>
  );
}