import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Next.js renders this automatically for any unmatched route,
// or when notFound() is called manually (e.g. invalid product id)
export default function NotFound() {
    return (
        <>
            <Navbar />
            <section className="max-w-3xl mx-auto px-6 py-24 flex flex-col items-center text-center">
                <p className="font-display text-8xl text-primary mb-4">404</p>
                <h1 className="font-display text-3xl mb-3">Page not found</h1>
                <p className="font-sans text-base-content/60 mb-10 max-w-sm">
                    The page you&apos;re looking for doesn&apos;t exist or may have been moved.
                </p>
                <div className="flex gap-4">
                    <Link href="/" className="btn btn-primary rounded-none px-8">
                        Back to Home
                    </Link>
                    <Link href="/products" className="btn btn-outline rounded-none px-8">
                        Browse Shop
                    </Link>
                </div>
            </section>
            <Footer />
        </>
    );
}
