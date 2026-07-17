"use client";

import { useState, useEffect, useMemo } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import CategoryFilter from "@/components/CategoryFilter";
import ProductGridSkeleton from "@/components/ProductGridSkeleton";
import EmptyState from "@/components/EmptyState";
import productsData from "@/data/products.json";
import type { Product } from "@/types/product";

const allProducts = productsData as Product[];

export default function ProductsPage() {
    const [isLoading, setIsLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState("All");

    // Simulate a short loading state (as required by task — "handle loading states")
    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 500);
        return () => clearTimeout(timer);
    }, []);

    const categories = useMemo(
        () => Array.from(new Set(allProducts.map((p) => p.category))),
        []
    );

    const filteredProducts = useMemo(() => {
        if (activeCategory === "All") return allProducts;
        return allProducts.filter((p) => p.category === activeCategory);
    }, [activeCategory]);

    return (
        <>
            <Navbar />
            <section >
                <div className="max-w-7xl mx-auto px-6 py-14">
                    <div className="text-center mb-10">
                        <h1 className="font-display text-4xl">All Products</h1>
                        <p className="font-sans text-sm text-base-content/60 mt-2">
                            Browse our full collection, filtered by category
                        </p>
                    </div>

                    <CategoryFilter
                        categories={categories}
                        active={activeCategory}
                        onChange={setActiveCategory}
                    />

                    {isLoading ? (
                        <ProductGridSkeleton />
                    ) : filteredProducts.length === 0 ? (
                        <EmptyState message={`No products found in "${activeCategory}"`} />
                    ) : (
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
                            {filteredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    )}
                </div>
            </section>
            <Footer />
        </>
    );
}
