"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import ProductForm from "@/components/dashboard/ProductForm";
import { api } from "@/lib/api";
import { finalPrice, type Product } from "@/lib/types";
import { uploadImage } from "@/lib/upload";
import { useFetch } from "@/lib/useFetch";

type Store = { _id: string; name: string; address?: string; image?: string };

const input = "mt-1 w-full rounded-lg border border-primary/20 px-4 py-3 outline-none focus:border-primary";

function StoreForm({ store, onSaved }: { store: Store | null; onSaved: () => void }) {
  const [name, setName] = useState(store?.name ?? "");
  const [address, setAddress] = useState(store?.address ?? "");
  const [image, setImage] = useState(store?.image ?? "");
  const [busy, setBusy] = useState(false);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      setImage(await uploadImage(file));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "ছবি আপলোড করা যায়নি");
    }
    setBusy(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await api("/api/stores" + (store ? "/mine" : ""), {
        method: store ? "PATCH" : "POST",
        body: { name: name.trim(), address: address.trim(), image },
      });
      toast.success(store ? "Store আপডেট হয়েছে" : "Store তৈরি হয়েছে");
      onSaved();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "সংরক্ষণ করা যায়নি");
    }
    setBusy(false);
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor="sname" className="text-sm font-medium">Store Name</label>
        <input id="sname" required value={name} onChange={(e) => setName(e.target.value)} className={input} />
      </div>
      <div>
        <label htmlFor="saddress" className="text-sm font-medium">Address</label>
        <input id="saddress" value={address} onChange={(e) => setAddress(e.target.value)} className={input} />
      </div>
      <div>
        <label htmlFor="simage" className="text-sm font-medium">Store Image</label>
        <input id="simage" type="file" accept="image/*" onChange={handleFile} className={`${input} bg-white`} />
      </div>
      {image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt="Store" className="h-24 w-24 rounded-xl object-cover" />
      )}
      <div className="sm:col-span-2">
        <button type="submit" disabled={busy} className="rounded-full bg-accent px-8 py-3 font-semibold text-white disabled:opacity-60">
          {busy ? "Saving..." : store ? "Update Store" : "Create Store"}
        </button>
      </div>
    </form>
  );
}

export default function MyStorePage() {
  const [version, setVersion] = useState(0);
  const [editing, setEditing] = useState<Product | null>(null);

  const storeRes = useFetch<{ data: Store | null }>(`/api/stores/mine?v=${version}`);
  const productsRes = useFetch<{ data: Product[] }>(`/api/products/mine?v=${version}`);
  const store = storeRes.data?.data;
  const products = productsRes.data?.data ?? [];

  const refresh = () => setVersion((v) => v + 1);

  async function handleDelete(product: Product) {
    if (!window.confirm(`"${product.name}" মুছে ফেলবেন?`)) return;
    try {
      await api(`/api/products/${product._id}`, { method: "DELETE" });
      toast.success("পণ্য মোছা হয়েছে");
      refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "মোছা যায়নি");
    }
  }

  if (storeRes.loading) return <p className="text-ink/60">Loading...</p>;

  return (
    <div>
      <h1 className="text-3xl font-bold text-primary">My Store</h1>

      <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-bold text-primary">{store ? "Store Details" : "Create your store"}</h2>
        <StoreForm key={store?._id ?? "new"} store={store ?? null} onSaved={refresh} />
      </div>

      {store && (
        <>
          <h2 className="mt-10 text-xl font-bold text-primary">Products</h2>
          <div className="mt-4 overflow-x-auto rounded-2xl bg-white shadow-sm">
            {productsRes.loading ? (
              <p className="p-6 text-ink/60">Loading...</p>
            ) : products.length === 0 ? (
              <p className="p-10 text-center">এখনো কোনো পণ্য নেই। Add Products থেকে যোগ করুন।</p>
            ) : (
              <table className="w-full min-w-[48rem] text-left text-sm">
                <thead className="border-b border-primary/10 text-ink/60">
                  <tr>
                    <th className="p-4">Product</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Stock</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p._id} className="border-b border-primary/5 last:border-0">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={p.image} alt={p.name} className="h-12 w-12 rounded-lg object-cover" />
                          <div>
                            <p className="font-semibold">{p.name}</p>
                            <p className="text-xs text-ink/60">per {p.unit}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">{p.category?.name}</td>
                      <td className="p-4">
                        ৳{finalPrice(p)}
                        {p.discountPrice != null && <span className="ml-2 text-xs text-ink/50 line-through">৳{p.price}</span>}
                      </td>
                      <td className={`p-4 font-semibold ${p.stock === 0 ? "text-red-600" : p.stock <= 5 ? "text-amber-600" : ""}`}>
                        {p.stock}
                      </td>
                      <td className="space-x-2 p-4">
                        <button type="button" onClick={() => setEditing(p)} className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
                          Edit
                        </button>
                        <button type="button" onClick={() => handleDelete(p)} className="rounded-full border border-red-600 px-3 py-1 text-xs font-semibold text-red-600">
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}

      {editing && store && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-8 w-full max-w-3xl rounded-2xl bg-white p-6">
            <h2 className="mb-4 text-xl font-bold text-primary">Edit Product</h2>
            <ProductForm
              storeName={store.name}
              product={editing}
              onCancel={() => setEditing(null)}
              onSaved={() => {
                setEditing(null);
                refresh();
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}