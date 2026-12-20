import Link from "next/link";
import { getServerSession } from "@/lib/auth";
import { isAdmin } from "@/lib/roles";
import { getDashboardSummary } from "@/lib/db-service";

export const dynamic = "force-dynamic";

export default async function DashboardOverviewPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await getServerSession();
  if (!session) return null;

  const admin = isAdmin(session.user.role);
  const [summary, resolvedParams] = await Promise.all([
    getDashboardSummary(session.user.id, admin),
    searchParams,
  ]);

  const forbiddenError = resolvedParams.error === "forbidden";

  return (
    <div className="space-y-10">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-primary font-medium">
          {admin ? "Admin Console" : "Customer Account"}
        </p>
        <h1 className="font-display text-3xl mt-1">
          Hello, {session.user.name}
        </h1>
        <p className="font-sans text-sm text-base-content/60 mt-1">
          {admin
            ? "Manage store products, customer orders, and inventory."
            : "Track your orders and manage your account settings."}
        </p>
      </div>

      {forbiddenError && (
        <div role="alert" className="alert alert-warning rounded-none font-sans text-sm">
          <span>
            Access denied: Product management details are restricted to administrators.
          </span>
        </div>
      )}

      {/* Stats Grid */}
      <div
        className={`grid grid-cols-1 sm:grid-cols-2 ${
          summary.isAdmin ? "lg:grid-cols-4" : "lg:grid-cols-3"
        } gap-5`}
      >
        <div className="bg-base-200 border border-base-300 p-6">
          <p className="font-sans text-xs uppercase tracking-wider text-base-content/60">
            {summary.isAdmin ? "Store Orders" : "My Orders"}
          </p>
          <p className="font-display text-3xl mt-2">{summary.totalOrders}</p>
        </div>

        <div className="bg-base-200 border border-base-300 p-6">
          <p className="font-sans text-xs uppercase tracking-wider text-base-content/60">
            Active Orders
          </p>
          <p className="font-display text-3xl mt-2 text-warning">
            {summary.pendingOrders}
          </p>
        </div>

        <div className="bg-base-200 border border-base-300 p-6">
          <p className="font-sans text-xs uppercase tracking-wider text-base-content/60">
            {summary.isAdmin ? "Store Revenue" : "Total Spent"}
          </p>
          <p className="font-display text-3xl mt-2 text-primary">
            ৳{summary.totalAmount.toLocaleString()}
          </p>
        </div>

        {summary.isAdmin && (
          <div className="bg-base-200 border border-base-300 p-6">
            <p className="font-sans text-xs uppercase tracking-wider text-base-content/60">
              Catalog Products
            </p>
            <p className="font-display text-3xl mt-2">
              {summary.inStockProducts}
              <span className="text-base font-sans text-base-content/50">
                {" "}
                / {summary.totalProducts} in stock
              </span>
            </p>
          </div>
        )}
      </div>

      {/* Recent Orders */}
      <div className="bg-base-200 border border-base-300 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-xl">
            {summary.isAdmin ? "Recent Customer Orders" : "Recent Orders"}
          </h2>
          <Link
            href="/dashboard/orders"
            className="font-sans text-sm text-primary hover:underline"
          >
            View all →
          </Link>
        </div>

        {summary.recentOrders.length === 0 ? (
          <div className="text-center py-10">
            <p className="font-sans text-sm text-base-content/60 mb-4">
              {summary.isAdmin
                ? "No customer orders have been placed yet."
                : "You haven't placed any orders yet."}
            </p>
            <Link href="/products" className="btn btn-primary btn-sm rounded-none">
              {summary.isAdmin ? "View Storefront" : "Start Shopping"}
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="table font-sans text-sm">
              <thead>
                <tr className="border-base-300">
                  <th>Order ID</th>
                  {summary.isAdmin && <th>Customer</th>}
                  <th>Date</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {summary.recentOrders.map((order) => (
                  <tr key={order.id} className="border-base-300">
                    <td className="font-mono text-xs">
                      #{order.id.slice(-6).toUpperCase()}
                    </td>
                    {summary.isAdmin && <td>{order.userName}</td>}
                    <td>
                      {new Date(order.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </td>
                    <td>{order.items.reduce((s, i) => s + i.quantity, 0)}</td>
                    <td className="font-medium">৳{order.totalAmount}</td>
                    <td>
                      <span className="badge badge-sm badge-outline capitalize">
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div
        className={`grid grid-cols-1 ${
          summary.isAdmin ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-2"
        } gap-5`}
      >
        {summary.isAdmin && (
          <Link
            href="/dashboard/products"
            className="bg-base-200 border border-base-300 p-6 hover:border-primary transition-colors"
          >
            <h3 className="font-display text-lg">Manage Products</h3>
            <p className="font-sans text-sm text-base-content/60 mt-1">
              Add, edit, toggle stock, or remove listings.
            </p>
          </Link>
        )}
        {summary.isAdmin && (
          <Link
            href="/dashboard/users"
            className="bg-base-200 border border-base-300 p-6 hover:border-primary transition-colors"
          >
            <h3 className="font-display text-lg">
              Manage Users ({summary.usersCount})
            </h3>
            <p className="font-sans text-sm text-base-content/60 mt-1">
              Assign admin or customer roles and manage accounts.
            </p>
          </Link>
        )}
        <Link
          href="/dashboard/orders"
          className="bg-base-200 border border-base-300 p-6 hover:border-primary transition-colors"
        >
          <h3 className="font-display text-lg">
            {summary.isAdmin ? "Manage Orders" : "Track Orders"}
          </h3>
          <p className="font-sans text-sm text-base-content/60 mt-1">
            {summary.isAdmin
              ? "Review customer orders and update fulfillment statuses."
              : "Review order details, shipping addresses, and order status."}
          </p>
        </Link>
        <Link
          href="/dashboard/profile"
          className="bg-base-200 border border-base-300 p-6 hover:border-primary transition-colors"
        >
          <h3 className="font-display text-lg">Profile & Security</h3>
          <p className="font-sans text-sm text-base-content/60 mt-1">
            Update your account name or change your password.
          </p>
        </Link>
      </div>
    </div>
  );
}
