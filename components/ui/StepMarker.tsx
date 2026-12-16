"use client";

import { useEffect, useRef } from "react";
import { motionEnabled } from "@/lib/motion";

/**
 * Square marker on the process timeline. It fills with ink once the reader
 * scrolls it past the lower third of the screen, a beat after the one before
 * it (CSS: .step-marker in globals.css). Decorative only.
 */
export function StepMarker({ index }: { index: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wrap = ref.current;
    if (!wrap || !motionEnabled()) return;
    const observer = new IntersectionObserver(
      (entries) => {
        // Also counts a fast scroll that jumps the marker straight past the zone.
        if (entries.some((e) => e.isIntersecting || e.boundingClientRect.top < (e.rootBounds?.top ?? 0))) {
          wrap.setAttribute("data-reached", "");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -35% 0px" }
    );
    observer.observe(wrap);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} aria-hidden="true" className="absolute left-0 top-0 h-[15px] w-[15px]">
      <span
        className="step-marker absolute inset-0 border border-ink bg-canvas"
        style={{ ["--step-i" as string]: index }}
      />
    </span>
  );
}
