/**
 * Shared motion system. One easing curve, three durations.
 * CSS lives in app/globals.css; this module holds the numbers and the
 * runtime rules (reduced motion, anchor jumps) used by client components.
 */

export const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export const DURATION = {
  hover: 150,
  ui: 300,
  reveal: 600,
} as const;

/** Delay between items in a stagger group, and the most items one group may stagger. */
export const STAGGER_MS = 80;
export const MAX_STAGGER_GROUP = 4;

/** Delay for item `index` in a stagger group (wraps every MAX_STAGGER_GROUP items). */
export const staggerDelay = (index: number) => (index % MAX_STAGGER_GROUP) * STAGGER_MS;

/** Inline script for <head>: turns motion on only when the user hasn't asked for less. */
export const MOTION_BOOT_SCRIPT = `try{if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.motion="on"}}catch(e){}`;

export function motionEnabled(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.dataset.motion === "on";
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/*
 * Anchor jumps. When a section is reached by a nav-link jump, everything the
 * jump scrolls past or lands on is revealed instantly, so grids never appear
 * half-empty while their stagger plays.
 */
let instantUntil = 0;
const ANCHOR_JUMP_WINDOW_MS = 1600;

export function markAnchorJump() {
  instantUntil = performance.now() + ANCHOR_JUMP_WINDOW_MS;
}

export function inAnchorJump(): boolean {
  return typeof performance !== "undefined" && performance.now() < instantUntil;
}

if (typeof window !== "undefined") {
  window.addEventListener("hashchange", markAnchorJump);
  // Loaded with a hash: the browser jumps straight there.
  if (window.location.hash) markAnchorJump();
}
