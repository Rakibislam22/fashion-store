"use client";

import { useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Next.js renders this automatically when a rendering error is thrown
// anywhere in this route segment's tree (component crash, thrown exception, etc.)
export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log to console for now — swap this for an error-reporting service in production
        console.error("Unhandled error:", error);
    }, [error]);

    return (
        <>
            <Navbar />
            <section className="max-w-3xl mx-auto px-6 py-24 flex flex-col items-center text-center">
                <span className="text-6xl mb-4">⚠️</span>
                <h1 className="font-display text-3xl mb-3">Something went wrong</h1>
                <p className="font-sans text-base-content/60 mb-10 max-w-sm">
                    An unexpected error occurred while loading this page. Please try again.
                </p>
                <div className="flex gap-4">
                    <button onClick={() => reset()} className="btn btn-primary rounded-none px-8">
                        Try Again
                    </button>
                    <Link href="/" className="btn btn-outline rounded-none px-8">
                        Back to Home
                    </Link>
                </div>
            </section>
            <Footer />
        </>
    );
}
