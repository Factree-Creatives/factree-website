"use client";

import { useSyncExternalStore } from "react";

const fmt = new Intl.DateTimeFormat("en-SG", { timeZone: "Asia/Singapore", hour: "2-digit", minute: "2-digit", hour12: true });

function subscribe(cb: () => void) {
  const t = setInterval(cb, 15_000);
  return () => clearInterval(t);
}

/** Live Singapore time. Empty on the server so there is no hydration mismatch. */
export default function Clock() {
  const now = useSyncExternalStore(
    subscribe,
    () => fmt.format(new Date()).toUpperCase(),
    () => "",
  );
  return <span suppressHydrationWarning>{now || "\u00a0"}</span>;
}
