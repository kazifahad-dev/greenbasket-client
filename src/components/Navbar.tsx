"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { dashboardPath } from "@/lib/roles";
import { useCart } from "@/context/CartContext";


export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { count } = useCart();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    if (!profileOpen) return;

    function handleOutside(e: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setProfileOpen(false);
    }

    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [profileOpen]);

  const links = [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Shop" },
    ...(user
      ? [{ href: dashboardPath(user.role), label: "Dashboard" }]
      : isPending
        ? []
        : [
          { href: "/login", label: "Login" },
          { href: "/register", label: "Register" },
        ]),
  ];

  async function handleLogout() {
    await authClient.signOut();
    setProfileOpen(false);
    setMenuOpen(false);
    toast.success("লগআউট হয়েছে");
    router.push("/");
    router.refresh();
  }

  const items = links.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      onClick={() => setMenuOpen(false)}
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
          <Link
            href="/dashboard/customer/cart"
            aria-label={`Cart, ${count} items`}
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="18" cy="20" r="1.5" />
              <path d="M2 3h3l2.6 12.4a1 1 0 0 0 1 .8h9.7a1 1 0 0 0 1-.8L21 7H6" />
            </svg>
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-xs font-bold">
              {count}
            </span>
          </Link>

          {user && (
            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => setProfileOpen(!profileOpen)}
                aria-label="Profile menu"
                aria-expanded={profileOpen}
                className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-primary font-bold text-white"
              >
                {user.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={user.image} alt={user.name} className="h-full w-full object-cover" />
                ) : (
                  user.name.charAt(0).toUpperCase()
                )}
              </button>
              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl border border-primary/10 bg-white p-3 shadow-lg">
                  <p className="truncate font-semibold">{user.name}</p>
                  <p className="truncate text-sm text-ink/60">{user.email}</p>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="mt-3 w-full rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}

          <button
            type="button"
            className="text-2xl md:hidden"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {menuOpen && <div className="flex flex-col gap-4 px-4 pb-4 md:hidden">{items}</div>}
    </header>
  );
}