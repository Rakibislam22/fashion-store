import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaGithub,
} from "react-icons/fa";

// Main site footer
export default function Footer() {
  return (
    <footer className="mt-20 border-t border-base-300 bg-base-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-15 pb-5">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl">Fashion Store</h3>
            <p className="mt-3 text-sm text-base-content/70 leading-6">
              Timeless fashion designed for everyday confidence.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider">
              Shop
            </h4>

            <ul className="space-y-3 text-sm text-base-content/70">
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
                  href="/products"
                  className="transition-colors hover:text-primary"
                >
                  New Arrivals
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider">
              Support
            </h4>

            <ul className="space-y-3 text-sm text-base-content/70">
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-primary"
                >
                  Contact Us
                </Link>
              </li>

              <li>
                <Link
                  href="/returns"
                  className="transition-colors hover:text-primary"
                >
                  Returns
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider">
              Contact
            </h4>

            <p className="text-sm text-base-content/70">
              hello@fashionstore.com
            </p>

            <div className="mt-5 flex items-center gap-3">
              <Link
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-base-100 transition-colors hover:bg-primary hover:text-white"
              >
                <FaFacebookF size={16} />
              </Link>

              <Link
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-base-100 transition-colors hover:bg-primary hover:text-white"
              >
                <FaInstagram size={16} />
              </Link>

              <Link
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-base-100 transition-colors hover:bg-primary hover:text-white"
              >
                <FaTwitter size={16} />
              </Link>

              <Link
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-base-100 transition-colors hover:bg-primary hover:text-white"
              >
                <FaGithub size={16} />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-base-300 pt-6 text-center text-sm text-base-content/60">
          © {new Date().getFullYear()} Fashion Store. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
