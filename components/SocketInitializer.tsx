"use client";

import { useEffect } from "react";
import { initSocketListeners } from "@/lib/socket_listeners";

export function SocketInitializer() {
  useEffect(() => {
    console.log("Initializing socket listeners.");
    initSocketListeners();
  }, []);

  return null;
}
