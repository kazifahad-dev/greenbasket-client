"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import ProductCard, { ProductSkeleton } from "@/components/ProductCard";
import { useFetch } from "@/lib/useFetch";
import type { Category, Product } from "@/lib/types";

type ProductsResponse = {
  data: Product[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
};

const field = "rounded-lg border border-primary/20 bg-white px-4 py-2.5 outline-none focus:border-primary";

export default function ShopClient() {
  const params = useSearchParams();

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(params.get("category") ?? "");
  const [sort, setSort] = useState("newest");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [inStock, setInStock] = useState(false);
  const [page, setPage] = useState(1);

  // টাইপ থামার ০.৪ সেকেন্ড পরে search চলবে
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const query = new URLSearchParams({ page: String(page), limit: "8", sort });
  if (search) query.set("search", search);
  if (category) query.set("category", category);
  if (minPrice) query.set("minPrice", minPrice);
  if (maxPrice) query.set("maxPrice", maxPrice);
  if (inStock) query.set("inStock", "true");

  const { data, loading, error } = useFetch<ProductsResponse>(`/api/products?${query}`);
  const categories = useFetch<{ data: Category[] }>("/api/categories").data?.data ?? [];

  function change<T>(setter: (value: T) => void) {
    return (value: T) => {
      setter(value);
      setPage(1);
    };
  }

  function clearFilters() {
    setSearchInput("");
    setSearch("");
    setCategory("");
    setSort("newest");
    setMinPrice("");
    setMaxPrice("");
    setInStock(false);
    setPage(1);
  }

  const pagination = data?.pagination;

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-4xl font-bold text-primary">Shop</h1>
      <p className="mt-2 text-ink/70">Search and filter groceries from all stores.</p>

      <div className="mt-8 grid gap-3 rounded-2xl bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-6">
        <input
          type="search"
          placeholder="Search products..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className={`${field} lg:col-span-2`}
        />
        <select value={category} onChange={(e) => change(setCategory)(e.target.value)} className={field}>
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c._id} value={c._id}>{c.name}</option>
          ))}
        </select>
        <select value={sort} onChange={(e) => change(setSort)(e.target.value)} className={field}>
          <option value="newest">Newest</option>
          <option value="price_low">Price: low to high</option>
          <option value="price_high">Price: high to low</option>
        </select>
        <input
          type="number"
          min="0"
          placeholder="Min ৳"
          value={minPrice}
          onChange={(e) => change(setMinPrice)(e.target.value)}
          className={field}
        />
        <input
          type="number"
          min="0"
          placeholder="Max ৳"
          value={maxPrice}
          onChange={(e) => change(setMaxPrice)(e.target.value)}
          className={field}
        />
        <label className="flex items-center gap-2 text-sm font-medium">
          <input type="checkbox" checked={inStock} onChange={(e) => change(setInStock)(e.target.checked)} />
          In stock only
        </label>
        <button type="button" onClick={clearFilters} className="text-sm font-semibold text-accent hover:underline sm:text-right lg:col-start-6">
          Clear filters
        </button>
      </div>

      <div className="mt-8">
        {loading && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        )}

        {error && <p className="rounded-xl bg-red-50 p-6 text-center text-red-700">{error}</p>}

        {!loading && !error && data?.data.length === 0 && (
          <div className="rounded-2xl bg-white p-12 text-center">
            <p className="text-xl font-semibold">কোনো পণ্য পাওয়া যায়নি</p>
            <p className="mt-2 text-ink/70">অন্য কিছু লিখে বা filter বদলে চেষ্টা করুন।</p>
            <button type="button" onClick={clearFilters} className="mt-4 rounded-full bg-accent px-6 py-2 font-semibold text-white">
              Clear filters
            </button>
          </div>
        )}

        {!loading && !error && !!data?.data.length && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.data.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>

      {pagination && pagination.totalPages > 1 && (
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
            className="rounded-full border border-primary px-4 py-2 text-sm font-semibold text-primary disabled:opacity-40"
          >
            Previous
          </button>
          {Array.from({ length: pagination.totalPages }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setPage(i + 1)}
              className={`h-10 w-10 rounded-full text-sm font-semibold ${
                page === i + 1 ? "bg-primary text-white" : "bg-white text-primary"
              }`}
            >
              {i + 1}
            </button>
          ))}
          <button
            type="button"
            disabled={page >= pagination.totalPages}
            onClick={() => setPage(page + 1)}
            className="rounded-full border border-primary px-4 py-2 text-sm font-semibold text-primary disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </section>
  );
}