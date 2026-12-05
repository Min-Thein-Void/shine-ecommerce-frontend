"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Dispatch, SetStateAction } from "react";

import { Order } from "@/types/admin/adminOrder";

// Use the same service import paths from your old AdminOrderLists.tsx
import { filterOrder, updateOrderStatus } from "@/services/Order/order.service";

interface UseAdminOrdersProps {
  setOrders: Dispatch<SetStateAction<Order[]>>;
}

export default function useAdminOrders({ setOrders }: UseAdminOrdersProps) {
  const [updatingOrders, setUpdatingOrders] = useState<number[]>([]);
  const [errorOrderId, setErrorOrderId] = useState<number | null>(null);

  const searchParams = useSearchParams();

  const pageFromUrl = Number(searchParams.get("page")) || 1;
  const search = searchParams.get("search") ?? "";

  // Fetch orders
  useEffect(() => {
    const getOrders = async () => {
      try {
        const response = await filterOrder(search, pageFromUrl, 8);
        setOrders(response.orders);
      } catch (error) {
        console.error("Failed to fetch orders:", error);
      }
    };

    getOrders();
  }, [pageFromUrl, search, setOrders]);

  // Update order status
  const updateOrderStatusHandler = async (
    orderId: number,
    status: Order["status"],
  ) => {
    if (updatingOrders.includes(orderId)) return;

    setUpdatingOrders((prev) => [...prev, orderId]);
    setErrorOrderId(null);

    try {
      const updatedOrder = await updateOrderStatus(orderId, status);

      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId ? { ...order, ...updatedOrder } : order,
        ),
      );
    } catch (error) {
      console.error("Update order status error:", error);
      setErrorOrderId(orderId);
    } finally {
      setUpdatingOrders((prev) => prev.filter((id) => id !== orderId));
    }
  };

  return {
    updatingOrders,
    errorOrderId,
    updateOrderStatusHandler,
  };
}
