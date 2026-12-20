import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeatureStrip from "@/components/FeatureStrip";
import FeaturedProducts from "@/components/FeaturedProducts";
import Testimonials from "@/components/Testimonials";
import Inspiration from "@/components/Inspiration";
import Footer from "@/components/Footer";
import { getProducts } from "@/lib/db-service";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await getProducts();

  return (
    <div className="bg-base-100">
      <Navbar />
      <Hero />
      <FeatureStrip />
      <FeaturedProducts products={products} />
      <Testimonials />
      <Inspiration />
      <Footer />
    </div>
  );
}
