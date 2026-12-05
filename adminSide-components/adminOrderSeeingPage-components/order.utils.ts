import { Order } from "@/types/admin/adminOrder";

export const getOrderStatusStyle = (status: Order["status"]) => {
  const styles: Record<Order["status"], string> = {
    PENDING: "bg-amber-50 text-amber-700 ring-amber-600/20",
    CONFIRMED: "bg-blue-50 text-blue-700 ring-blue-600/20",
    SHIPPED: "bg-violet-50 text-violet-700 ring-violet-600/20",
    DELIVERED: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
    CANCELLED: "bg-red-50 text-red-700 ring-red-700/20",
  };

  return styles[status];
};

export const formatOrderDate = (date: string | Date) => {
  return new Date(date).toLocaleDateString();
};

export const formatOrderTime = (date: string | Date) => {
  return new Date(date).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
};