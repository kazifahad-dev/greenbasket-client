"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import AuthShell from "@/components/AuthShell";
import GoogleButton from "@/components/GoogleButton";
import PasswordInput from "@/components/PasswordInput";
import { authClient } from "@/lib/auth-client";
import { dashboardPath } from "@/lib/roles";

const input =
  "mt-1 w-full rounded-xl border border-primary/20 bg-white px-4 py-3 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15";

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
    <AuthShell title="Welcome back" subtitle="Login to continue shopping.">
      <GoogleButton redirect={safeRedirect ?? "/dashboard"} />

      <div className="my-5 flex items-center gap-3 text-xs uppercase tracking-wide text-ink/50">
        <span className="h-px flex-1 bg-primary/15" />
        or login with email
        <span className="h-px flex-1 bg-primary/15" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="text-sm font-medium">Email</label>
          <input id="email" type="email" required placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className={input} />
        </div>
        <div>
          <label htmlFor="password" className="text-sm font-medium">Password</label>
          <PasswordInput id="password" placeholder="Your password" value={password} onChange={setPassword} className={input} />
          <div className="mt-2 text-right">
            <Link href="/forgot-password" className="text-sm font-semibold text-accent hover:underline">
              Forgot password?
            </Link>
          </div>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-accent px-6 py-3 font-semibold text-white shadow-md transition hover:brightness-110 disabled:opacity-60"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm">
        New here?{" "}
        <Link
          href={safeRedirect ? `/register?redirect=${encodeURIComponent(safeRedirect)}` : "/register"}
          className="font-semibold text-accent hover:underline"
        >
          Create an account
        </Link>
      </p>
    </AuthShell>
  );
}