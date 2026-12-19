"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import type { Category, Product } from "@/lib/types";
import { uploadImage } from "@/lib/upload";
import { useFetch } from "@/lib/useFetch";

type Props = {
  storeName: string;
  product?: Product;
  onSaved: () => void;
  onCancel?: () => void;
};

const input = "mt-1 w-full rounded-lg border border-primary/20 px-4 py-3 outline-none focus:border-primary";

export default function ProductForm({ storeName, product, onSaved, onCancel }: Props) {
  const categories = useFetch<{ data: Category[] }>("/api/categories").data?.data ?? [];

  const [form, setForm] = useState({
    name: product?.name ?? "",
    description: product?.description ?? "",
    category: product?.category?._id ?? "",
    unit: product?.unit ?? "",
    price: product ? String(product.price) : "",
    discountPrice: product?.discountPrice != null ? String(product.discountPrice) : "",
    stock: product ? String(product.stock) : "",
  });
  const [image, setImage] = useState(product?.image ?? "");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      setImage(await uploadImage(file));
      toast.success("ছবি আপলোড হয়েছে");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "ছবি আপলোড করা যায়নি");
    }
    setUploading(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const price = Number(form.price);
    const stock = Number(form.stock);
    const discountPrice = form.discountPrice === "" ? null : Number(form.discountPrice);

    if (!image) return toast.error("পণ্যের ছবি দিন");
    if (!form.category) return toast.error("Category বেছে নিন");
    if (!(price > 0)) return toast.error("সঠিক দাম দিন");
    if (!Number.isInteger(stock) || stock < 0) return toast.error("Stock পূর্ণসংখ্যা হতে হবে");
    if (discountPrice !== null && !(discountPrice >= 0 && discountPrice < price)) {
      return toast.error("ছাড়ের দাম মূল দামের চেয়ে কম হতে হবে");
    }

    setSaving(true);
    try {
      await api(product ? `/api/products/${product._id}` : "/api/products", {
        method: product ? "PATCH" : "POST",
        body: {
          name: form.name.trim(),
          description: form.description.trim(),
          category: form.category,
          unit: form.unit.trim(),
          price,
          discountPrice,
          stock,
          image,
        },
      });
      toast.success(product ? "পণ্য আপডেট হয়েছে" : "পণ্য যোগ হয়েছে");
      onSaved();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "সংরক্ষণ করা যায়নি");
    }
    setSaving(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium">Store Name</label>
          <input value={storeName} disabled className={`${input} bg-gray-100 text-ink/60`} />
        </div>
        <div>
          <label htmlFor="pname" className="text-sm font-medium">Product Name</label>
          <input id="pname" required value={form.name} onChange={(e) => update("name", e.target.value)} className={input} />
        </div>
        <div>
          <label htmlFor="category" className="text-sm font-medium">Category</label>
          <select id="category" required value={form.category} onChange={(e) => update("category", e.target.value)} className={input}>
            <option value="">Select category</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="unit" className="text-sm font-medium">Unit</label>
          <input id="unit" required placeholder="kg, litre, piece..." value={form.unit} onChange={(e) => update("unit", e.target.value)} className={input} />
        </div>
        <div>
          <label htmlFor="price" className="text-sm font-medium">Price (৳)</label>
          <input id="price" type="number" min="1" required value={form.price} onChange={(e) => update("price", e.target.value)} className={input} />
        </div>
        <div>
          <label htmlFor="discount" className="text-sm font-medium">Discounted Price (৳, optional)</label>
          <input id="discount" type="number" min="0" value={form.discountPrice} onChange={(e) => update("discountPrice", e.target.value)} className={input} />
        </div>
        <div>
          <label htmlFor="stock" className="text-sm font-medium">Stock Quantity</label>
          <input id="stock" type="number" min="0" required value={form.stock} onChange={(e) => update("stock", e.target.value)} className={input} />
        </div>
        <div>
          <label htmlFor="file" className="text-sm font-medium">Product Image</label>
          <input id="file" type="file" accept="image/*" onChange={handleFile} className={`${input} bg-white`} />
        </div>
      </div>

      {(uploading || image) && (
        <div className="flex items-center gap-4">
          {uploading ? (
            <p className="text-sm text-ink/60">Uploading...</p>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={image} alt="Preview" className="h-24 w-24 rounded-xl object-cover" />
          )}
        </div>
      )}

      <div>
        <label htmlFor="desc" className="text-sm font-medium">Description</label>
        <textarea id="desc" required rows={3} value={form.description} onChange={(e) => update("description", e.target.value)} className={input} />
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={saving || uploading}
          className="rounded-full bg-accent px-8 py-3 font-semibold text-white disabled:opacity-60"
        >
          {saving ? "Saving..." : product ? "Update Product" : "Add Product"}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="rounded-full border border-primary px-8 py-3 font-semibold text-primary">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}