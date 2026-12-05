import { CalendarDays, Package, UserRound } from "lucide-react";
import { Order } from "@/types/admin/adminOrder";

import AdminOrderStatusSelect from "./AdminOrderStatusSelect";
import {
  formatOrderDate,
  formatOrderTime,
  getOrderStatusStyle,
} from "../order.utils";
import { orderStatus } from "@/types/orderStatus";

interface AdminOrderMobileCardProps {
  order: Order;
  isUpdating: boolean;
  hasError: boolean;
  onStatusChange: (orderId: number, status: orderStatus) => void;
}

export default function AdminOrderMobileCard({
  order,
  isUpdating,
  hasError,
  onStatusChange,
}: AdminOrderMobileCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      {/* Order ID & Status */}
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-semibold text-gray-800">Order #{order.id}</h3>

        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${getOrderStatusStyle(
            order.status,
          )}`}
        >
          {order.status}
        </span>
      </div>

      {/* Customer */}
      <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
        <UserRound size={16} className="shrink-0" />
        <span>{order.user?.name ?? "Unknown Customer"}</span>
      </div>

      {/* Date & Time */}
      <div className="mt-3 flex items-center gap-2 text-sm text-gray-500">
        <CalendarDays size={16} className="shrink-0" />
        <span>
          {formatOrderDate(order.createdAt)} ·{" "}
          {formatOrderTime(order.createdAt)}
        </span>
      </div>

      {/* Items & Total */}
      <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Package size={16} />
        {order.items?.length ?? 0} items
        </div>

        <span className="font-semibold text-gray-800">
          {Number(order?.total).toLocaleString()} MMK
        </span>
      </div>

      {/* Update Status */}
      <div className="mt-4 border-t border-gray-100 pt-3">
        <label
          htmlFor={`order-status-${order.id}`}
          className="mb-2 block text-xs font-medium text-gray-500"
        >
          Update Order Status
        </label>

        <AdminOrderStatusSelect
          order={order}
          isUpdating={isUpdating}
          hasError={hasError}
          onStatusChange={onStatusChange}
        />
      </div>
    </div>
  );
}
