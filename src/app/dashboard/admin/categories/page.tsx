"use client";

import Skeleton from "@/components/dashboard/Skeleton";
import { useState } from "react";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import type { Category } from "@/lib/types";
import { uploadImage } from "@/lib/upload";
import { useFetch } from "@/lib/useFetch";

const input = "mt-1 w-full rounded-lg border border-primary/20 px-4 py-3 outline-none focus:border-primary";

export default function ManageCategoriesPage() {
  const [version, setVersion] = useState(0);
  const { data, loading, error } = useFetch<{ data: Category[] }>(`/api/categories?v=${version}`);
  const categories = data?.data ?? [];

  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      setImage(await uploadImage(file));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Image upload failed");
    }
    setBusy(false);
  }

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await api("/api/categories", { method: "POST", body: { name: name.trim(), image } });
      toast.success("Category added");
      setName("");
      setImage("");
      setVersion((v) => v + 1);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Couldn't added");
    }
    setBusy(false);
  }

  async function handleDelete(c: Category) {
    if (!window.confirm(`"${c.name}" মুছে ফেলবেন?`)) return;
    try {
      await api(`/api/categories/${c._id}`, { method: "DELETE" });
      toast.success("Category মোছা হয়েছে");
      setVersion((v) => v + 1);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "মোছা যায়নি");
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-primary">Manage Categories</h1>

      <form onSubmit={handleAdd} className="mt-6 grid max-w-3xl gap-4 rounded-2xl bg-white p-6 shadow-sm sm:grid-cols-2">
        <div>
          <label htmlFor="cname" className="text-sm font-medium">Category Name</label>
          <input id="cname" required value={name} onChange={(e) => setName(e.target.value)} className={input} />
        </div>
        <div>
          <label htmlFor="cimage" className="text-sm font-medium">Image (optional)</label>
          <input id="cimage" type="file" accept="image/*" onChange={handleFile} className={`${input} bg-white`} />
        </div>
        {image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt="Preview" className="h-20 w-20 rounded-xl object-cover" />
        )}
        <div className="sm:col-span-2">
          <button type="submit" disabled={busy} className="rounded-full bg-accent px-8 py-3 font-semibold text-white disabled:opacity-60">
            {busy ? "Please wait..." : "Add Category"}
          </button>
        </div>
      </form>

      {error && <p className="mt-6 rounded-xl bg-red-50 p-4 text-red-700">{error}</p>}

      <div className="mt-8 overflow-x-auto rounded-2xl bg-white shadow-sm">
        {loading ? (
          <Skeleton />
        ) : categories.length === 0 ? (
          <p className="p-12 text-center">এখনো কোনো category নেই। উপরের ফর্ম থেকে যোগ করুন।</p>
        ) : (
          <table className="w-full min-w-lg text-left text-sm">
            <thead className="border-b border-primary/10 text-ink/60">
              <tr>
                <th className="p-4">Category</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((c) => (
                <tr key={c._id} className="border-b border-primary/5 last:border-0">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      {c.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={c.image} alt={c.name} className="h-10 w-10 rounded-lg object-cover" />
                      ) : (
                        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">🥬</span>
                      )}
                      <span className="font-semibold">{c.name}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <button type="button" onClick={() => handleDelete(c)} className="rounded-full border border-red-600 px-4 py-1 text-xs font-semibold text-red-600">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}