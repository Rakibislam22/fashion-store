import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types/product";
import { FadeIn, StaggerContainer, StaggerItem, HoverLift } from "./MotionPrimitives";

export default function CategoryShowcase({
  products,
}: {
  products: Product[];
}) {
  // Pick the first product image for each unique category (up to 4 categories)
  const categoryMap = new Map<string, Product>();
  for (const product of products) {
    if (!categoryMap.has(product.category)) {
      categoryMap.set(product.category, product);
    }
  }
  const categories = Array.from(categoryMap.entries()).slice(0, 4);

  if (categories.length === 0) return null;

  return (
    <section className="bg-base-100 border-b border-base-300">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-primary font-sans font-medium mb-2">
              Browse By Style
            </p>
            <h2 className="font-display text-3xl md:text-4xl">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/products"
            className="font-sans text-sm font-medium text-primary hover:underline"
          >
            All Categories →
          </Link>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map(([category, product]) => (
            <StaggerItem key={category}>
              <HoverLift>
                <Link
                  href={`/products?category=${encodeURIComponent(category)}`}
                  className="group relative aspect-[3/4] overflow-hidden border border-base-300 bg-base-200 block"
                >
                  <Image
                    src={product.image}
                    alt={category}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                    <div>
                      <p className="font-display text-xl">{category}</p>
                      <p className="font-sans text-xs text-white/75 mt-0.5">
                        Explore collection
                      </p>
                    </div>
                    <span className="text-sm transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </Link>
              </HoverLift>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
