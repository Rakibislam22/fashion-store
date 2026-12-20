"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { signIn } from "@/lib/auth-client";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const { error: authError } = await signIn.email({
        email: email.trim(),
        password,
        callbackURL: callbackUrl,
      });

      if (authError) {
        setError(authError.message || "Invalid email or password.");
        setIsLoading(false);
        return;
      }

      router.push(callbackUrl);
      router.refresh();
    } catch {
      setError("Unable to sign in right now. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md bg-base-200 border border-base-300 p-8 sm:p-10">
      <div className="text-center mb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-primary font-medium mb-2">
          Welcome Back
        </p>
        <h1 className="font-display text-3xl">Sign In</h1>
        <p className="font-sans text-sm text-base-content/60 mt-2">
          Access your orders, products, and account dashboard
        </p>
      </div>

      {error && (
        <div role="alert" className="alert alert-error text-sm mb-6 rounded-none">
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="email" className="block font-sans text-sm font-medium mb-2">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="input input-bordered w-full bg-base-100 rounded-none"
          />
        </div>

        <div>
          <label htmlFor="password" className="block font-sans text-sm font-medium mb-2">
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="input input-bordered w-full bg-base-100 rounded-none"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="btn btn-primary w-full rounded-none mt-2"
        >
          {isLoading ? (
            <span className="loading loading-spinner loading-sm" />
          ) : (
            "Sign In"
          )}
        </button>
      </form>

      <p className="font-sans text-sm text-center text-base-content/70 mt-6">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="text-primary font-medium hover:underline">
          Create one
        </Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-[75vh] flex items-center justify-center px-6 py-16 bg-base-100">
        <Suspense
          fallback={
            <div className="w-full max-w-md h-96 bg-base-200 animate-pulse border border-base-300" />
          }
        >
          <LoginForm />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
