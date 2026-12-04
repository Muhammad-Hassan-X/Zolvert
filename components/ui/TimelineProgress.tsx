"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { motionEnabled } from "@/lib/motion";

/**
 * Progress line for the timeline. Where CSS scroll-driven animations are
 * supported (animation-timeline: view()) the CSS in globals.css drives it.
 * Elsewhere an IntersectionObserver grows it once when it comes into view.
 * No pinning, no scroll hijacking.
 */
export function TimelineProgress({ axis, className }: { axis: "x" | "y"; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !motionEnabled()) return;
    if (CSS.supports("animation-timeline: view()")) return;

    el.style.setProperty("--progress", "0");
    el.style.transition = "transform 1200ms cubic-bezier(0.22, 1, 0.36, 1)";
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.style.setProperty("--progress", "1");
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("bg-ink", axis === "x" ? "timeline-progress" : "timeline-progress-y", className)}
    />
  );
}
