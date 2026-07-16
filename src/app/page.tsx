import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeatureStrip from "@/components/FeatureStrip";
import FeaturedProducts from "@/components/FeaturedProducts";
import Footer from "@/components/Footer";
import productsData from "@/data/products.json";
import type { Product } from "@/types/product";

const products = productsData as Product[];

export default function HomePage() {
  return (
    <div className="bg-base-300" >
      <Navbar />
      <Hero />
      <FeatureStrip />
      <FeaturedProducts products={products} />
      <Footer /> 
    </div>
  );
}
