"use client";

import { useCallback, useState } from "react";
import { cn } from "@/lib/cn";
import { GATES, type GateKey } from "@/components/hero/pipeline";
import { StaticPipeline } from "@/components/hero/StaticPipeline";
import { HeroScene } from "@/components/hero/HeroScene";

const total = GATES.reduce((sum, g) => sum + g.count, 0);

/**
 * Right side of the hero: the pipeline engine (WebGL on capable desktops, static
 * SVG otherwise) with gate labels, and the pipeline card overlapping its lower edge.
 * Hovering or focusing a gate highlights it in the scene and in the card.
 */
export function HeroVisual() {
  const [activeGate, setActiveGate] = useState<GateKey | null>(null);
  const [sceneReady, setSceneReady] = useState(false);
  const onSceneReady = useCallback(() => setSceneReady(true), []);

  return (
    <div className="relative pb-32 lg:pb-40">
      <figure
        className="system-band relative aspect-[4/3] overflow-hidden rounded-panel"
        aria-labelledby="hero-scene-caption"
      >
        {/* Static frame stays until the WebGL scene has drawn (or forever on mobile / reduced motion). */}
        <div className={cn("absolute inset-0 transition-opacity duration-500", sceneReady ? "opacity-0" : "opacity-100")}>
          <StaticPipeline activeGate={activeGate} />
        </div>
        <HeroScene activeGate={activeGate} onReady={onSceneReady} />

        {/* Gate labels (HTML so they are keyboard-focusable and readable). */}
        <ul className="absolute inset-x-0 top-4 flex" aria-label="Pipeline stages">
          {GATES.map((gate) => (
            <li
              key={gate.key}
              className="absolute -translate-x-1/2"
              style={{ left: `${gate.x * 100}%` }}
            >
              <button
                type="button"
                aria-pressed={activeGate === gate.key}
                onMouseEnter={() => setActiveGate(gate.key)}
                onMouseLeave={() => setActiveGate(null)}
                onFocus={() => setActiveGate(gate.key)}
                onBlur={() => setActiveGate(null)}
                onClick={() => setActiveGate((g) => (g === gate.key ? null : gate.key))}
                className={cn(
                  "flex min-h-11 items-center rounded-base px-2 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors duration-150 sm:text-[12px]",
                  activeGate === gate.key ? "text-signal" : "text-on-system-muted hover:text-on-system"
                )}
              >
                {gate.label}
              </button>
            </li>
          ))}
        </ul>

        <figcaption id="hero-scene-caption" className="sr-only">
          Illustration: leads enter from the left, pass through three stages (captured, qualified,
          booked) and thin out at each one; the leads that remain settle as booked slots in a calendar.
        </figcaption>
      </figure>

      {/* Pipeline card: overlaps the scene's lower-left edge instead of covering it. */}
      <div className="absolute bottom-0 left-4 w-[min(320px,calc(100%-2rem))] rounded-panel border border-hairline bg-surface/90 p-5 shadow-[0_12px_40px_-12px_rgba(14,15,12,0.25)] backdrop-blur-md sm:left-6 lg:left-0 xl:-left-6">
        <div className="flex items-baseline justify-between gap-3">
          <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-muted">Lead pipeline</p>
          <p className="flex items-center gap-1.5 font-mono text-[12px] text-ink">
            <span aria-hidden="true" className="signal-pulse h-1.5 w-1.5 rounded-full bg-ink" />
            Example week
          </p>
        </div>
        <p className="display mt-2 text-[28px] text-ink">{total} leads</p>
        <ul className="mt-4 space-y-3">
          {GATES.map((gate) => {
            const on = activeGate === gate.key;
            return (
              <li key={gate.key}>
                <div className="flex items-center justify-between text-[14px]">
                  <span className={on ? "font-medium text-ink" : "text-muted"}>{gate.label}</span>
                  <span className="font-mono text-ink tabular-nums">{gate.count}</span>
                </div>
                <div aria-hidden="true" className="mt-1.5 h-1 bg-hairline">
                  <div
                    className={cn(
                      "h-full transition-colors duration-150",
                      gate.key === "booked" ? "bg-ink" : on ? "bg-ink" : "bg-hairline-strong"
                    )}
                    style={{ width: `${(gate.count / GATES[0].count) * 100}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
