import Link from "next/link";
import { FadeIn, StaggerContainer, StaggerItem } from "./MotionPrimitives";

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Curate & Explore",
    desc: "Browse live inventory by category, filter by price or rating, and inspect fabric, color, and size details.",
  },
  {
    step: "02",
    title: "Seamless Checkout",
    desc: "Save selections in your persistent cart, sign in securely, and place orders with Cash on Delivery.",
  },
  {
    step: "03",
    title: "Real-Time Order Tracking",
    desc: "Follow every order step-by-step from Order Placed through Processing, Shipped, and Delivered.",
  },
  {
    step: "04",
    title: "Role-Based Dashboard",
    desc: "Customers track orders and profiles, while admins manage catalog inventory, fulfillment, and user roles.",
  },
];

const SYSTEM_PILLARS = [
  {
    label: "Authentication & RBAC",
    title: "Protected Customer & Admin Access",
    desc: "Powered by Better Auth with secure session cookies, role-based route protection, and profile management.",
  },
  {
    label: "Live Inventory & Orders",
    title: "MongoDB-Backed Storefront",
    desc: "Real-time product availability, instant stock updates, and persistent order history synced across every page.",
  },
  {
    label: "Modern Architecture",
    title: "Next.js Server-Driven Flow",
    desc: "Server-rendered catalog and dashboard views paired with responsive light and dark themes.",
  },
];

export default function SystemHighlights() {
  return (
    <section className="bg-base-200/60 border-t border-base-300">
      <div className="max-w-7xl mx-auto px-6 py-20 space-y-16">
        {/* Header */}
        <FadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-base-300 pb-8">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-primary font-sans font-medium mb-2">
              Inside The Platform
            </p>
            <h2 className="font-display text-3xl md:text-4xl">
              How Fashion Store Works
            </h2>
            <p className="mt-3 font-sans text-sm sm:text-base text-base-content/70 leading-relaxed">
              Built as a complete end-to-end fashion commerce system—combining a
              curated shopping experience with live order tracking and
              role-based store management.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/register"
              className="btn btn-primary btn-sm rounded-none px-6 font-sans"
            >
              Create Account
            </Link>
            <Link
              href="/dashboard"
              className="btn btn-outline btn-sm rounded-none px-6 font-sans border-base-300 hover:border-primary"
            >
              Open Dashboard
            </Link>
          </div>
        </FadeIn>

        {/* 4-Step Shopping & Tracking Flow */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WORKFLOW_STEPS.map((item) => (
            <StaggerItem
              key={item.step}
              className="group bg-base-100 border border-base-300 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-lg"
            >
              <div>
                <span className="font-display text-3xl text-primary/70 transition-colors duration-300 group-hover:text-primary">
                  {item.step}
                </span>
                <h3 className="font-display text-xl mt-4 transition-colors duration-300 group-hover:text-primary">
                  {item.title}
                </h3>
                <p className="font-sans text-sm text-base-content/70 mt-2 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* 3 Platform Pillars */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SYSTEM_PILLARS.map((pillar) => (
            <StaggerItem
              key={pillar.title}
              className="group border border-base-300 bg-base-100/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:bg-base-100 hover:shadow-md"
            >
              <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-primary font-medium">
                {pillar.label}
              </p>
              <h3 className="font-display text-lg mt-2">{pillar.title}</h3>
              <p className="font-sans text-xs sm:text-sm text-base-content/65 mt-2 leading-relaxed">
                {pillar.desc}
              </p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
