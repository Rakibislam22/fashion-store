import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeatureStrip from "@/components/FeatureStrip";
import CategoryShowcase from "@/components/CategoryShowcase";
import FeaturedProducts from "@/components/FeaturedProducts";
import Testimonials from "@/components/Testimonials";
import Inspiration from "@/components/Inspiration";
import SystemHighlights from "@/components/SystemHighlights";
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
      <CategoryShowcase products={products} />
      <FeaturedProducts products={products} />
      <Inspiration />
      <Testimonials />
      <SystemHighlights />
      <Footer />
    </div>
  );
}
