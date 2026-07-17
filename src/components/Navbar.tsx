"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/cart", label: "Cart" },
];

// Simple sticky navbar — logo left, links center, icons right, hamburger on mobile
export default function Navbar() {
  const { totalItems } = useCart();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-base-100 border-b border-base-300">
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
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-semibold relative pb-1 transition-colors hover:text-primary ${isActive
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

        {/* Icon group — theme toggle + cart */}
        <div className="flex items-center gap-3">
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
        </div>
      </div>

      {/* Overlay */}
      <div
        onClick={() => setIsMobileMenuOpen(false)}
        className={`fixed inset-0 z-40 bg-black/20 transition-opacity duration-300 md:hidden ${isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
          }`}
      />

      {/* Mobile Menu */}
      <nav
        className={`absolute left-0 right-0 top-full z-50 overflow-hidden border-t border-base-300 bg-base-100 transition-all duration-300 ease-in-out md:hidden ${isMobileMenuOpen
            ? "max-h-64 opacity-100"
            : "max-h-0 opacity-0"
          }`}
      >
        <div className="px-6 py-4 flex flex-col gap-4 font-sans text-sm">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`transition-colors ${isActive
                    ? "text-primary font-medium"
                    : "text-base-content"
                  }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
