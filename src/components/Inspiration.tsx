import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "./MotionPrimitives";

// Editorial lookbook split section
export default function Inspiration() {
  return (
    <section className="bg-base-200 border-y border-base-300">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12 lg:gap-16">
          {/* Left: Editorial Content */}
          <FadeIn className="space-y-5">
            <p className="text-xs uppercase tracking-[0.2em] text-primary font-sans font-medium">
              Editorial Lookbook
            </p>
            <h2 className="font-display text-3xl md:text-5xl leading-tight">
              Find Your Inspiration
            </h2>
            <p className="font-sans text-base-content/70 max-w-lg leading-relaxed">
              Explore our seasonal lookbook and discover how to style our latest
              pieces. From everyday essentials to statement-making outfits,
              we&apos;ve curated looks to inspire your next wardrobe moment.
            </p>
            <div className="pt-2">
              <Link
                href="/products"
                className="btn btn-primary rounded-none px-10 font-sans"
              >
                Explore The Lookbook
              </Link>
            </div>
          </FadeIn>

          {/* Right: Editorial Image */}
          <FadeIn delay={0.12} className="group relative aspect-[4/3] md:aspect-[4/4] w-full overflow-hidden border border-base-300 bg-base-100">
            <Image
              src="https://images.unsplash.com/photo-1586365775918-c11a2e5c036c?w=1000&q=80"
              alt="Seasonal Lookbook Styling"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
