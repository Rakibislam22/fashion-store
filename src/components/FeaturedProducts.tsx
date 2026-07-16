import ProductCard from "./ProductCard";
import type { Product } from "@/types/product";

// Displays the first 8 featured products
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
                <div className="max-w-2xl mx-auto text-center mb-12">
                    <h2 className="font-display text-3xl md:text-4xl">
                        Featured Products
                    </h2>
                    <p className="mt-3 text-base-content/60">
                        Handpicked pieces from our latest collection.
                    </p>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {featured.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
}
