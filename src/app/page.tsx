import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeatureStrip from "@/components/FeatureStrip";
import FeaturedProducts from "@/components/FeaturedProducts";
import Testimonials from "@/components/Testimonials";
import Inspiration from "@/components/Inspiration";
import Footer from "@/components/Footer";
import productsData from "@/data/products.json";
import type { Product } from "@/types/product";

const products = productsData as Product[];

export default function HomePage() {
  return (
    <div className="bg-base-100" >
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
