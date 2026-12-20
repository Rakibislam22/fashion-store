import { requireRole } from "@/lib/auth";
import { getProducts } from "@/lib/db-service";
import DashboardProductsClient from "@/components/DashboardProductsClient";

export const dynamic = "force-dynamic";

export default async function DashboardProductsPage() {
  // Server-side RBAC: customers cannot access product management
  await requireRole(["admin"]);

  const products = await getProducts();

  return <DashboardProductsClient products={products} />;
}
