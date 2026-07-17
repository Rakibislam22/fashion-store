"use client";

import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import Loading from "./loading";

export default function CartPage() {
    const { state, removeItem, updateQuantity, totalPrice } = useCart();

    if (state.isLoading) {
        return <Loading />;
    }

    return (
        <>
            <Navbar />
            <section >
                <div className="max-w-6xl mx-auto px-6 py-14 min-h-[70vh]">
                    <h1 className="font-display text-3xl mb-10 text-center">Your Cart</h1>

                    {state.items.length === 0 ? (
                        // Empty cart state
                        <div className="flex flex-col items-center text-center py-20">
                            <span className="text-5xl mb-4">🛒</span>
                            <h2 className="font-display text-xl mb-2">Your cart is empty</h2>
                            <p className="font-sans text-sm text-base-content/60 mb-6">
                                Looks like you haven&apos;t added anything yet.
                            </p>
                            <Link href="/products" className="btn btn-primary rounded-3xl px-8">
                                Continue Shopping
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                            {/* Cart items */}
                            <div className="lg:col-span-2 space-y-6">
                                {state.items.map((item) => (
                                    <div
                                        key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
                                        className="flex gap-4 border-b border-base-300 pb-6"
                                    >
                                        <div className="relative w-24 h-32 bg-base-200 flex-shrink-0">
                                            <Image src={item.product.image} alt={item.product.name} priority fill className="object-cover" />
                                        </div>

                                        <div className="flex-1">
                                            <h3 className="font-sans font-medium">{item.product.name}</h3>
                                            <p className="font-sans text-sm text-base-content/60 mt-1">
                                                {item.selectedColor} / {item.selectedSize}
                                            </p>
                                            <p className="font-sans text-primary font-medium mt-1">৳{item.product.price}</p>

                                            <div className="flex items-center gap-3 mt-3">
                                                <div className="flex items-center border border-base-300">
                                                    <button
                                                        onClick={() =>
                                                            updateQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity - 1)
                                                        }
                                                        className="w-8 h-8 font-sans hover:bg-base-200"
                                                    >
                                                        −
                                                    </button>
                                                    <span className="w-8 text-center font-sans text-sm">{item.quantity}</span>
                                                    <button
                                                        onClick={() =>
                                                            updateQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity + 1)
                                                        }
                                                        className="w-8 h-8 font-sans hover:bg-base-200"
                                                    >
                                                        +
                                                    </button>
                                                </div>

                                                <button
                                                    onClick={() => removeItem(item.product.id, item.selectedSize, item.selectedColor)}
                                                    className="font-sans text-sm text-error hover:underline"
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Order summary */}
                            <div className="bg-base-200 p-6 h-fit">
                                <h2 className="font-display text-xl mb-4">Order Summary</h2>
                                <div className="flex justify-between font-sans text-sm mb-2">
                                    <span>Subtotal</span>
                                    <span>৳{totalPrice}</span>
                                </div>
                                <div className="flex justify-between font-sans text-sm mb-4 text-base-content/60">
                                    <span>Shipping</span>
                                    <span>Free</span>
                                </div>
                                <div className="flex justify-between font-sans font-semibold text-lg border-t border-base-300 pt-4 mb-6">
                                    <span>Total</span>
                                    <span>৳{totalPrice}</span>
                                </div>
                                <button className="btn btn-primary rounded-none w-full">Checkout</button>
                            </div>
                        </div>
                    )}
                </div>
            </section>
            <Footer />
        </>
    );
}
