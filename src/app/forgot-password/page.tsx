"use client";

import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import AuthShell from "@/components/AuthShell";
import { authClient } from "@/lib/auth-client";

const input =
  "mt-1 w-full rounded-xl border border-primary/20 bg-white px-4 py-3 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const { error } = await authClient.requestPasswordReset({
      email,
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setLoading(false);

    if (error) {
      toast.error(error.message || "ইমেইল পাঠানো যায়নি");
      return;
    }
    setSent(true);
  }

  return (
    <section className="px-4 py-8 sm:py-12">
      <AuthShell title="Forgot password?" subtitle="Enter your email and we will send you a reset link.">
        {sent ? (
          <div className="rounded-2xl bg-primary/5 p-6 text-center">
            <p className="text-4xl">📧</p>
            <p className="mt-3 font-semibold text-primary">Check your inbox</p>
            <p className="mt-1 text-sm text-ink/70">
              অ্যাকাউন্ট থাকলে <b>{email}</b> ঠিকানায় একটি রিসেট লিংক পাঠানো হয়েছে। লিংকটি ১ ঘণ্টা কাজ করবে।
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="text-sm font-medium">Email</label>
              <input id="email" type="email" required placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className={input} />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-accent px-6 py-3 font-semibold text-white shadow-md transition hover:brightness-110 disabled:opacity-60"
            >
              {loading ? "Sending..." : "Send reset link"}
            </button>
          </form>
        )}
        <p className="mt-6 text-center text-sm">
          <Link href="/login" className="font-semibold text-accent hover:underline">← Back to login</Link>
        </p>
      </AuthShell>
    </section>
  );
}