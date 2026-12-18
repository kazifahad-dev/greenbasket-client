import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-primary text-cream">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
        <div>
          <h3 className="text-xl font-bold">🧺 GreenBasket</h3>
          <p className="mt-3 text-sm text-cream/80">
            Fresh groceries from local stores, delivered to your door.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold">Explore</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/shop">Shop</Link></li>
            <li><Link href="/register">Become a Store Manager</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold">Contact</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>Dhaka, Bangladesh</li>
            <li>support@greenbasket.com</li>
            <li><a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X">𝕏</a></li>
          </ul>
        </div>
      </div>
      <p className="border-t border-cream/20 py-4 text-center text-sm text-cream/70">
        © 2026 GreenBasket. All rights reserved.
      </p>
    </footer>
  );
}