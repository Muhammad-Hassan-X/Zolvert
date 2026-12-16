"use client";

import { useEffect, useRef } from "react";
import { inAnchorJump, motionEnabled } from "@/lib/motion";

/**
 * A stat that rolls into place digit by digit, like an odometer.
 * The HTML holds only the real value ("3.2x"): the 0–9 strips are drawn by CSS
 * pseudo-elements (globals.css, .odo-col), so crawlers and screen readers read
 * the value as written. Without JS or with reduced motion it shows the value.
 */
export function Odometer({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !motionEnabled()) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return; // already visible: no roll

    el.dataset.odo = "armed";
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          if (inAnchorJump()) {
            el.dataset.odo = "done";
            return;
          }
          requestAnimationFrame(() => {
            el.dataset.odo = "rolling";
          });
        }
      },
      { threshold: 0.6 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  let digitIndex = 0;
  return (
    <span ref={ref} className={className ? `odo tabular-nums ${className}` : "odo tabular-nums"}>
      {value.split("").map((ch, i) =>
        /[0-9]/.test(ch) ? (
          <span
            key={i}
            className="odo-col"
            style={{ ["--d" as string]: ch, ["--i" as string]: digitIndex++ }}
          >
            <span className="odo-digit">{ch}</span>
          </span>
        ) : (
          ch
        )
      )}
    </span>
  );
}
