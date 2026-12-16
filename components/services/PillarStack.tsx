"use client";

import { useEffect, useRef, useState } from "react";
import type { Pillar } from "@/lib/site";
import { PillarDiagram } from "@/components/services/PillarDiagram";
import { motionEnabled } from "@/lib/motion";

/** Sticky stacking only where a whole card fits on screen. */
const STACK_QUERY = "(min-width: 1024px) and (min-height: 720px)";

/**
 * Services as stacking cards: on large screens each card sticks below the
 * header and the next one slides up over it, while the covered card eases
 * back. Pure position: sticky plus a transform-only scroll effect, so there
 * is no scroll hijacking and no layout shift. On phones the cards simply
 * follow each other. All content is in the server HTML.
 */
export function PillarStack({ pillars }: { pillars: Pillar[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const [drawn, setDrawn] = useState<boolean[]>(() => pillars.map(() => false));

  // Draw each card's diagram the first time the card is mostly in view.
  useEffect(() => {
    const cards = Array.from(listRef.current?.querySelectorAll<HTMLElement>("[data-card]") ?? []);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const i = Number((entry.target as HTMLElement).dataset.card);
          setDrawn((prev) => (prev[i] ? prev : prev.map((v, j) => (j === i ? true : v))));
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.35 }
    );
    cards.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  // Covered cards ease back as the next card slides over them.
  useEffect(() => {
    const list = listRef.current;
    if (!list || !motionEnabled()) return;
    const media = window.matchMedia(STACK_QUERY);
    const cards = Array.from(list.querySelectorAll<HTMLElement>("[data-card]"));
    const inners = cards.map((c) => c.querySelector<HTMLElement>("[data-card-inner]"));
    let raf = 0;

    const apply = () => {
      raf = 0;
      cards.forEach((card, i) => {
        const inner = inners[i];
        if (!inner) return;
        const next = cards[i + 1];
        if (!media.matches || !next) {
          inner.style.transform = "";
          return;
        }
        const cur = card.getBoundingClientRect();
        const progress = Math.min(Math.max(1 - (next.getBoundingClientRect().top - cur.top) / cur.height, 0), 1);
        inner.style.transform = progress > 0 ? `scale(${(1 - progress * 0.05).toFixed(4)})` : "";
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
      inners.forEach((inner) => inner && (inner.style.transform = ""));
    };
  }, []);

  return (
    <ol ref={listRef} className="mt-16 space-y-6 lg:mt-20 lg:space-y-10">
      {pillars.map((pillar, i) => (
        <li
          key={pillar.slug}
          data-card={i}
          className="[@media(min-width:1024px)_and_(min-height:720px)]:sticky"
          style={{ top: `calc(6.5rem + ${i * 1.25}rem)` }}
        >
          <article
            data-card-inner
            className="grid origin-top grid-cols-12 gap-x-6 gap-y-8 rounded-base border border-hairline-strong bg-canvas p-6 shadow-[0_-12px_32px_-24px_rgba(14,15,12,0.35)] will-change-transform sm:p-8 lg:min-h-[480px] lg:p-12"
          >
            <div className="col-span-12 flex flex-col lg:col-span-7">
              <div className="flex items-baseline justify-between gap-4">
                <p className="display text-[56px] leading-none text-ink lg:text-[72px]">0{i + 1}</p>
                <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-muted">
                  0{i + 1} / 0{pillars.length}
                </p>
              </div>
              <h3 className="display mt-6 text-[30px] text-ink lg:text-[40px]">
                <a
                  href={pillar.href}
                  className="inline-flex min-h-11 items-center underline-offset-[6px] decoration-1 hover:underline focus-visible:underline"
                >
                  {pillar.name}
                </a>
              </h3>
              <p className="mt-2 text-[18px] font-medium text-body">{pillar.outcome}</p>
              <ul className="mt-6 grid gap-x-6 gap-y-2 text-[15px] text-muted sm:grid-cols-2">
                {pillar.deliverables.map((d) => (
                  <li key={d} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-ink" />
                    {d}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <p className="font-mono text-[13px] text-ink">
                  <span className="text-muted">Timeframe · </span>
                  {pillar.timeframe}
                </p>
                <ul className="mt-3 flex flex-wrap gap-x-5 text-[15px]">
                  {[{ label: "Learn more", href: pillar.href }, ...pillar.related].map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="inline-flex min-h-11 items-center gap-1.5 text-ink underline decoration-hairline-strong underline-offset-4 hover:decoration-ink"
                      >
                        {link.label}
                        <span aria-hidden="true">→</span>
                        {link.label === "Learn more" ? <span className="sr-only">: {pillar.name}</span> : null}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="col-span-12 flex flex-col justify-center lg:col-span-5">
              <div
                className="rounded-base border border-hairline bg-surface p-4 lg:p-6"
                data-active={drawn[i] ? "true" : "false"}
              >
                <PillarDiagram kind={pillar.diagram} title={`${pillar.name}: how it connects`} />
              </div>
              <p className="mt-4 font-mono text-[12px] uppercase tracking-[0.08em] text-muted">
                {pillar.name} · how it connects
              </p>
            </div>
          </article>
        </li>
      ))}
    </ol>
  );
}
