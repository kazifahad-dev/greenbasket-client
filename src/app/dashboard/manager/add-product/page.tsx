"use client";

import Skeleton from "@/components/dashboard/Skeleton";
import Link from "next/link";
import { useState } from "react";
import ProductForm from "@/components/dashboard/ProductForm";
import { useFetch } from "@/lib/useFetch";

export default function AddProductPage() {
  const [formKey, setFormKey] = useState(0);
  const { data, loading } = useFetch<{ data: { name: string } | null }>("/api/stores/mine");
  const store = data?.data;

  return (
    <div>
      <h1 className="text-3xl font-bold text-primary">Add Products</h1>

      <div className="mt-6 max-w-3xl rounded-2xl bg-white p-6 shadow-sm">
        {loading ? (
          <Skeleton />
        ) : !store ? (
          <div className="py-8 text-center">
            <p className="text-lg font-semibold">পণ্য যোগ করতে আগে store তৈরি করুন</p>
            <Link href="/dashboard/manager/store" className="mt-4 inline-block rounded-full bg-accent px-6 py-3 font-semibold text-white">
              Create Store
            </Link>
          </div>
        ) : (
          <ProductForm key={formKey} storeName={store.name} onSaved={() => setFormKey((k) => k + 1)} />
        )}
      </div>
    </div>
  );
}