import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";

// Reusable product card for featured and product listing sections
export default function ProductCard({
  product,
}: {
  product: Product;
}) {
  return (
    <Link href={`/products/${product.id}`} className="group block h-full">
      <article className="h-full overflow-hidden rounded-2xl border border-base-300 bg-base-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
        <div className="relative aspect-[4/5] overflow-hidden bg-base-200">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 640px) 50vw,
                   (max-width: 1024px) 33vw,
                   25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {!product.inStock && (
            <span className="absolute top-3 left-3 badge badge-error badge-sm">
              Out of Stock
            </span>
          )}
        </div>

        <div className="flex flex-col gap-2 p-4">
          <h3 className="line-clamp-2 text-base font-medium transition-colors duration-300 group-hover:text-primary">
            {product.name}
          </h3>

          <p className="text-lg font-semibold text-primary">
            ৳{product.price}
          </p>
        </div>
      </article>
    </Link>
  );
}