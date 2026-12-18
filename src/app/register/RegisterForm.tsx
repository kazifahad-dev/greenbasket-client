"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import GoogleButton from "@/components/GoogleButton";
import { authClient } from "@/lib/auth-client";

function validatePassword(password: string) {
  if (password.length < 6) return "Password কমপক্ষে ৬ অক্ষরের হতে হবে";
  if (!/[A-Z]/.test(password)) return "অন্তত একটি বড় হাতের অক্ষর (A-Z) লাগবে";
  if (!/[a-z]/.test(password)) return "অন্তত একটি ছোট হাতের অক্ষর (a-z) লাগবে";
  return "";
}

export default function RegisterForm() {
  const router = useRouter();
  const params = useSearchParams();
  const redirect = params.get("redirect");
  const safeRedirect = redirect && redirect.startsWith("/") && !redirect.startsWith("//") ? redirect : null;

  const [form, setForm] = useState({ name: "", email: "", image: "", password: "", role: "customer" });
  const [passwordError, setPasswordError] = useState("");
  const [loading, setLoading] = useState(false);

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field === "password") setPasswordError(validatePassword(value));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const problem = validatePassword(form.password);
    if (problem) {
      setPasswordError(problem);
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

  const input = "mt-1 w-full rounded-lg border border-primary/20 px-4 py-3 outline-none focus:border-primary";

  return (
    <div className="mx-auto w-full max-w-md rounded-2xl bg-white p-8 shadow-sm">
      <h1 className="text-3xl font-bold text-primary">Create account</h1>
      <p className="mt-2 text-sm">Join GreenBasket as a customer or a store manager.</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label htmlFor="name" className="text-sm font-medium">Name</label>
          <input id="name" required value={form.name} onChange={(e) => update("name", e.target.value)} className={input} />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium">Email</label>
          <input id="email" type="email" required value={form.email} onChange={(e) => update("email", e.target.value)} className={input} />
        </div>
        <div>
          <label htmlFor="image" className="text-sm font-medium">Photo URL</label>
          <input id="image" type="url" value={form.image} onChange={(e) => update("image", e.target.value)} className={input} />
        </div>
        <div>
          <label htmlFor="password" className="text-sm font-medium">Password</label>
          <input id="password" type="password" required value={form.password} onChange={(e) => update("password", e.target.value)} className={input} />
          {passwordError && <p className="mt-1 text-sm text-red-600">{passwordError}</p>}
        </div>
        <div>
          <label htmlFor="role" className="text-sm font-medium">I want to join as</label>
          <select id="role" value={form.role} onChange={(e) => update("role", e.target.value)} className={input}>
            <option value="customer">Normal User</option>
            <option value="manager">Store Manager</option>
          </select>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-accent px-6 py-3 font-semibold text-white disabled:opacity-60"
        >
          {loading ? "Creating..." : "Register"}
        </button>
      </form>

      <div className="my-5 text-center text-sm text-ink/60">or</div>
      <GoogleButton redirect={safeRedirect ?? "/dashboard"} />

      <p className="mt-6 text-center text-sm">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-accent hover:underline">Login</Link>
      </p>
    </div>
  );
}