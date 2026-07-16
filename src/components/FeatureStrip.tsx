import { FaTruckFast } from "react-icons/fa6";
import { BiSupport } from "react-icons/bi";
import { MdOutlineAssignmentReturn } from "react-icons/md";
import { HiOutlineArrowRight } from "react-icons/hi";

const features = [
  {
    title: "Free Shipping",
    desc: "Free delivery on all orders over ৳2000",
    icon: FaTruckFast,
  },
  {
    title: "24/7 Customer Support",
    desc: "Friendly assistance whenever you need it",
    icon: BiSupport,
  },
  {
    title: "Easy Returns",
    desc: "7-day hassle-free return policy",
    icon: MdOutlineAssignmentReturn,
  },
];

export default function FeatureStrip() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map(({ title, desc, icon: Icon }) => (
          <div
            key={title}
            className="group relative overflow-hidden rounded-3xl border border-base-300 bg-base-100 p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-primary/30"
          >
            {/* Background Glow */}
            <div className="absolute -top-8 -right-8 h-28 w-28 rounded-full bg-primary/10 blur-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            <div className="relative z-10">
              {/* Icon */}
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary text-3xl transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:scale-110">
                <Icon />
              </div>

              {/* Title */}
              <h3 className="mt-6 font-display text-2xl font-semibold">
                {title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-base-content/70 leading-relaxed">
                {desc}
              </p>

              {/* Hover Button */}
              <button className="mt-6 flex items-center gap-2 text-primary font-medium opacity-0 transition-all duration-300 group-hover:opacity-100">
                Learn More
                <HiOutlineArrowRight className="transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
