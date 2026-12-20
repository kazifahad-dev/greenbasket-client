import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <p className="text-8xl font-bold text-accent">404</p>
      <h1 className="mt-4 text-3xl font-bold text-primary">পেজটি খুঁজে পাওয়া যায়নি</h1>
      <p className="mt-3 text-ink/70">আপনি যে পেজটি খুঁজছেন সেটি সরানো হয়েছে অথবা লিংকটি ভুল।</p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className="rounded-full bg-accent px-6 py-3 font-semibold text-white">
          Back to Home
        </Link>
        <Link href="/shop" className="rounded-full border border-primary px-6 py-3 font-semibold text-primary">
          Go to Shop
        </Link>
      </div>
    </div>
  );
}