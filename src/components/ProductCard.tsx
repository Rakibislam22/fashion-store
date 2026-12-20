import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { HoverLift } from "./MotionPrimitives";

// Reusable editorial product card for featured and catalog sections
export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.id}`} className="group block h-full">
      <HoverLift className="h-full">
        <article className="h-full flex flex-col overflow-hidden border border-base-300 bg-base-100 transition-colors duration-300 hover:border-primary/60 hover:shadow-lg">
        <div className="relative aspect-[4/5] overflow-hidden bg-base-200">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {!product.inStock ? (
              <span className="badge badge-error badge-sm rounded-none font-sans text-[11px]">
                Out of Stock
              </span>
            ) : (
              <span className="bg-base-100/90 backdrop-blur-sm border border-base-300 px-2 py-0.5 text-[10px] uppercase tracking-wider font-sans text-base-content transition-colors duration-300 group-hover:border-primary/50">
                {product.category}
              </span>
            )}
          </div>

          <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <span className="block w-full bg-base-100/95 backdrop-blur-sm border border-base-300 py-2 text-center font-sans text-[11px] uppercase tracking-[0.18em] text-base-content">
              Quick View →
            </span>
          </div>
        </div>

        <div className="flex flex-col flex-1 justify-between gap-3 p-4">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs text-base-content/60 font-sans mb-1">
              <span>{product.colors.length} Colors</span>
              <span className="flex items-center gap-1">
                <span className="text-warning">★</span>
                {product.rating}
              </span>
            </div>

            <h3 className="line-clamp-2 font-display text-base sm:text-lg leading-snug transition-colors duration-300 group-hover:text-primary">
              {product.name}
            </h3>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-base-300/70">
            <p className="font-sans text-base sm:text-lg font-semibold text-primary">
              ৳{product.price.toLocaleString()}
            </p>
            <span className="inline-flex items-center gap-1 font-sans text-xs uppercase tracking-wider text-base-content/60 group-hover:text-primary transition-colors">
              View
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </span>
          </div>
        </div>
        </article>
      </HoverLift>
    </Link>
  );
}
