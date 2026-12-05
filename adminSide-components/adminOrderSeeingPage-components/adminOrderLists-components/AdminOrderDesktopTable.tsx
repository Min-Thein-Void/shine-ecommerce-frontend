import { Order } from "@/types/admin/adminOrder";

import AdminOrderStatusSelect from "./AdminOrderStatusSelect";
import {
  formatOrderDate,
  formatOrderTime,
  getOrderStatusStyle,
} from "../order.utils";
import { orderStatus } from "@/types/orderStatus";

interface AdminOrderDesktopTableProps {
  orders: Order[];
  updatingOrders: number[];
  errorOrderId: number | null;
  onStatusChange: (orderId: number, status: orderStatus) => void;
}

export default function AdminOrderDesktopTable({
  orders,
  updatingOrders,
  errorOrderId,
  onStatusChange,
}: AdminOrderDesktopTableProps) {
  return (
    <div className="hidden overflow-x-auto rounded-xl border border-gray-200 bg-white lg:block">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th className="px-5 py-4">Order</th>
            <th className="px-5 py-4">Customer</th>
            <th className="px-5 py-4">Date</th>
            <th className="px-5 py-4">Items</th>
            <th className="px-5 py-4">Total</th>
            <th className="px-5 py-4">Status</th>
            <th className="px-5 py-4">Update Status</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {orders.map((order) => (
            <tr key={order.id} className="transition hover:bg-gray-50/70">
              <td className="whitespace-nowrap px-5 py-4 font-medium text-gray-800">
                #{order.id}
              </td>

              <td className="px-5 py-4 text-gray-600">
                {order.user?.name ?? "Unknown Customer"}
              </td>

              <td className="whitespace-nowrap px-5 py-4 text-gray-500">
                <div>{formatOrderDate(order.createdAt)}</div>
                <div className="text-xs">
                  {formatOrderTime(order.createdAt)}
                </div>
              </td>

              <td className="px-5 py-4 text-gray-600">
                {order.items?.length ?? 0}
              </td>

              <td className="whitespace-nowrap px-5 py-4 font-medium text-gray-800">
                {Number(order.total).toLocaleString()} MMK
              </td>

              <td className="px-5 py-4">
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${getOrderStatusStyle(
                    order.status,
                  )}`}
                >
                  {order.status}
                </span>
              </td>

              <td className="min-w-52 px-5 py-4">
                <AdminOrderStatusSelect
                  order={order}
                  isUpdating={updatingOrders.includes(order.id)}
                  hasError={errorOrderId === order.id}
                  onStatusChange={onStatusChange}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
