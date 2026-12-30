"use client";

import { useEffect } from "react";
import { socket } from "@/lib/socket";

export default function NotificationListener() {
  useEffect(() => {
    console.log("NotificationListener mounted");

    const handleConnect = () => {
      console.log("Socket connected:", socket.id);
    };

    const handleNotification = (notification: unknown) => {
      console.log("New Notification:", notification);
    };

    const handleConnectError = (error: Error) => {
      console.log("Socket error:", error.message);
    };

    socket.on("connect", handleConnect);
    socket.on("notification", handleNotification);
    socket.on("connect_error", handleConnectError);

    // Already connected ဖြစ်နေရင်လည်း စစ်မယ်
    if (socket.connected) {
      console.log("Socket is already connected:", socket.id);
    }

    return () => {
      console.log("NotificationListener unmounted");

      socket.off("connect", handleConnect);
      socket.off("notification", handleNotification);
      socket.off("connect_error", handleConnectError);
    };
  }, []);

  return null;
}