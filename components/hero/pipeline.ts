/**
 * Shared geometry for the hero "pipeline engine", used by both the static SVG
 * and the WebGL scene so they show the same concept in the same place.
 * Coordinates are normalised: x 0..1 left→right, y 0..1 top→bottom.
 */

export const GATES = [
  { key: "captured", label: "Captured", x: 0.34, count: 42 },
  { key: "qualified", label: "Qualified", x: 0.55, count: 27 },
  { key: "booked", label: "Booked", x: 0.74, count: 11 },
] as const;

export type GateKey = (typeof GATES)[number]["key"];

/** Calendar grid on the right where booked leads settle. */
export const CALENDAR = { x0: 0.8, x1: 0.95, y0: 0.3, y1: 0.7, cols: 4, rows: 5 } as const;

/** Deterministic PRNG so server and client render identical static markup. */
export function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** Calendar slots (normalised centres) that are "booked". */
export function bookedSlots() {
  const { x0, x1, y0, y1, cols, rows } = CALENDAR;
  const booked = new Set([1, 4, 6, 9, 11, 14, 17, 18]);
  const slots: { x: number; y: number; booked: boolean }[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      slots.push({
        x: x0 + ((c + 0.5) / cols) * (x1 - x0),
        y: y0 + ((r + 0.5) / rows) * (y1 - y0),
        booked: booked.has(r * cols + c),
      });
    }
  }
  return slots;
}
