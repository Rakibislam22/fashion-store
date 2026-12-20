"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { FadeIn } from "@/components/MotionPrimitives";
import type { Product } from "@/types/product";

export default function ProductDetailsClient({
  product,
}: {
  product: Product | null;
}) {
  const router = useRouter();
  const { state, addItem } = useCart();

  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] ?? "");
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] ?? "");
  const [quantity, setQuantity] = useState(1);

  const isInCart = useMemo(() => {
    if (!product) return false;
    return state.items.some(
      (item) =>
        item.product.id === product.id &&
        item.selectedSize === selectedSize &&
        item.selectedColor === selectedColor
    );
  }, [state.items, product, selectedSize, selectedColor]);

  if (!product) {
    return (
      <>
        <Navbar />
        <section className="max-w-7xl mx-auto px-6 py-24 text-center min-h-[65vh] flex flex-col items-center justify-center">
          <h1 className="font-display text-3xl mb-4">Product not found</h1>
          <p className="font-sans text-sm text-base-content/60 mb-6">
            This item may have been removed or is no longer available.
          </p>
          <button
            onClick={() => router.push("/products")}
            className="btn btn-primary rounded-none px-8"
          >
            Back to Shop
          </button>
        </section>
        <Footer />
      </>
    );
  }

  const handleAddToCart = () => {
    addItem({ product, quantity, selectedSize, selectedColor });
  };

  return (
    <>
      <Navbar />
      <section className="max-w-7xl mx-auto px-6 py-10 md:py-16">
        {/* Breadcrumb */}
        <nav className="font-sans text-xs text-base-content/60 mb-8 flex items-center gap-2">
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          <span>/</span>
          <Link href="/products" className="hover:text-primary">
            Shop
          </Link>
          <span>/</span>
          <Link
            href={`/products?category=${encodeURIComponent(product.category)}`}
            className="hover:text-primary"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-base-content truncate">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Product Image */}
          <FadeIn className="lg:col-span-6 relative aspect-[4/5] overflow-hidden border border-base-300 bg-base-200">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
            {!product.inStock && (
              <span className="badge badge-error rounded-none absolute top-4 left-4">
                Out of Stock
              </span>
            )}
          </FadeIn>

          {/* Product Information */}
          <FadeIn delay={0.1} className="lg:col-span-6 lg:sticky lg:top-24 h-fit">
            <p className="text-xs uppercase tracking-[0.2em] text-primary font-sans font-medium">
              {product.category}
            </p>

            <h1 className="mt-2 font-display text-3xl md:text-5xl leading-tight">
              {product.name}
            </h1>

            <div className="mt-4 flex items-center gap-4">
              <p className="font-sans text-2xl sm:text-3xl font-semibold text-primary">
                ৳{product.price.toLocaleString()}
              </p>
              <div className="flex items-center gap-1.5 border-l border-base-300 pl-4 font-sans text-sm">
                <span className="text-warning">★</span>
                <span>{product.rating}</span>
              </div>
            </div>

            <p className="mt-6 font-sans text-sm sm:text-base leading-relaxed text-base-content/75">
              {product.description}
            </p>

            {/* Color */}
            <div className="mt-8 pt-6 border-t border-base-300">
              <h3 className="mb-3 font-sans text-xs uppercase tracking-wider font-semibold">
                Color: <span className="text-primary">{selectedColor}</span>
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`border px-4 py-2 font-sans text-xs transition-colors ${
                      selectedColor === color
                        ? "border-primary bg-primary text-primary-content"
                        : "border-base-300 hover:border-primary"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="mt-6">
              <h3 className="mb-3 font-sans text-xs uppercase tracking-wider font-semibold">
                Size: <span className="text-primary">{selectedSize}</span>
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`h-11 min-w-11 px-3 border font-sans text-xs transition-colors ${
                      selectedSize === size
                        ? "border-primary bg-primary text-primary-content"
                        : "border-base-300 hover:border-primary"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & Add To Cart */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <div className="flex items-center border border-base-300 bg-base-100 w-fit">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="h-12 w-12 font-sans transition-colors hover:bg-base-200"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="flex h-12 w-12 items-center justify-center font-sans text-sm">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="h-12 w-12 font-sans transition-colors hover:bg-base-200"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleAddToCart}
                disabled={!product.inStock || isInCart}
                className={`btn btn-primary flex-1 rounded-none h-12 font-sans ${
                  isInCart ? "btn-success" : ""
                } ${
                  !product.inStock ? "btn-error" : ""
                } disabled:opacity-70 disabled:cursor-not-allowed`}
              >
                {!product.inStock
                  ? "Out of Stock"
                  : isInCart
                  ? "Added to Cart ✓"
                  : "Add to Cart"}
              </motion.button>
            </div>

            {/* Storefront Promises */}
            <div className="mt-8 border-t border-base-300 pt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 font-sans text-xs text-base-content/65">
              <div>✓ Free shipping over ৳2,000</div>
              <div>✓ 7-day easy returns</div>
              <div>✓ Cash on delivery</div>
            </div>
          </FadeIn>
        </div>
      </section>
      <Footer />
    </>
  );
}
