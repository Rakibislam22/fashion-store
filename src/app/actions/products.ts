"use server";

import { revalidatePath } from "next/cache";
import { getServerSession } from "@/lib/auth";
import { isAdmin } from "@/lib/roles";
import {
  createProduct,
  deleteProduct,
  updateProduct,
} from "@/lib/db-service";

async function requireAdminSession() {
  const session = await getServerSession();
  if (!session) {
    return { error: "Unauthorized: Please sign in." as const, session: null };
  }
  if (!isAdmin(session.user.role)) {
    return {
      error: "Forbidden: Only admins can manage products." as const,
      session: null,
    };
  }
  return { error: null, session };
}

export async function createProductAction(formData: FormData) {
  const auth = await requireAdminSession();
  if (auth.error) return { error: auth.error };

  const name = String(formData.get("name") || "").trim();
  const category = String(formData.get("category") || "").trim();
  const price = Number(formData.get("price"));
  const image = String(formData.get("image") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const colorsRaw = String(formData.get("colors") || "");
  const sizesRaw = String(formData.get("sizes") || "");
  const inStock =
    formData.get("inStock") === "on" || formData.get("inStock") === "true";

  if (
    !name ||
    !category ||
    !Number.isFinite(price) ||
    price <= 0 ||
    !image ||
    !description
  ) {
    return {
      error:
        "Please provide valid name, category, price, image URL, and description.",
    };
  }

  const colors = colorsRaw
    .split(",")
    .map((c) => c.trim())
    .filter(Boolean);
  const sizes = sizesRaw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  try {
    const product = await createProduct({
      name,
      category,
      price,
      image,
      rating: 4.5,
      colors: colors.length > 0 ? colors : ["Black", "White"],
      sizes: sizes.length > 0 ? sizes : ["M", "L", "XL"],
      inStock,
      description,
    });

    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/products");
    return { product };
  } catch (error) {
    console.error("Failed to create product:", error);
    return { error: "Failed to create product." };
  }
}

export async function updateProductAction(id: number, formData: FormData) {
  const auth = await requireAdminSession();
  if (auth.error) return { error: auth.error };

  const name = String(formData.get("name") || "").trim();
  const category = String(formData.get("category") || "").trim();
  const price = Number(formData.get("price"));
  const image = String(formData.get("image") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const colorsRaw = String(formData.get("colors") || "");
  const sizesRaw = String(formData.get("sizes") || "");
  const inStock =
    formData.get("inStock") === "on" || formData.get("inStock") === "true";

  if (
    !name ||
    !category ||
    !Number.isFinite(price) ||
    price <= 0 ||
    !image ||
    !description
  ) {
    return {
      error:
        "Please provide valid name, category, price, image URL, and description.",
    };
  }

  const colors = colorsRaw
    .split(",")
    .map((c) => c.trim())
    .filter(Boolean);
  const sizes = sizesRaw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  try {
    const product = await updateProduct(id, {
      name,
      category,
      price,
      image,
      colors: colors.length > 0 ? colors : ["Black", "White"],
      sizes: sizes.length > 0 ? sizes : ["M", "L", "XL"],
      inStock,
      description,
    });

    if (!product) return { error: "Product not found." };

    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath(`/products/${id}`);
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/products");
    return { product };
  } catch (error) {
    console.error("Failed to update product:", error);
    return { error: "Failed to update product." };
  }
}

export async function toggleProductStockAction(id: number, inStock: boolean) {
  const auth = await requireAdminSession();
  if (auth.error) return { error: auth.error };

  try {
    const product = await updateProduct(id, { inStock });
    if (!product) return { error: "Product not found." };
    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath(`/products/${id}`);
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/products");
    return { product };
  } catch (error) {
    console.error("Failed to update stock:", error);
    return { error: "Failed to update stock status." };
  }
}

export async function deleteProductAction(id: number) {
  const auth = await requireAdminSession();
  if (auth.error) return { error: auth.error };

  try {
    const deleted = await deleteProduct(id);
    if (!deleted) return { error: "Product not found." };
    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/products");
    return { success: true };
  } catch (error) {
    console.error("Failed to delete product:", error);
    return { error: "Failed to delete product." };
  }
}
