"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { GateKey } from "@/components/hero/pipeline";
import { motionEnabled } from "@/lib/motion";

const PipelineCanvas = dynamic(() => import("@/components/hero/PipelineCanvas"), {
  ssr: false,
  loading: () => null,
});

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!c.getContext("webgl");
  } catch {
    return false;
  }
}

/**
 * Mounts the WebGL scene only on desktop-width viewports (≥ 768px), with motion
 * allowed and WebGL available — and only after the page has loaded and the
 * browser is idle, so it never competes with first paint. Otherwise no canvas
 * is mounted and the static SVG remains.
 */
export function HeroScene({
  activeGate,
  onReady,
}: {
  activeGate: GateKey | null;
  onReady: () => void;
}) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!motionEnabled()) return;
    if (!window.matchMedia("(min-width: 768px)").matches) return;

    let cancelled = false;
    let idleId: number | undefined;
    let timeoutId: number | undefined;
    const start = () => {
      const go = () => {
        if (!cancelled && webglAvailable()) setEnabled(true);
      };
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(go, { timeout: 2000 });
      } else {
        timeoutId = globalThis.setTimeout(go, 300) as unknown as number;
      }
    };

    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", start);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, []);

  return enabled ? <PipelineCanvas activeGate={activeGate} onReady={onReady} /> : null;
}
