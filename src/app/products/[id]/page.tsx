import ProductDetailsClient from "@/components/ProductDetailsClient";
import { getProductById } from "@/lib/db-service";

export const dynamic = "force-dynamic";

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const numericId = Number(id);
  const product = Number.isFinite(numericId)
    ? await getProductById(numericId)
    : null;

  return <ProductDetailsClient product={product} />;
}
