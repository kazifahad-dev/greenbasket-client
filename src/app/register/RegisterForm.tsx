"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import AuthShell from "@/components/AuthShell";
import GoogleButton from "@/components/GoogleButton";
import PasswordInput from "@/components/PasswordInput";
import { authClient } from "@/lib/auth-client";

function validatePassword(password: string) {
  if (password.length < 6) return "Password কমপক্ষে ৬ অক্ষরের হতে হবে";
  if (!/[A-Z]/.test(password)) return "অন্তত একটি বড় হাতের অক্ষর (A-Z) লাগবে";
  if (!/[a-z]/.test(password)) return "অন্তত একটি ছোট হাতের অক্ষর (a-z) লাগবে";
  return "";
}

const roles = [
  { value: "customer", icon: "🛒", title: "Normal User", text: "Shop groceries" },
  { value: "manager", icon: "🏪", title: "Store Manager", text: "Sell your products" },
];

const input =
  "mt-1 w-full rounded-xl border border-primary/20 bg-white px-4 py-3 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15";

export default function RegisterForm() {
  const router = useRouter();
  const params = useSearchParams();
  const redirect = params.get("redirect");
  const safeRedirect = redirect && redirect.startsWith("/") && !redirect.startsWith("//") ? redirect : null;

  const [form, setForm] = useState({ name: "", email: "", image: "", password: "", role: "customer" });
  const [loading, setLoading] = useState(false);

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  const rules = [
    { ok: form.password.length >= 6, label: "At least 6 characters" },
    { ok: /[A-Z]/.test(form.password), label: "One uppercase letter" },
    { ok: /[a-z]/.test(form.password), label: "One lowercase letter" },
  ];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const problem = validatePassword(form.password);
    if (problem) {
      toast.error(problem);
      return;
    }

    setLoading(true);
    const { error } = await authClient.signUp.email({
      name: form.name,
      email: form.email,
      password: form.password,
      image: form.image || undefined,
      role: form.role,
    });

    if (error) {
      setLoading(false);
      toast.error(error.message || "Register করা যায়নি");
      return;
    }

    await authClient.signOut();
    setLoading(false);
    toast.success("Register সফল হয়েছে, এবার লগইন করুন");
    router.push(safeRedirect ? `/login?redirect=${encodeURIComponent(safeRedirect)}` : "/login");
  }

  return (
    <AuthShell title="Create your account" subtitle="Join GreenBasket as a customer or a store manager.">
      <GoogleButton redirect={safeRedirect ?? "/dashboard"} />

      <div className="my-5 flex items-center gap-3 text-xs uppercase tracking-wide text-ink/50">
        <span className="h-px flex-1 bg-primary/15" />
        or sign up with email
        <span className="h-px flex-1 bg-primary/15" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <fieldset>
          <legend className="text-sm font-medium">I want to join as</legend>
          <div className="mt-2 grid grid-cols-2 gap-3">
            {roles.map((r) => (
              <button
                key={r.value}
                type="button"
                onClick={() => update("role", r.value)}
                aria-pressed={form.role === r.value}
                className={`rounded-xl border-2 p-3 text-left transition ${
                  form.role === r.value ? "border-primary bg-primary/5" : "border-primary/15 hover:border-primary/40"
                }`}
              >
                <span className="text-2xl">{r.icon}</span>
                <span className="mt-1 block text-sm font-semibold">{r.title}</span>
                <span className="text-xs text-ink/60">{r.text}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="text-sm font-medium">Full name</label>
            <input id="name" required placeholder="Your name" value={form.name} onChange={(e) => update("name", e.target.value)} className={input} />
          </div>
          <div>
            <label htmlFor="email" className="text-sm font-medium">Email</label>
            <input id="email" type="email" required placeholder="you@example.com" value={form.email} onChange={(e) => update("email", e.target.value)} className={input} />
          </div>
        </div>

        <div>
          <label htmlFor="image" className="text-sm font-medium">Photo URL <span className="text-ink/50">(optional)</span></label>
          <input id="image" type="url" placeholder="https://..." value={form.image} onChange={(e) => update("image", e.target.value)} className={input} />
        </div>

        <div>
          <label htmlFor="password" className="text-sm font-medium">Password</label>
          <PasswordInput
            id="password"
            placeholder="Create a password"
            value={form.password}
            onChange={(v) => update("password", v)}
            className={input}
          />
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
          {loading ? "Creating account..." : "Create account"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm">
        Already have an account?{" "}
        <Link
          href={safeRedirect ? `/login?redirect=${encodeURIComponent(safeRedirect)}` : "/login"}
          className="font-semibold text-accent hover:underline"
        >
          Login
        </Link>
      </p>
    </AuthShell>
  );
}