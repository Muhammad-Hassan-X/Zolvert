"use client";

import { useEffect, useRef, useState } from "react";
import { inAnchorJump, motionEnabled } from "@/lib/motion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*+";
const DURATION_MS = 700;

/**
 * Short text that settles from random glyphs into its real letters, once, when
 * it scrolls into view. Meant for mono labels only (fixed-width, so nothing
 * shifts). The server HTML holds the real text; the scramble only runs after
 * hydration and lasts under a second. Without motion it simply shows the text.
 */
export function Scramble({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    const el = ref.current;
    if (!el || !motionEnabled()) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return; // already on screen

    let raf = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / DURATION_MS, 1);
        // Letters lock in from left to right.
        const locked = Math.floor(t * text.length);
        setDisplay(
          text
            .split("")
            .map((ch, i) =>
              i < locked || ch === " " ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
            )
            .join("")
        );
        if (t < 1) raf = requestAnimationFrame(tick);
        else setDisplay(text);
      };
      raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          if (!inAnchorJump()) run();
        }
      },
      { threshold: 1 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [text]);

  // One span, so the server HTML is exactly the label text (no duplicate copy).
  return <span ref={ref}>{display}</span>;
}
