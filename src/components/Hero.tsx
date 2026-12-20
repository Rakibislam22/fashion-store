import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "./MotionPrimitives";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-base-300 bg-base-100">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-14">
          {/* Left Editorial Content */}
          <FadeIn className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 border border-base-300 bg-base-200/70 px-3.5 py-1.5 text-xs font-sans uppercase tracking-[0.2em] text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              New Season · 2026 Collection
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.08] tracking-tight text-base-content">
              Effortless Style,{" "}
              <span className="text-primary italic font-normal">Crafted</span>{" "}
              for Everyday.
            </h1>

            <p className="font-sans text-base sm:text-lg text-base-content/70 max-w-xl leading-relaxed">
              Discover curated silhouettes, breathable natural fabrics, and
              modern essentials designed to move seamlessly from day to evening.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/products"
                className="btn btn-primary rounded-none px-8 font-sans tracking-wide"
              >
                Shop Collection
              </Link>
              <Link
                href="/products?category=Panjabi"
                className="btn btn-outline rounded-none px-8 font-sans tracking-wide border-base-300 hover:border-primary"
              >
                Explore Panjabi
              </Link>
            </div>

            {/* Editorial Metrics */}
            <div className="grid grid-cols-3 gap-6 pt-8 mt-8 border-t border-base-300 max-w-lg">
              <div>
                <p className="font-display text-2xl sm:text-3xl text-base-content">
                  10K+
                </p>
                <p className="font-sans text-xs text-base-content/60 mt-1 uppercase tracking-wider">
                  Happy Clients
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl text-base-content">
                  100%
                </p>
                <p className="font-sans text-xs text-base-content/60 mt-1 uppercase tracking-wider">
                  Authentic Craft
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl text-primary">
                  7-Day
                </p>
                <p className="font-sans text-xs text-base-content/60 mt-1 uppercase tracking-wider">
                  Easy Returns
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Right Framed Editorial Visual */}
          <FadeIn delay={0.12} className="lg:col-span-6 relative">
            <div className="group relative aspect-[4/5] max-h-[620px] w-full overflow-hidden border border-base-300 bg-base-200">
              <Image
                src="https://images.unsplash.com/photo-1520975954732-35dd22299614?w=1600&q=80"
                alt="Fashion Store Editorial Look"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
            </div>

            {/* Floating Editorial Badge */}
            <div className="hidden sm:block absolute -bottom-5 -left-5 bg-base-100 border border-base-300 p-5 shadow-lg max-w-xs">
              <p className="text-[11px] uppercase tracking-[0.2em] text-primary font-sans font-medium">
                Signature Edit
              </p>
              <p className="font-display text-lg mt-1">
                Timeless tailoring &amp; seasonal essentials
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
