
"use client";

import { Loader2 } from "lucide-react";
import { Order } from "@/types/admin/adminOrder";
import { orderStatus } from "@/types/orderStatus";

interface AdminOrderStatusSelectProps {
  order: Order;
  isUpdating: boolean;
  hasError: boolean;
  onStatusChange: (orderId: number, status: orderStatus) => void;
}

export default function AdminOrderStatusSelect({
  order,
  isUpdating,
  hasError,
  onStatusChange,
}: AdminOrderStatusSelectProps) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2">
        <select
          id={`order-status-${order.id}`}
          value={order.status}
          disabled={isUpdating}
          onChange={(e) =>
            onStatusChange(
              order.id,
              e.target.value as orderStatus
            )
          }
          className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none transition focus:border-blue-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <option value="PENDING">Pending</option>
          <option value="CONFIRMED">Confirmed</option>
          <option value="SHIPPED">Shipped</option>
          <option value="DELIVERED">Delivered</option>
          <option value="CANCELLED">Cancelled</option>
        </select>

        {isUpdating && (
          <Loader2
            size={17}
            className="shrink-0 animate-spin text-blue-500"
          />
        )}
      </div>

      {hasError && (
        <p className="text-xs text-red-500">
          Failed to update status. Please try again.
        </p>
      )}
    </div>
  );
}
