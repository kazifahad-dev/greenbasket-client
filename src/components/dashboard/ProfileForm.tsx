"use client";

import Skeleton from "@/components/dashboard/Skeleton";
import { useState } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function ProfileForm() {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const [name, setName] = useState<string | null>(null);
  const [image, setImage] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  if (isPending || !user) return <Skeleton />;

  const nameValue = name ?? user.name;
  const imageValue = image ?? user.image ?? "";
  const input = "mt-1 w-full rounded-lg border border-primary/20 px-4 py-3 outline-none focus:border-primary";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const { error } = await authClient.updateUser({ name: nameValue.trim(), image: imageValue.trim() || undefined });
    setSaving(false);

    if (error) {
      toast.error(error.message || "আপডেট করা যায়নি");
      return;
    }
    toast.success("Profile আপডেট হয়েছে");
    setName(null);
    setImage(null);
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-primary">Profile</h1>

      <div className="mt-6 grid max-w-3xl gap-6 md:grid-cols-3">
        <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
          <div className="mx-auto flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-primary text-4xl font-bold text-white">
            {imageValue ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={imageValue} alt={nameValue} className="h-full w-full object-cover" />
            ) : (
              nameValue.charAt(0).toUpperCase()
            )}
          </div>
          <p className="mt-4 truncate font-bold">{nameValue}</p>
          <p className="text-sm capitalize text-ink/60">{user.role}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl bg-white p-6 shadow-sm md:col-span-2">
          <div>
            <label htmlFor="name" className="text-sm font-medium">Name</label>
            <input id="name" required value={nameValue} onChange={(e) => setName(e.target.value)} className={input} />
          </div>
          <div>
            <label htmlFor="email" className="text-sm font-medium">Email</label>
            <input id="email" value={user.email} disabled className={`${input} bg-gray-100 text-ink/60`} />
          </div>
          <div>
            <label htmlFor="image" className="text-sm font-medium">Photo URL</label>
            <input id="image" type="url" value={imageValue} onChange={(e) => setImage(e.target.value)} className={input} />
          </div>
          <button
            type="submit"
            disabled={saving}
            className="rounded-full bg-accent px-8 py-3 font-semibold text-white disabled:opacity-60"
          >
            {saving ? "Saving..." : "Update Profile"}
          </button>
        </form>
      </div>
    </div>
  );
}