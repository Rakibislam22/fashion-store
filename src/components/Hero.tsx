import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-15 xl:gap-60">
        {/* Left Content */}
        <div>
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold tracking-widest uppercase">
            New Collection 2026
          </span>

          <h1 className="font-display text-5xl md:text-7xl leading-tight text-base-content">
            Wear Your <br />
            <span className="text-primary">Story.</span>
          </h1>

          <p className="mt-6 text-xl font-display text-base-content/70 max-w-lg">
            Discover timeless fashion crafted for confidence. Explore premium
            collections with exclusive seasonal discounts.
          </p>

          <div className="mt-8 flex gap-4">
            <Link href="/products" className="btn btn-primary rounded-full px-8">
              Shop Now
            </Link>

            <Link href="/collections" className="btn btn-outline rounded-full px-8">
              Explore
            </Link>
          </div>

          <div className="flex gap-10 mt-12">
            <div>
              <h3 className="text-3xl font-bold">10K+</h3>
              <p className="text-base-content/60">Happy Customers</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold">500+</h3>
              <p className="text-base-content/60">Products</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold">30%</h3>
              <p className="text-base-content/60">Discount</p>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative h-[600px] rounded-3xl overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1520975954732-35dd22299614?w=1600&q=80"
            alt="Fashion Model"
            fill
            priority
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
