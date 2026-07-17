"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

// Simple sticky navbar — logo left, links center, icons right
export default function Navbar() {
  const { totalItems } = useCart();
  return (
    <header className="sticky top-0 z-50 bg-base-100 border-b border-base-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="font-display text-2xl font-semibold tracking-tight">
          Fashion Store
        </Link>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-8 font-sans text-sm">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <Link href="/products" className="hover:text-primary transition-colors">Shop</Link>
          <Link href="/cart" className="hover:text-primary transition-colors">Cart</Link>
        </nav>

        <ThemeToggle />
        {/* Cart icon with badge */}
        <Link href="/cart" className="btn btn-ghost btn-circle">
          <div className="indicator">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="badge badge-sm badge-primary indicator-item">{totalItems}</span>
          </div>
        </Link>
      </div>
    </header>
  );
}
