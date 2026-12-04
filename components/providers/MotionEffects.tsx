"use client";

import { useEffect } from "react";
import { motionEnabled } from "@/lib/motion";

const MAX_PULL_PX = 6;

/**
 * Magnetic pull on primary buttons ([data-magnetic]): at most 6px, desktop
 * fine pointers only, never under reduced motion. One delegated listener.
 */
export function MotionEffects() {
  useEffect(() => {
    if (!motionEnabled()) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let active: HTMLElement | null = null;

    const release = () => {
      if (!active) return;
      active.style.transform = "";
      active = null;
    };

    const onMove = (event: PointerEvent) => {
      const target = (event.target as HTMLElement | null)?.closest?.("[data-magnetic]") as HTMLElement | null;
      if (target !== active) release();
      if (!target) return;
      active = target;
      const rect = target.getBoundingClientRect();
      const dx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const dy = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      target.style.transform = `translate(${(dx * MAX_PULL_PX).toFixed(1)}px, ${(dy * MAX_PULL_PX * 0.6).toFixed(1)}px)`;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", release);
    window.addEventListener("blur", release);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", release);
      window.removeEventListener("blur", release);
      release();
    };
  }, []);

  return null;
}
