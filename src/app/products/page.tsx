import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductsCatalog from "@/components/ProductsCatalog";
import { getProducts } from "@/lib/db-service";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <>
      <Navbar />
      <section>
        <div className="max-w-7xl mx-auto px-6 py-14">
          <div className="text-center mb-10">
            <h1 className="font-display text-4xl">All Products</h1>
            <p className="font-sans text-sm text-base-content/60 mt-2">
              Browse our full collection, filtered by category
            </p>
          </div>

          <ProductsCatalog products={products} />
        </div>
      </section>
      <Footer />
    </>
  );
}
