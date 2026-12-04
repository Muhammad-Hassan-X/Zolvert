"use client";

import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { useEffect, useRef } from "react";
import { inAnchorJump, staggerDelay } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  /** Position in a stagger group (0-based). Groups wrap every 4 items. */
  index?: number;
  /** "block" fades and rises; "words" staggers .reveal-word children (see <Words>). */
  mode?: "block" | "words";
  as?: ElementType;
  className?: string;
} & HTMLAttributes<HTMLElement>;

/**
 * Reveals its content once when it enters the viewport.
 * - Already in view on mount, or reached by an anchor jump: revealed instantly.
 * - Reduced motion / no JS: html[data-motion] is never set, so content is simply visible.
 */
export function Reveal({
  children,
  index = 0,
  mode = "block",
  as: Tag = "div",
  className,
  style,
  ...props
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reveal = (instant: boolean) => {
      if (instant) el.setAttribute("data-instant", "");
      el.setAttribute("data-revealed", "");
    };

    const rect = el.getBoundingClientRect();
    const inViewNow = rect.top < window.innerHeight && rect.bottom > 0;
    if (inViewNow || inAnchorJump() || !("IntersectionObserver" in window)) {
      reveal(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          reveal(inAnchorJump());
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const delay = staggerDelay(index);

  return (
    <Tag
      ref={ref}
      data-reveal={mode}
      className={className}
      style={delay ? { ...style, ["--reveal-delay" as string]: `${delay}ms` } : style}
      {...props}
    >
      {children}
    </Tag>
  );
}

/** Splits a heading into words for the word-by-word reveal (40 ms stagger). */
export function Words({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <span key={i}>
          <span className="reveal-word" style={{ ["--word-i" as string]: i }}>
            {word}
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}
