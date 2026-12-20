import { FaTruckFast } from "react-icons/fa6";
import { BiSupport } from "react-icons/bi";
import { MdOutlineAssignmentReturn } from "react-icons/md";
import { HiOutlineShieldCheck } from "react-icons/hi";
import { StaggerContainer, StaggerItem } from "./MotionPrimitives";

const features = [
  {
    title: "Complimentary Shipping",
    desc: "Free nationwide delivery on all orders over ৳2,000.",
    icon: FaTruckFast,
  },
  {
    title: "Authentic Craftsmanship",
    desc: "Carefully sourced fabrics inspected for lasting comfort.",
    icon: HiOutlineShieldCheck,
  },
  {
    title: "7-Day Easy Returns",
    desc: "Hassle-free exchanges and returns within 7 days.",
    icon: MdOutlineAssignmentReturn,
  },
  {
    title: "Dedicated Support",
    desc: "Responsive customer care whenever you need assistance.",
    icon: BiSupport,
  },
];

export default function FeatureStrip() {
  return (
    <section className="border-b border-base-300 bg-base-200/50">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map(({ title, desc, icon: Icon }) => (
            <StaggerItem key={title} className="group flex items-start gap-4 p-3 -m-3 transition-colors duration-300 hover:bg-base-100/70">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-base-300 bg-base-100 text-primary text-xl transition-all duration-300 group-hover:bg-primary group-hover:text-primary-content group-hover:border-primary group-hover:scale-105">
                <Icon />
              </div>
              <div>
                <h3 className="font-display text-base font-semibold transition-colors duration-300 group-hover:text-primary">
                  {title}
                </h3>
                <p className="mt-1 font-sans text-xs text-base-content/65 leading-relaxed">
                  {desc}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
