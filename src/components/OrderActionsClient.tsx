"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateOrderStatusAction } from "@/app/actions/orders";
import type { OrderStatus } from "@/types/order";

const ALL_STATUSES: OrderStatus[] = [
  "pending",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

export default function OrderActionsClient({
  orderId,
  currentStatus,
  isAdmin = false,
}: {
  orderId: string;
  currentStatus: OrderStatus;
  isAdmin?: boolean;
}) {
  const router = useRouter();
  const [isUpdating, setIsUpdating] = useState(false);

  const handleStatusChange = async (newStatus: OrderStatus) => {
    setIsUpdating(true);
    await updateOrderStatusAction(orderId, newStatus);
    setIsUpdating(false);
    router.refresh();
  };

  if (isAdmin) {
    return (
      <select
        value={currentStatus}
        disabled={isUpdating}
        onChange={(e) => handleStatusChange(e.target.value as OrderStatus)}
        className="select select-bordered select-xs rounded-none bg-base-100 capitalize"
        aria-label="Update order status"
      >
        {ALL_STATUSES.map((status) => (
          <option key={status} value={status} className="capitalize">
            {status}
          </option>
        ))}
      </select>
    );
  }

  if (currentStatus !== "pending") {
    return null;
  }

  return (
    <button
      onClick={() => handleStatusChange("cancelled")}
      disabled={isUpdating}
      className="btn btn-outline btn-error btn-xs rounded-none"
    >
      {isUpdating ? "..." : "Cancel Order"}
    </button>
  );
}
