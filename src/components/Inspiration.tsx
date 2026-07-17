import Image from "next/image";
import Link from "next/link";

// A section to provide style inspiration and link to a lookbook or collection.
export default function Inspiration() {
    return (
        <section >
            <div className="max-w-7xl mx-auto px-6 py-25">
                <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12">

                    {/* Left: Content */}
                    <div className="py-12 md:py-20">
                        <h2 className="font-display text-3xl md:text-4xl">
                            Find Your Inspiration
                        </h2>
                        <p className="mt-4 text-base-content/70 max-w-lg leading-relaxed">
                            Explore our seasonal lookbook and discover how to style our latest pieces. From everyday essentials to statement-making outfits, we&apos;ve curated looks to inspire your next fashion moment.
                        </p>
                        <div className="mt-8">
                            <Link href="/products" className="btn btn-primary rounded-none px-10">
                                Explore The Lookbook
                            </Link>
                        </div>
                    </div>

                    {/* Right: Image */}
                    <div className="relative h-80 md:h-full w-full">
                        <Image
                            src="https://images.unsplash.com/photo-1586365775918-c11a2e5c036c?w=800&q=80"
                            alt="A stylish person posing against a vibrant background"
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>

                </div>
            </div>
        </section>
    );
}