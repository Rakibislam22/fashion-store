import { FaStar } from "react-icons/fa";
import { FadeIn, StaggerContainer, StaggerItem } from "./MotionPrimitives";

const testimonials = [
  {
    id: 1,
    quote:
      "The quality of the fabric is outstanding, and the fit is perfect. I've received so many compliments. This has become my go-to store for elegant and timeless pieces.",
    name: "Ayesha Khan",
    location: "Dhaka, Bangladesh",
    rating: 5,
  },
  {
    id: 2,
    quote:
      "I was impressed with the fast shipping and excellent customer service. The dress I ordered exceeded my expectations. It's rare to find a brand that delivers on both style and quality.",
    name: "Rohan Ahmed",
    location: "Chittagong, Bangladesh",
    rating: 5,
  },
  {
    id: 3,
    quote:
      "From casual wear to formal attire, I've built a versatile wardrobe from this store. The collections are always on-trend yet classic. Highly recommended for any fashion enthusiast.",
    name: "Fatima Chowdhury",
    location: "Sylhet, Bangladesh",
    rating: 4,
  },
];

export default function Testimonials() {
  return (
    <section className="bg-base-100">
      <div className="max-w-7xl mx-auto px-6 py-20">
        {/* Section Header */}
        <FadeIn className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-primary font-sans font-medium mb-2">
            Community Voices
          </p>
          <h2 className="font-display text-3xl md:text-4xl">
            What Our Customers Say
          </h2>
          <p className="mt-3 font-sans text-sm text-base-content/60">
            Real stories from our valued community across Bangladesh.
          </p>
        </FadeIn>

        {/* Testimonials Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <StaggerItem
              key={testimonial.id}
              className="group bg-base-200/70 border border-base-300 p-8 flex flex-col transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-lg"
            >
              {/* Star Rating */}
              <div className="flex gap-1 text-primary mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FaStar
                    key={i}
                    className={
                      i < testimonial.rating
                        ? "text-primary"
                        : "text-base-content/20"
                    }
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="font-sans text-sm text-base-content/80 leading-relaxed flex-grow">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="mt-6 pt-4 border-t border-base-300 flex items-center justify-between">
                <div>
                  <p className="font-sans text-sm font-semibold text-base-content">
                    {testimonial.name}
                  </p>
                  <p className="font-sans text-xs text-base-content/60">
                    {testimonial.location}
                  </p>
                </div>
                <span className="badge badge-xs badge-outline rounded-none text-base-content/60">
                  Verified
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
