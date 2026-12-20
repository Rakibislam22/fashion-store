"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import ThemeToggle from "./ThemeToggle";
import { signOut } from "@/lib/auth-client";
import { isAdmin, normalizeRole } from "@/lib/roles";

interface DashboardUser {
  id: string;
  name: string;
  email: string;
  role?: string | null;
}

const SIDEBAR_LINKS = [
  { href: "/dashboard", label: "Overview", exact: true, adminOnly: false },
  { href: "/dashboard/orders", label: "Orders", exact: false, adminOnly: false },
  { href: "/dashboard/products", label: "Products", exact: false, adminOnly: true },
  { href: "/dashboard/users", label: "Users", exact: false, adminOnly: true },
  { href: "/dashboard/profile", label: "Profile & Security", exact: false, adminOnly: false },
];

export default function DashboardShell({
  user,
  children,
}: {
  user: DashboardUser;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const userIsAdmin = isAdmin(user.role);
  const roleLabel = normalizeRole(user.role);
  const visibleLinks = SIDEBAR_LINKS.filter(
    (link) => !link.adminOnly || userIsAdmin
  );

  const handleSignOut = async () => {
    await signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-base-100 flex flex-col md:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:sticky md:top-0 md:h-screen md:shrink-0 bg-base-200 border-r border-base-300 justify-between">
        <div className="overflow-y-auto">
          <div className="px-6 py-5 border-b border-base-300">
            <Link href="/" className="font-display text-2xl font-semibold tracking-tight">
              Fashion <span className="text-primary">Store</span>
            </Link>
            <p className="font-sans text-xs text-base-content/60 mt-1 uppercase tracking-widest">
              Dashboard
            </p>
          </div>

          <nav className="p-4 space-y-1 font-sans text-sm">
            {visibleLinks.map((link) => {
              const isActive = link.exact
                ? pathname === link.href
                : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block px-4 py-2.5 transition-colors ${
                    isActive
                      ? "bg-primary text-primary-content font-medium"
                      : "text-base-content hover:bg-base-300/60"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-base-300 space-y-3">
          <div className="px-2">
            <div className="flex items-center justify-between gap-2">
              <p className="font-sans text-sm font-medium truncate">{user.name}</p>
              <span className="badge badge-xs badge-primary rounded-none capitalize">
                {roleLabel}
              </span>
            </div>
            <p className="font-sans text-xs text-base-content/60 truncate mt-0.5">
              {user.email}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/products"
              className="btn btn-outline btn-xs rounded-none flex-1"
            >
              Storefront
            </Link>
            <button
              onClick={handleSignOut}
              className="btn btn-ghost btn-xs rounded-none text-error"
            >
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Sticky Topbar + Mobile Drawer */}
        <div className="sticky top-0 z-30">
          <header className="bg-base-100 border-b border-base-300 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              className="btn btn-ghost btn-sm btn-square md:hidden"
              aria-label="Toggle dashboard menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
            <span className="font-display text-lg md:hidden">Dashboard</span>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <Link
              href="/cart"
              className="btn btn-ghost btn-sm rounded-none font-sans text-xs"
            >
              Cart
            </Link>
            <ThemeToggle />
          </div>
        </header>

        {/* Mobile Drawer Nav */}
        {mobileOpen && (
          <nav className="md:hidden bg-base-200 border-b border-base-300 px-6 py-4 space-y-2 font-sans text-sm">
            {visibleLinks.map((link) => {
              const isActive = link.exact
                ? pathname === link.href
                : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-3 py-2 ${
                    isActive
                      ? "bg-primary text-primary-content font-medium"
                      : "text-base-content"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-2 border-t border-base-300 flex items-center justify-between">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="text-xs underline"
              >
                Back to Store
              </Link>
              <button
                onClick={handleSignOut}
                className="text-xs text-error font-medium"
              >
                Sign Out
              </button>
            </div>
          </nav>
        )}
        </div>

        <main className="flex-1 p-6 md:p-10 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
