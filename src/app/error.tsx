"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <p className="text-6xl">⚠️</p>
      <h1 className="mt-4 text-3xl font-bold text-primary">কিছু একটা সমস্যা হয়েছে</h1>
      <p className="mt-3 text-ink/70">অনুগ্রহ করে আবার চেষ্টা করুন। সমস্যা থাকলে কিছুক্ষণ পরে আসুন।</p>
      <div className="mt-8 flex gap-3">
        <button type="button" onClick={reset} className="rounded-full bg-accent px-6 py-3 font-semibold text-white">
          Try again
        </button>
        <Link href="/" className="rounded-full border border-primary px-6 py-3 font-semibold text-primary">
          Back to Home
        </Link>
      </div>
    </div>
  );
}