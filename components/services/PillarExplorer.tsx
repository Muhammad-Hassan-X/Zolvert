"use client";

import { useEffect, useRef, useState } from "react";
import type { Pillar } from "@/lib/site";
import { cn } from "@/lib/cn";
import { PillarDiagram } from "@/components/services/PillarDiagram";

/**
 * Split layout: pillar list on the left; on desktop a sticky diagram on the right
 * follows hover/focus. On mobile each pillar shows its own diagram inline, so no
 * interaction is needed to see it.
 */
export function PillarExplorer({ pillars }: { pillars: Pillar[] }) {
  const [active, setActive] = useState(0);
  const [drawn, setDrawn] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // Draw the first diagram when the section scrolls into view.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // While scrolling, the pillar crossing the middle of the viewport becomes active.
  useEffect(() => {
    const items = Array.from(rootRef.current?.querySelectorAll<HTMLElement>("[data-pillar]") ?? []);
    if (items.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.pillar));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className="mt-16 grid grid-cols-12 gap-x-6 lg:mt-20">
      <ol className="col-span-12 border-t border-ink lg:col-span-7">
        {pillars.map((pillar, i) => {
          return (
            <li
              key={pillar.slug}
              data-pillar={i}
              onMouseEnter={() => setActive(i)}
              onFocusCapture={() => setActive(i)}
              className="border-b border-hairline"
            >
              <article className="grid grid-cols-12 gap-x-6 gap-y-4 py-8 lg:py-10">
                <p className="col-span-12 font-mono text-[13px] text-muted sm:col-span-2">
                  0{i + 1}
                </p>
                <div className="col-span-12 sm:col-span-10">
                  <h3 className="display text-[28px] text-ink lg:text-[34px]">
                    <a
                      href={`/services/${pillar.slug}`}
                      className="inline-flex min-h-11 items-center underline-offset-[6px] decoration-1 hover:underline focus-visible:underline"
                    >
                      {pillar.name}
                    </a>
                  </h3>
                  <p className="mt-2 text-[18px] font-medium text-body">{pillar.outcome}</p>
                  <ul className="mt-5 grid gap-x-6 gap-y-2 text-[15px] text-muted sm:grid-cols-2">
                    {pillar.deliverables.map((d) => (
                      <li key={d} className="flex gap-2.5">
                        <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-ink" />
                        {d}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 font-mono text-[13px] text-ink">
                    <span className="text-muted">Timeframe · </span>
                    {pillar.timeframe}
                  </p>
                  {/* Mobile: inline diagram. */}
                  <div className="mt-8 max-w-sm lg:hidden" data-active={drawn ? "true" : "false"}>
                    <PillarDiagram kind={pillar.diagram} title={`${pillar.name}: how it connects`} />
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ol>

      {/* Desktop: one sticky diagram that follows the active pillar. */}
      <div className="hidden lg:col-span-4 lg:col-start-9 lg:block" aria-hidden="true">
        <div className="sticky top-28">
          <div className="relative aspect-[4/3]">
            {pillars.map((pillar, i) => (
              <div
                key={pillar.slug}
                data-active={drawn && active === i ? "true" : "false"}
                className={cn(
                  "absolute inset-0 transition-opacity duration-300 ease-brand",
                  active === i ? "opacity-100" : "opacity-0"
                )}
              >
                <PillarDiagram kind={pillar.diagram} title={pillar.name} />
              </div>
            ))}
          </div>
          <p className="mt-4 font-mono text-[12px] uppercase tracking-[0.08em] text-muted">
            {pillars[active].name} · how it connects
          </p>
        </div>
      </div>
    </div>
  );
}
