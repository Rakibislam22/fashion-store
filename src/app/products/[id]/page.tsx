"use client";

import { useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import productsData from "@/data/products.json";
import type { Product } from "@/types/product";

const allProducts = productsData as Product[];

export default function ProductDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { state, addItem } = useCart();

  const product = allProducts.find((p) => p.id === Number(params.id));

  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] ?? "");
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] ?? "");
  const [quantity, setQuantity] = useState(1);

  // True whenever the CURRENT product + size + color combo already exists in the cart.
  // Recalculates automatically if the user picks a different size/color, or the cart changes.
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

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h1 className="font-display text-3xl mb-6">Product not found</h1>
          <button onClick={() => router.push("/products")} className="btn btn-primary rounded-3xl">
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
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Product Image */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-base-200">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
            {!product.inStock && (
              <span className="badge badge-error absolute top-4 left-4">Out of Stock</span>
            )}
          </div>

          {/* Product Information */}
          <div className="lg:sticky lg:top-24 h-fit">
            <p className="text-sm uppercase tracking-[0.2em] text-primary font-medium">
              {product.category}
            </p>

            <h1 className="mt-3 font-display text-3xl md:text-5xl leading-tight">
              {product.name}
            </h1>

            <div className="mt-4 flex items-center gap-2">
              <span className="text-warning text-lg">★</span>
              <span>{product.rating}</span>
            </div>

            <p className="mt-6 text-3xl font-semibold text-primary">৳{product.price}</p>

            <p className="mt-6 leading-7 text-base-content/70">{product.description}</p>

            {/* Color */}
            <div className="mt-10">
              <h3 className="mb-3 font-medium">Color</h3>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`rounded-3xl border px-5 py-2 transition-all duration-200 ${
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
            <div className="mt-8">
              <h3 className="mb-3 font-medium">Size</h3>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`h-12 w-12 border transition-all duration-200 ${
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
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <div className="flex items-center overflow-hidden rounded-xl border border-base-300">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="h-12 w-12 transition-colors hover:bg-base-200"
                >
                  −
                </button>
                <span className="flex h-12 w-12 items-center justify-center">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="h-12 w-12 transition-colors hover:bg-base-200"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={!product.inStock || isInCart}
                className={`btn btn-primary flex-1 rounded-3xl h-12 ${isInCart ? "bg-success text-success-content" : ""} ${!product.inStock ? "bg-error text-error-content" : ""} disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 hover:scale-[1.02] hover:shadow-lg`}
              >
                {!product.inStock ? "Out of Stock" : isInCart ? "Added ✓" : "Add to Cart"}
              </button>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
