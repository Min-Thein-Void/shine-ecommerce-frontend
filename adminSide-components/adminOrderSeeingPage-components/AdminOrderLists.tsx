"use client";

import { useState } from "react";
import { Dispatch, SetStateAction } from "react";

import { Order } from "@/types/admin/adminOrder";

import AdminOrderFilterByTags from "./AdminOrderFilterByTags";
import AdminOrderSearchInput from "./AdminOrderSearchInput";

import AdminOrderMobileCard from "./adminOrderLists-components/AdminOrderMobileCard";
import AdminOrderDesktopTable from "./adminOrderLists-components/AdminOrderDesktopTable";
import useAdminOrders from "./hooks/useAdminOrders";

interface AdminOrderListsProps {
  orders: Order[];
  setOrders: Dispatch<SetStateAction<Order[]>>;
}

function AdminOrderLists({ orders, setOrders }: AdminOrderListsProps) {
  const [activeFilter, setActiveFilter] = useState<Order["status"] | "ALL">(
    "ALL",
  );

  const { updatingOrders, errorOrderId, updateOrderStatusHandler } =
    useAdminOrders({ setOrders });

  const filteredOrders =
    activeFilter === "ALL"
      ? orders
      : orders.filter((order) => order.status === activeFilter);
  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">Orders</h2>
          <p className="text-sm text-gray-500">
            Manage and track customer orders
          </p>
        </div>

        <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
          {orders.length} Orders
        </span>
      </div>

      {/* Search & Filters */}
      <div className="space-y-4">
        <AdminOrderSearchInput />

        <AdminOrderFilterByTags
          orders={orders}
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
        />
      </div>

      {/* Mobile Cards */}
      <div className="grid gap-3 lg:hidden">
        {filteredOrders.map((order) => (
          <AdminOrderMobileCard
            key={order.id}
            order={order}
            isUpdating={updatingOrders.includes(order.id)}
            hasError={errorOrderId === order.id}
            onStatusChange={updateOrderStatusHandler}
          />
        ))}
      </div>

      {/* Desktop Table */}
      <AdminOrderDesktopTable
        orders={filteredOrders}
        updatingOrders={updatingOrders}
        errorOrderId={errorOrderId}
        onStatusChange={updateOrderStatusHandler}
      />

      {/* Empty State */}
      {filteredOrders.length === 0 && (
        <div className="rounded-xl border border-dashed border-gray-300 py-12 text-center">
          <p className="font-medium text-gray-600">No orders found</p>
          <p className="mt-1 text-sm text-gray-400">
            Try changing your search or filter
          </p>
        </div>
      )}

      {/* Footer */}
      <div className="text-sm text-gray-500">
        Showing {filteredOrders.length} of {orders.length} orders
      </div>
    </div>
  );
}
export default AdminOrderLists;
