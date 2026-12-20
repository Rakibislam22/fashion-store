"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { useSession } from "@/lib/auth-client";
import { placeOrderAction } from "@/app/actions/orders";
import Loading from "./loading";

export default function CartPage() {
  const router = useRouter();
  const { state, removeItem, updateQuantity, clearCart, totalPrice } = useCart();
  const { data: session } = useSession();

  const [showCheckout, setShowCheckout] = useState(false);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (state.isLoading) {
    return <Loading />;
  }

  const handleOpenCheckout = () => {
    if (!session) {
      router.push("/login?callbackUrl=/cart");
      return;
    }
    if (!fullName && session.user.name) {
      setFullName(session.user.name);
    }
    setShowCheckout(true);
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const result = await placeOrderAction({
      items: state.items.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        price: item.product.price,
        image: item.product.image,
        quantity: item.quantity,
        selectedSize: item.selectedSize,
        selectedColor: item.selectedColor,
      })),
      shippingAddress: {
        fullName,
        phone,
        address,
        city,
      },
    });

    if (result.error) {
      setError(result.error);
      setIsSubmitting(false);
      return;
    }

    clearCart();
    router.push("/dashboard/orders?placed=1");
  };

  return (
    <>
      <Navbar />
      <section>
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
              <Link href="/products" className="btn btn-primary rounded-none px-8">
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
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        priority
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-1">
                      <h3 className="font-sans font-medium">{item.product.name}</h3>
                      <p className="font-sans text-sm text-base-content/60 mt-1">
                        {item.selectedColor} / {item.selectedSize}
                      </p>
                      <p className="font-sans text-primary font-medium mt-1">
                        ৳{item.product.price}
                      </p>

                      <div className="flex items-center gap-3 mt-3">
                        <div className="flex items-center border border-base-300">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.selectedSize,
                                item.selectedColor,
                                item.quantity - 1
                              )
                            }
                            className="w-8 h-8 font-sans hover:bg-base-200"
                          >
                            −
                          </button>
                          <span className="w-8 text-center font-sans text-sm">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.selectedSize,
                                item.selectedColor,
                                item.quantity + 1
                              )
                            }
                            className="w-8 h-8 font-sans hover:bg-base-200"
                          >
                            +
                          </button>
                        </div>

                        <button
                          onClick={() =>
                            removeItem(
                              item.product.id,
                              item.selectedSize,
                              item.selectedColor
                            )
                          }
                          className="font-sans text-sm text-error hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order summary & Checkout */}
              <div className="bg-base-200 p-6 h-fit border border-base-300">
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

                {!showCheckout ? (
                  <button
                    onClick={handleOpenCheckout}
                    className="btn btn-primary rounded-none w-full"
                  >
                    {session ? "Proceed to Checkout" : "Sign In to Checkout"}
                  </button>
                ) : (
                  <form onSubmit={handlePlaceOrder} className="space-y-3 border-t border-base-300 pt-4">
                    <h3 className="font-display text-base">Shipping Details</h3>

                    {error && (
                      <div role="alert" className="alert alert-error text-xs rounded-none p-2">
                        <span>{error}</span>
                      </div>
                    )}

                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="input input-bordered input-sm w-full bg-base-100 rounded-none"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone Number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="input input-bordered input-sm w-full bg-base-100 rounded-none"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Street Address"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="input input-bordered input-sm w-full bg-base-100 rounded-none"
                    />
                    <input
                      type="text"
                      required
                      placeholder="City"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="input input-bordered input-sm w-full bg-base-100 rounded-none"
                    />

                    <div className="flex gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setShowCheckout(false)}
                        className="btn btn-ghost btn-sm rounded-none flex-1"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="btn btn-primary btn-sm rounded-none flex-1"
                      >
                        {isSubmitting ? (
                          <span className="loading loading-spinner loading-xs" />
                        ) : (
                          "Place Order"
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </>
  );
}
