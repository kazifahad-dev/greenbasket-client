"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import GoogleButton from "@/components/GoogleButton";
import { authClient } from "@/lib/auth-client";
import { dashboardPath } from "@/lib/roles";

export default function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const redirect = params.get("redirect");
  const safeRedirect = redirect && redirect.startsWith("/") && !redirect.startsWith("//") ? redirect : null;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const { data, error } = await authClient.signIn.email({ email, password });
    setLoading(false);

    if (error) {
      toast.error(error.message || "লগইন করা যায়নি");
      return;
    }
    toast.success("লগইন সফল হয়েছে");
    router.push(safeRedirect ?? dashboardPath(data?.user?.role));
    router.refresh();
  }

  return (
    <div className="mx-auto w-full max-w-md rounded-2xl bg-white p-8 shadow-sm">
      <h1 className="text-3xl font-bold text-primary">Welcome back</h1>
      <p className="mt-2 text-sm">Login to continue shopping.</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label htmlFor="email" className="text-sm font-medium">Email</label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded-lg border border-primary/20 px-4 py-3 outline-none focus:border-primary"
          />
        </div>
        <div>
          <label htmlFor="password" className="text-sm font-medium">Password</label>
          <input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full rounded-lg border border-primary/20 px-4 py-3 outline-none focus:border-primary"
          />
          <Link href="/forgot-password" className="mt-2 inline-block text-sm text-accent hover:underline">
            Forgot Password?
          </Link>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-accent px-6 py-3 font-semibold text-white disabled:opacity-60"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <div className="my-5 text-center text-sm text-ink/60">or</div>
      <GoogleButton redirect={safeRedirect ?? "/dashboard"} />

      <p className="mt-6 text-center text-sm">
        New here?{" "}
        <Link
          href={safeRedirect ? `/register?redirect=${encodeURIComponent(safeRedirect)}` : "/register"}
          className="font-semibold text-accent hover:underline"
        >
          Register
        </Link>
      </p>
    </div>
  );
}