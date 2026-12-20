import Link from "next/link";
import ProductCard from "./ProductCard";
import type { Product } from "@/types/product";

// Displays the first 8 featured products with editorial header
export default function FeaturedProducts({
  products,
}: {
  products: Product[];
}) {
  const featured = products.slice(0, 8);

  return (
    <section className="bg-base-100">
      <div className="max-w-7xl mx-auto px-6 py-20">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 border-b border-base-300 pb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary font-sans font-medium mb-2">
              Curated Selection
            </p>
            <h2 className="font-display text-3xl md:text-4xl">
              Featured Collection
            </h2>
          </div>
          <Link
            href="/products"
            className="font-sans text-sm font-medium text-primary hover:underline"
          >
            View All Products →
          </Link>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
