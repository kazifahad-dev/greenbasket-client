"use client";

import Skeleton from "@/components/dashboard/Skeleton";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { authClient } from "@/lib/auth-client";
import { dashboardPath } from "@/lib/roles";

const menus: Record<string, { href: string; label: string }[]> = {
  customer: [
    { href: "/dashboard/customer", label: "Overview" },
    { href: "/dashboard/customer/cart", label: "My Cart" },
    { href: "/dashboard/customer/orders", label: "My Orders" },
    { href: "/dashboard/customer/profile", label: "Profile" },
  ],
  manager: [
    { href: "/dashboard/manager", label: "Overview" },
    { href: "/dashboard/manager/store", label: "My Store" },
    { href: "/dashboard/manager/add-product", label: "Add Products" },
    { href: "/dashboard/manager/orders", label: "Manage Orders" },
    { href: "/dashboard/manager/profile", label: "Profile" },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview" },
    { href: "/dashboard/admin/managers", label: "Manage Store Managers" },
    { href: "/dashboard/admin/categories", label: "Manage Categories" },
    { href: "/dashboard/admin/transactions", label: "Manage Transactions" },
    { href: "/dashboard/admin/profile", label: "Profile" },
  ],
};

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const role = user?.role ?? "customer";

  useEffect(() => {
    if (isPending) return;
    if (!user) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
      return;
    }
    // অন্য role-এর dashboard খুললে নিজের dashboard-এ পাঠানো হবে
    if (pathname.startsWith("/dashboard/") && !pathname.startsWith(`/dashboard/${role}`)) {
      router.replace(dashboardPath(role));
    }
  }, [isPending, user, role, pathname, router]);

  if (isPending || !user) {
    return <Skeleton rows={6} />;
  }

  const items = menus[role] ?? menus.customer;

  return (
    <div className="flex min-h-[70vh] w-full flex-col md:flex-row">
      <aside className="border-b border-primary/10 bg-white md:w-64 md:shrink-0 md:border-b-0 md:border-r">
        <div className="hidden p-5 md:block">
          <p className="truncate font-bold text-primary">{user.name}</p>
          <p className="text-sm capitalize text-ink/60">{role}</p>
        </div>
        <nav className="flex gap-1 overflow-x-auto p-3 [scrollbar-width:none] md:flex-col [&::-webkit-scrollbar]:hidden">
          {items.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold ${active ? "bg-primary text-white" : "text-ink hover:bg-primary/10"
                  }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <div className="min-w-0 flex-1 p-4 sm:p-8">{children}</div>
    </div>
  );
}