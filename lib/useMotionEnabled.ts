"use client";

import { useSyncExternalStore } from "react";
import { motionEnabled } from "@/lib/motion";

const subscribe = () => () => {};

/** True on the client when motion is on (no reduced-motion preference). False during SSR. */
export function useMotionEnabled() {
  return useSyncExternalStore(subscribe, motionEnabled, () => false);
}
