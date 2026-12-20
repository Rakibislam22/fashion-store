import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductsCatalog from "@/components/ProductsCatalog";
import { getProducts } from "@/lib/db-service";

export const dynamic = "force-dynamic";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const [products, resolvedParams] = await Promise.all([
    getProducts(),
    searchParams,
  ]);

  return (
    <>
      <Navbar />
      <section className="bg-base-100 min-h-[75vh]">
        <div className="max-w-7xl mx-auto px-6 py-14">
          <div className="border-b border-base-300 pb-8 mb-10 text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-primary font-sans font-medium mb-2">
              The Collection
            </p>
            <h1 className="font-display text-4xl md:text-5xl">All Products</h1>
            <p className="font-sans text-sm text-base-content/60 mt-2 max-w-md mx-auto">
              Browse our full collection of curated essentials, filtered by
              category or search.
            </p>
          </div>

          <ProductsCatalog
            products={products}
            initialCategory={resolvedParams.category || "All"}
          />
        </div>
      </section>
      <Footer />
    </>
  );
}
