import Image from "next/image";
import Link from "next/link";
import { getServerSession } from "@/lib/auth";
import { isAdmin } from "@/lib/roles";
import { getAllOrders, getUserOrders } from "@/lib/db-service";
import OrderActionsClient from "@/components/OrderActionsClient";
import OrderStatusTracker from "@/components/OrderStatusTracker";

export const dynamic = "force-dynamic";

export default async function DashboardOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ placed?: string }>;
}) {
  const session = await getServerSession();
  if (!session) return null;

  const admin = isAdmin(session.user.role);

  const [orders, resolvedParams] = await Promise.all([
    admin ? getAllOrders() : getUserOrders(session.user.id),
    searchParams,
  ]);

  const justPlaced = resolvedParams.placed === "1";

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-primary font-medium">
            {admin ? "Store Fulfillment" : "Order History"}
          </p>
          <h1 className="font-display text-3xl mt-1">
            {admin ? "All Customer Orders" : "My Orders"}
          </h1>
        </div>
        <Link href="/products" className="btn btn-primary btn-sm rounded-none">
          Continue Shopping
        </Link>
      </div>

      {justPlaced && (
        <div role="alert" className="alert alert-success rounded-none font-sans text-sm">
          <span>Your order has been placed successfully!</span>
        </div>
      )}

      {orders.length === 0 ? (
        <div className="bg-base-200 border border-base-300 p-12 text-center">
          <h2 className="font-display text-xl mb-2">No orders yet</h2>
          <p className="font-sans text-sm text-base-content/60 mb-6">
            Add items to your cart and complete checkout to see orders here.
          </p>
          <Link href="/products" className="btn btn-primary rounded-none">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-base-200 border border-base-300 p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-base-300 pb-4">
                <div>
                  <p className="font-mono text-xs text-base-content/60">
                    Order #{order.id.slice(-8).toUpperCase()}
                    {admin && (
                      <span className="ml-2 font-sans text-base-content/80">
                        · {order.userName} ({order.userEmail})
                      </span>
                    )}
                  </p>
                  <p className="font-sans text-sm text-base-content/70 mt-0.5">
                    Placed on{" "}
                    {new Date(order.createdAt).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`badge rounded-none capitalize ${
                      order.status === "cancelled"
                        ? "badge-error"
                        : order.status === "delivered"
                        ? "badge-success"
                        : "badge-primary"
                    }`}
                  >
                    {order.status}
                  </span>
                  <OrderActionsClient
                    orderId={order.id}
                    currentStatus={order.status}
                    isAdmin={admin}
                  />
                </div>
              </div>

              {/* Step-by-step Order Tracking */}
              <OrderStatusTracker
                status={order.status}
                updatedAt={order.updatedAt}
              />

              <div className="space-y-3">
                {order.items.map((item, idx) => (
                  <div
                    key={`${order.id}-${item.productId}-${idx}`}
                    className="flex items-center gap-4"
                  >
                    <div className="relative w-14 h-18 bg-base-300 flex-shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-sans text-sm font-medium truncate">
                        {item.name}
                      </p>
                      <p className="font-sans text-xs text-base-content/60">
                        {item.selectedColor} / {item.selectedSize} × {item.quantity}
                      </p>
                    </div>
                    <p className="font-sans text-sm font-medium">
                      ৳{item.price * item.quantity}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-base-300 pt-4 font-sans text-sm">
                <div className="text-base-content/70 text-xs">
                  Shipping to:{" "}
                  <span className="font-medium text-base-content">
                    {order.shippingAddress.fullName}
                  </span>{" "}
                  — {order.shippingAddress.address}, {order.shippingAddress.city} (
                  {order.shippingAddress.phone})
                </div>
                <div className="font-semibold text-base">
                  Total: <span className="text-primary">৳{order.totalAmount}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
