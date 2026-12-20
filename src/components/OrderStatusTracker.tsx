import type { OrderStatus } from "@/types/order";

const TRACKING_STEPS: { key: Exclude<OrderStatus, "cancelled">; label: string }[] = [
  { key: "pending", label: "Order Placed" },
  { key: "processing", label: "Processing" },
  { key: "shipped", label: "Shipped" },
  { key: "delivered", label: "Delivered" },
];

export default function OrderStatusTracker({
  status,
  updatedAt,
}: {
  status: OrderStatus;
  updatedAt?: string;
}) {
  if (status === "cancelled") {
    return (
      <div className="bg-error/10 border border-error/30 px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-error inline-block" />
          <span className="font-sans text-xs font-medium text-error uppercase tracking-wider">
            Order Cancelled
          </span>
        </div>
        {updatedAt && (
          <span className="font-sans text-xs text-base-content/60">
            Updated{" "}
            {new Date(updatedAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}
          </span>
        )}
      </div>
    );
  }

  const currentIndex = TRACKING_STEPS.findIndex((step) => step.key === status);

  return (
    <div className="py-3">
      <ul className="steps steps-vertical sm:steps-horizontal w-full font-sans text-xs">
        {TRACKING_STEPS.map((step, index) => {
          const isCompleted = index <= currentIndex;
          const isCurrent = index === currentIndex;

          return (
            <li
              key={step.key}
              data-content={isCompleted ? "✓" : String(index + 1)}
              className={`step ${
                isCompleted ? "step-primary text-base-content font-medium" : "text-base-content/50"
              }`}
            >
              <span className={isCurrent ? "text-primary font-semibold" : ""}>
                {step.label}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
