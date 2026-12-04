"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { markAnchorJump, motionEnabled } from "@/lib/motion";

const HEADER_OFFSET = -64;

/**
 * Lenis smooth wheel scrolling, desktop only. Off for touch devices and reduced
 * motion. Never pins or hijacks: inner scroll areas ([data-lenis-prevent]) and the
 * booking iframe keep native scrolling. Anchor links scroll smoothly either way.
 */
export function SmoothScroll() {
  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const lenis =
      motionEnabled() && !coarse
        ? new Lenis({
            autoRaf: true,
            lerp: 0.12,
            wheelMultiplier: 1,
            syncTouch: false,
            autoResize: true,
            // Leave the booking embed and any element marked as an inner scroller alone.
            prevent: (node) =>
              node.closest?.("[data-booking-embed], [data-lenis-prevent]") !== null,
          })
        : null;

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return;
      const anchor = (event.target as HTMLElement | null)?.closest?.(
        'a[href^="#"], a[href^="/#"]'
      ) as HTMLAnchorElement | null;
      if (!anchor || anchor.hasAttribute("data-no-smooth")) return;

      const href = anchor.getAttribute("href");
      if (!href) return;
      // "/#section" links only scroll in place on the homepage; elsewhere they navigate.
      if (href.startsWith("/#") && window.location.pathname !== "/") return;
      const hash = href.startsWith("/") ? href.slice(1) : href;

      const isTop = hash === "#" || hash === "#top";
      const target = isTop ? null : document.getElementById(hash.slice(1));
      if (!isTop && !target) return;

      event.preventDefault();
      markAnchorJump();
      history.pushState(null, "", isTop ? window.location.pathname : hash);

      if (lenis) {
        lenis.scrollTo(isTop ? 0 : (target as HTMLElement), {
          offset: isTop ? 0 : HEADER_OFFSET,
          duration: 1.0,
          easing: (t: number) => 1 - Math.pow(1 - t, 3),
        });
      } else if (isTop) {
        window.scrollTo({ top: 0 });
      } else {
        target?.scrollIntoView();
      }

      // Move focus to the target for keyboard and screen-reader users.
      if (target) {
        if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
    };

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      lenis?.destroy();
    };
  }, []);

  return null;
}
