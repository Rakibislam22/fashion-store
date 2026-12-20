"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useSession, signOut } from "@/lib/auth-client";
import { isAdmin, normalizeRole } from "@/lib/roles";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/cart", label: "Cart" },
];

// Simple sticky navbar — logo left, links center, icons right, hamburger on mobile
export default function Navbar() {
  const { totalItems } = useCart();
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { data: session, isPending } = useSession();

  const handleSignOut = async () => {
    await signOut();
    setIsMobileMenuOpen(false);
    router.push("/");
    router.refresh();
  };

  const links = session
    ? [...NAV_LINKS, { href: "/dashboard", label: "Dashboard" }]
    : NAV_LINKS;

  return (
    <header className="sticky top-0 z-50 bg-base-100 border-b border-base-300">
      <div className="bg-neutral text-neutral-content text-[11px] font-sans tracking-wider uppercase text-center py-1.5 px-4">
        Complimentary shipping on orders over ৳2,000 · New 2026 Collection Live
      </div>
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Left - Hamburger (mobile only) */}
        <button
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="btn btn-ghost btn-circle md:hidden"
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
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

        {/* Logo */}
        <Link
          href="/"
          className="font-display text-3xl font-semibold tracking-tight"
        >
          Fashion <span className="text-primary">Store</span>
        </Link>

        {/* Nav links — underline shown on the active route (desktop only) */}
        <nav className="hidden md:flex items-center gap-8 font-sans text-sm">
          {links.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-semibold relative pb-1 transition-colors hover:text-primary ${
                  isActive
                    ? "text-primary"
                    : "text-base-content font-medium"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute left-0 -bottom-1 h-px w-full bg-primary" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Icon group — theme toggle + cart + auth */}
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />

          <Link
            href="/cart"
            className="btn btn-ghost btn-circle"
            aria-label="View cart"
          >
            <div className="indicator">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>

              <span className="badge badge-sm badge-primary indicator-item">
                {totalItems}
              </span>
            </div>
          </Link>

          {isPending ? (
            <div className="w-20 h-8 bg-base-200 animate-pulse rounded-none hidden sm:block" />
          ) : session ? (
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-sm gap-2 font-sans rounded-none border border-base-300"
              >
                <span className="w-6 h-6 rounded-full bg-primary text-primary-content flex items-center justify-center text-xs font-semibold">
                  {session.user.name?.charAt(0).toUpperCase() || "U"}
                </span>
                <span className="hidden sm:inline max-w-[100px] truncate">
                  {session.user.name}
                </span>
              </div>
              <ul
                tabIndex={0}
                className="dropdown-content menu bg-base-100 border border-base-300 z-50 w-52 p-2 shadow-md mt-2 font-sans text-sm"
              >
                <li className="menu-title text-xs text-base-content/60 px-3 py-1 flex flex-row items-center justify-between gap-2">
                  <span className="truncate">{session.user.email}</span>
                  <span className="badge badge-xs badge-outline capitalize">
                    {normalizeRole((session.user as { role?: string | null }).role)}
                  </span>
                </li>
                <li>
                  <Link href="/dashboard">Dashboard</Link>
                </li>
                <li>
                  <Link href="/dashboard/orders">
                    {isAdmin((session.user as { role?: string | null }).role)
                      ? "All Orders"
                      : "My Orders"}
                  </Link>
                </li>
                {isAdmin((session.user as { role?: string | null }).role) && (
                  <>
                    <li>
                      <Link href="/dashboard/products">Manage Products</Link>
                    </li>
                    <li>
                      <Link href="/dashboard/users">Manage Users</Link>
                    </li>
                  </>
                )}
                <li>
                  <Link href="/dashboard/profile">Profile Settings</Link>
                </li>
                <li className="border-t border-base-300 mt-1 pt-1">
                  <button onClick={handleSignOut} className="text-error">
                    Sign Out
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <Link
              href="/login"
              className="btn btn-primary btn-sm rounded-none font-sans"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>

      {/* Overlay */}
      <div
        onClick={() => setIsMobileMenuOpen(false)}
        className={`fixed inset-0 z-40 bg-black/20 transition-opacity duration-300 md:hidden ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Mobile Menu */}
      <nav
        className={`absolute left-0 right-0 top-full z-50 overflow-hidden border-t border-base-300 bg-base-100 transition-all duration-300 ease-in-out md:hidden ${
          isMobileMenuOpen
            ? "max-h-80 opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 py-4 flex flex-col gap-4 font-sans text-sm">
          {links.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`transition-colors ${
                  isActive
                    ? "text-primary font-medium"
                    : "text-base-content"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          {session ? (
            <button
              onClick={handleSignOut}
              className="text-left text-error font-medium pt-2 border-t border-base-300"
            >
              Sign Out
            </button>
          ) : (
            <Link
              href="/login"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-primary font-medium pt-2 border-t border-base-300"
            >
              Sign In / Register
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
