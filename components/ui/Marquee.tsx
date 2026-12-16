"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { motionEnabled } from "@/lib/motion";

/**
 * Endless horizontal strip. The server HTML holds the list once; in the
 * browser a hidden copy is appended so the loop is seamless (CSS: .marquee).
 * Without motion it is a single row that can be scrolled sideways.
 * Hover pauses it.
 */
export function Marquee({ children, label }: { children: ReactNode; label: string }) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !motionEnabled()) return;
    const original = track.firstElementChild as HTMLElement | null;
    if (!original) return;
    const copy = original.cloneNode(true) as HTMLElement;
    copy.setAttribute("aria-hidden", "true");
    copy.removeAttribute("aria-label");
    track.appendChild(copy);
    track.dataset.running = "";
    return () => {
      copy.remove();
      delete track.dataset.running;
    };
  }, []);

  return (
    <div className="marquee no-scrollbar overflow-x-auto" aria-label={label} role="region">
      <div ref={trackRef} className="marquee-track flex w-max">
        {children}
      </div>
    </div>
  );
}
