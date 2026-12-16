"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Testimonial } from "@/content/proof";
import { cn } from "@/lib/cn";

/**
 * Testimonials as a horizontal slider: native scroll with snap (touch and
 * trackpad), mouse drag on desktop, and previous/next buttons. Every quote is
 * in the HTML, so nothing is hidden from crawlers or screen readers.
 */
export function TestimonialSlider({ testimonials }: { testimonials: Testimonial[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [dragging, setDragging] = useState(false);

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setAtStart(track.scrollLeft <= 4);
    setAtEnd(track.scrollLeft >= max - 4);
    const first = track.children[0] as HTMLElement | undefined;
    if (first) {
      const step = first.offsetWidth + parseFloat(getComputedStyle(track).columnGap || "0");
      const index = track.scrollLeft >= max - 4 ? testimonials.length - 1 : Math.round(track.scrollLeft / step);
      setCurrent(Math.min(Math.max(index, 0), testimonials.length - 1));
    }
  }, [testimonials.length]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const go = (dir: 1 | -1) => {
    const track = trackRef.current;
    const first = track?.children[0] as HTMLElement | undefined;
    if (!track || !first) return;
    const step = first.offsetWidth + parseFloat(getComputedStyle(track).columnGap || "0");
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  // Mouse drag (touch already scrolls natively).
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let startX = 0;
    let startScroll = 0;
    let down = false;

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      e.preventDefault(); // no text selection while dragging
      down = true;
      startX = e.clientX;
      startScroll = track.scrollLeft;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) setDragging(true);
      track.scrollLeft = startScroll - dx;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      setDragging(false);
    };

    track.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      track.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  const total = String(testimonials.length).padStart(2, "0");

  return (
    <div>
      <ul
        ref={trackRef}
        role="list"
        aria-label="Client testimonials"
        tabIndex={0}
        className={cn(
          "no-scrollbar mt-8 flex gap-6 overflow-x-auto pb-2 lg:gap-10",
          dragging ? "cursor-grabbing select-none snap-none" : "cursor-grab snap-x snap-mandatory"
        )}
      >
        {testimonials.map((t) => (
          <li key={t.name} className="w-[86%] shrink-0 snap-start sm:w-[62%] lg:w-[44%]">
            <figure className="flex h-full flex-col border-l border-ink pl-6">
              <blockquote className="flex-1 text-[18px] leading-[1.55] text-ink lg:text-[20px]">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-base bg-hairline font-mono text-[12px] text-ink"
                >
                  {t.initials}
                </span>
                <span>
                  <span className="block text-[15px] font-medium text-ink">{t.name}</span>
                  <span className="block text-[14px] text-muted">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      {testimonials.length > 1 ? (
        <div className="mt-8 flex items-center justify-between gap-6 border-t border-hairline pt-5">
          <p className="font-mono text-[13px] text-muted" aria-hidden="true">
            <span className="text-ink">{String(current + 1).padStart(2, "0")}</span> / {total}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              disabled={atStart}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-base border border-ink text-ink transition-colors duration-150 hover:bg-ink hover:text-canvas disabled:cursor-default disabled:border-hairline-strong disabled:text-hairline-strong disabled:hover:bg-transparent"
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              disabled={atEnd}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-base border border-ink text-ink transition-colors duration-150 hover:bg-ink hover:text-canvas disabled:cursor-default disabled:border-hairline-strong disabled:text-hairline-strong disabled:hover:bg-transparent"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
