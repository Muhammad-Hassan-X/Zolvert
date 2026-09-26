"use client";

import { useEffect } from "react";
import Lenis from "lenis";

const HEADER_OFFSET = -64;

export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      wheelMultiplier: 1,
      syncTouch: false,
      autoResize: true,
      respectReducedMotion: true,
    });

    document.documentElement.style.scrollBehavior = "auto";

    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest?.(
        'a[href^="#"]'
      ) as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.hasAttribute("data-no-smooth")) return;

      const hash = anchor.getAttribute("href");
      if (!hash) return;

      const isTop = hash === "#" || hash === "#top";
      const target = isTop ? null : document.getElementById(hash.slice(1));

      if (isTop || target) {
        event.preventDefault();
        history.replaceState(null, "", hash);
        lenis.scrollTo(isTop ? 0 : (target || 0), {
          offset: isTop ? 0 : HEADER_OFFSET,
          duration: 1.1,
          easing: (t: number) => 1 - Math.pow(1 - t, 3),
        });
      }
    };

    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, []);

  return null;
}