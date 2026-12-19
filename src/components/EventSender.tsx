"use client";

// Invisible helper on every page: sends any test events still waiting in the
// phone's outbox when the page opens, when the connection comes back, and
// when the page is being hidden or closed. Shows nothing.

import { useEffect } from "react";
import { flushOutbox } from "@/tracking/events";

export default function EventSender() {
  useEffect(() => {
    flushOutbox(); // leftovers from a previous visit or a weak connection
    const onHide = () => {
      if (document.visibilityState === "hidden") flushOutbox();
    };
    const onOnline = () => flushOutbox();
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("online", onOnline);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("online", onOnline);
    };
  }, []);
  return null;
}
