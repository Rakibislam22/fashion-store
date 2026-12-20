import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaGithub,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-base-300 bg-base-200">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="font-display text-2xl font-semibold">
              Fashion <span className="text-primary">Store</span>
            </Link>
            <p className="font-sans text-sm text-base-content/70 leading-relaxed">
              Timeless fashion designed for everyday confidence. Curated
              essentials crafted with attention to fabric and fit.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-base-content">
              Shop
            </h4>
            <ul className="space-y-3 font-sans text-sm text-base-content/70">
              <li>
                <Link
                  href="/products"
                  className="transition-colors hover:text-primary"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=Panjabi"
                  className="transition-colors hover:text-primary"
                >
                  Panjabi Collection
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=Dresses"
                  className="transition-colors hover:text-primary"
                >
                  Dresses
                </Link>
              </li>
              <li>
                <Link
                  href="/cart"
                  className="transition-colors hover:text-primary"
                >
                  Shopping Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Account & Support */}
          <div>
            <h4 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-base-content">
              Account
            </h4>
            <ul className="space-y-3 font-sans text-sm text-base-content/70">
              <li>
                <Link
                  href="/dashboard"
                  className="transition-colors hover:text-primary"
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard/orders"
                  className="transition-colors hover:text-primary"
                >
                  Track Orders
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="transition-colors hover:text-primary"
                >
                  Sign In
                </Link>
              </li>
              <li>
                <Link
                  href="/register"
                  className="transition-colors hover:text-primary"
                >
                  Create Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-base-content">
              Connect
            </h4>
            <p className="font-sans text-sm text-base-content/70">
              hello@fashionstore.com
            </p>
            <p className="font-sans text-xs text-base-content/50 mt-1">
              Dhaka, Bangladesh · Sat–Thu 10AM–8PM
            </p>

            <div className="mt-5 flex items-center gap-2.5">
              <Link
                href="#"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center border border-base-300 bg-base-100 transition-colors hover:bg-primary hover:text-primary-content hover:border-primary"
              >
                <FaFacebookF size={14} />
              </Link>
              <Link
                href="#"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center border border-base-300 bg-base-100 transition-colors hover:bg-primary hover:text-primary-content hover:border-primary"
              >
                <FaInstagram size={14} />
              </Link>
              <Link
                href="#"
                aria-label="Twitter"
                className="flex h-9 w-9 items-center justify-center border border-base-300 bg-base-100 transition-colors hover:bg-primary hover:text-primary-content hover:border-primary"
              >
                <FaTwitter size={14} />
              </Link>
              <Link
                href="#"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center border border-base-300 bg-base-100 transition-colors hover:bg-primary hover:text-primary-content hover:border-primary"
              >
                <FaGithub size={14} />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-base-300 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-xs text-base-content/60">
          <p>© {new Date().getFullYear()} Fashion Store. All rights reserved.</p>
          <p>Cash on Delivery · Secure Checkout · 7-Day Returns</p>
        </div>
      </div>
    </footer>
  );
}
