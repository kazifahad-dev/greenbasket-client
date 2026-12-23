"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import AuthShell from "@/components/AuthShell";
import PasswordInput from "@/components/PasswordInput";
import { authClient } from "@/lib/auth-client";

const input =
  "mt-1 w-full rounded-xl border border-primary/20 bg-white px-4 py-3 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15";

export default function ResetForm() {
  const router = useRouter();
  const token = useSearchParams().get("token");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const rules = [
    { ok: password.length >= 6, label: "At least 6 characters" },
    { ok: /[A-Z]/.test(password), label: "One uppercase letter" },
    { ok: /[a-z]/.test(password), label: "One lowercase letter" },
  ];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return;
    if (!rules.every((r) => r.ok)) {
      toast.error("পাসওয়ার্ডের নিয়মগুলো পূরণ করুন");
      return;
    }

    setLoading(true);
    const { error } = await authClient.resetPassword({ newPassword: password, token });
    setLoading(false);

    if (error) {
      toast.error(error.message || "পাসওয়ার্ড বদলানো যায়নি");
      return;
    }
    toast.success("পাসওয়ার্ড বদলানো হয়েছে, এবার লগইন করুন");
    router.push("/login");
  }

  return (
    <AuthShell title="Set a new password" subtitle="Choose a strong password for your account.">
      {!token ? (
        <div className="rounded-2xl bg-red-50 p-6 text-center text-red-700">
          লিংকটি সঠিক নয় বা মেয়াদ শেষ।{" "}
          <Link href="/forgot-password" className="font-semibold underline">আবার চেষ্টা করুন</Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="password" className="text-sm font-medium">New password</label>
            <PasswordInput id="password" placeholder="New password" value={password} onChange={setPassword} className={input} />
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
              {rules.map((r) => (
                <li key={r.label} className={r.ok ? "text-green-700" : "text-ink/50"}>
                  {r.ok ? "✓" : "○"} {r.label}
                </li>
              ))}
            </ul>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-accent px-6 py-3 font-semibold text-white shadow-md transition hover:brightness-110 disabled:opacity-60"
          >
            {loading ? "Saving..." : "Reset password"}
          </button>
        </form>
      )}
    </AuthShell>
  );
}