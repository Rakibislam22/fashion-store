"use server";

import { revalidatePath } from "next/cache";
import { getServerSession } from "@/lib/auth";
import { isAdmin } from "@/lib/roles";
import { createOrder, updateOrderStatus } from "@/lib/db-service";
import type { OrderItem, OrderStatus, ShippingAddress } from "@/types/order";

export async function placeOrderAction(input: {
  items: OrderItem[];
  shippingAddress: ShippingAddress;
}) {
  const session = await getServerSession();
  if (!session) {
    return { error: "Please sign in to place an order." };
  }

  if (!input.items || input.items.length === 0) {
    return { error: "Your cart is empty." };
  }

  const { fullName, phone, address, city } = input.shippingAddress;
  if (!fullName.trim() || !phone.trim() || !address.trim() || !city.trim()) {
    return { error: "Please fill in all shipping address fields." };
  }

  try {
    const order = await createOrder({
      userId: session.user.id,
      userEmail: session.user.email,
      userName: session.user.name,
      items: input.items,
      shippingAddress: {
        fullName: fullName.trim(),
        phone: phone.trim(),
        address: address.trim(),
        city: city.trim(),
      },
    });

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/orders");
    return { order };
  } catch (error) {
    console.error("Failed to place order:", error);
    return {
      error: "Failed to place order. Please check your database connection.",
    };
  }
}

export async function updateOrderStatusAction(
  orderId: string,
  status: OrderStatus
) {
  const session = await getServerSession();
  if (!session) {
    return { error: "Unauthorized" };
  }

  const admin = isAdmin(session.user.role);

  // Customers may only cancel their own orders; only admins can set fulfillment statuses
  if (!admin && status !== "cancelled") {
    return { error: "Forbidden: Only admins can update order fulfillment status." };
  }

  try {
    const updated = await updateOrderStatus({
      orderId,
      status,
      userId: admin ? undefined : session.user.id,
    });
    if (!updated) {
      return { error: "Order not found." };
    }
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/orders");
    return { order: updated };
  } catch (error) {
    console.error("Failed to update order status:", error);
    return { error: "Failed to update order status." };
  }
}
