"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/login", label: "Login" },
  { href: "/register", label: "Register" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const items = links.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      onClick={() => setOpen(false)}
      className={`font-medium hover:text-accent ${pathname === link.href ? "text-accent" : ""}`}
    >
      {link.label}
    </Link>
  ));

  return (
    <header className="sticky top-0 z-50 border-b border-primary/10 bg-cream/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="font-heading text-2xl font-bold text-primary">
          🧺 GreenBasket
        </Link>

        <div className="hidden items-center gap-8 md:flex">{items}</div>

        <div className="flex items-center gap-3">
          <Link href="/cart" className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white">
            Cart (0)
          </Link>
          <button
            type="button"
            className="text-2xl md:hidden"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {open && <div className="flex flex-col gap-4 px-4 pb-4 md:hidden">{items}</div>}
    </header>
  );
}