"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Horizontal carousel: native scroll with snap (touch and trackpad), mouse
 * drag on desktop, previous/next buttons and a "01 / 04" counter.
 * Every slide is in the server HTML, so crawlers and screen readers get all
 * of it; the carousel only changes what is in view.
 */
export function Carousel({
  label,
  itemClassName,
  className,
  tone = "paper",
  children,
}: {
  /** Accessible name for the list, e.g. "Client testimonials". */
  label: string;
  /** Width classes for each slide. */
  itemClassName: string;
  className?: string;
  tone?: "paper" | "system";
  children: ReactNode;
}) {
  const slides = Children.toArray(children);
  const trackRef = useRef<HTMLUListElement>(null);
  const draggedRef = useRef(false);
  const [current, setCurrent] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [dragging, setDragging] = useState(false);

  const stepSize = (track: HTMLElement) => {
    const first = track.children[0] as HTMLElement | undefined;
    if (!first) return 0;
    return first.offsetWidth + parseFloat(getComputedStyle(track).columnGap || "0");
  };

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    const end = track.scrollLeft >= max - 4;
    setAtStart(track.scrollLeft <= 4);
    setAtEnd(end);
    const step = stepSize(track);
    if (step > 0) {
      const index = end ? slides.length - 1 : Math.round(track.scrollLeft / step);
      setCurrent(Math.min(Math.max(index, 0), slides.length - 1));
    }
  }, [slides.length]);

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

  // Mouse drag (touch already scrolls natively). A drag never counts as a click.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let startX = 0;
    let startScroll = 0;
    let down = false;

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      // Leave form fields and open dialogs (e.g. a case-study drawer) alone.
      if ((e.target as HTMLElement).closest("input, textarea, select, dialog")) return;
      e.preventDefault(); // no text selection while dragging
      down = true;
      draggedRef.current = false;
      startX = e.clientX;
      startScroll = track.scrollLeft;
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5 && !draggedRef.current) {
        draggedRef.current = true;
        setDragging(true);
      }
      if (draggedRef.current) track.scrollLeft = startScroll - dx;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      setDragging(false);
    };
    const onClick = (e: MouseEvent) => {
      if (draggedRef.current) {
        e.preventDefault();
        e.stopPropagation();
        draggedRef.current = false;
      }
    };

    track.addEventListener("pointerdown", onDown);
    track.addEventListener("click", onClick, true);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      track.removeEventListener("pointerdown", onDown);
      track.removeEventListener("click", onClick, true);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: dir * stepSize(track), behavior: "smooth" });
  };

  const onSystem = tone === "system";
  const buttonClass = cn(
    "flex h-11 w-11 items-center justify-center rounded-base border transition-colors duration-150 disabled:cursor-default",
    onSystem
      ? "border-on-system text-on-system hover:bg-on-system hover:text-system disabled:border-system-line disabled:text-on-system-muted disabled:hover:bg-transparent disabled:hover:text-on-system-muted"
      : "border-ink text-ink hover:bg-ink hover:text-canvas disabled:border-hairline-strong disabled:text-hairline-strong disabled:hover:bg-transparent disabled:hover:text-hairline-strong"
  );

  return (
    <div className={className}>
      <ul
        ref={trackRef}
        aria-label={label}
        tabIndex={0}
        className={cn(
          "no-scrollbar flex gap-5 overflow-x-auto pb-2 lg:gap-6",
          dragging ? "cursor-grabbing select-none snap-none" : "cursor-grab snap-x snap-mandatory"
        )}
      >
        {slides.map((slide, i) => (
          <li key={i} className={cn("shrink-0 snap-start", itemClassName)}>
            {slide}
          </li>
        ))}
      </ul>

      {slides.length > 1 ? (
        <div
          className={cn(
            "mt-8 flex items-center justify-between gap-6 border-t pt-5",
            onSystem ? "border-system-line" : "border-hairline"
          )}
        >
          <p className={cn("font-mono text-[13px]", onSystem ? "text-on-system-muted" : "text-muted")} aria-hidden="true">
            <span className={onSystem ? "text-on-system" : "text-ink"}>{String(current + 1).padStart(2, "0")}</span> /{" "}
            {String(slides.length).padStart(2, "0")}
          </p>
          <div className="flex gap-2">
            <button type="button" onClick={() => go(-1)} disabled={atStart} aria-label="Previous" className={buttonClass}>
              <span aria-hidden="true">←</span>
            </button>
            <button type="button" onClick={() => go(1)} disabled={atEnd} aria-label="Next" className={buttonClass}>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
