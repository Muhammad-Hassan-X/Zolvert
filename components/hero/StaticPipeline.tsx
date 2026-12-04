import { CALENDAR, GATES, bookedSlots, seeded } from "@/components/hero/pipeline";

const W = 600;
const H = 450;

/** Static frame of the pipeline concept: leads thin out at each gate and settle as booked slots. */
const rand = seeded(7);
const particles = Array.from({ length: 220 }, () => {
  const x = rand();
  // Survival thins out at each gate.
  const passed = GATES.filter((g) => x > g.x).length;
  const keep = [1, 0.62, 0.38, 0.2][passed];
  const y = 0.5 + (rand() - 0.5) * (0.62 - passed * 0.12);
  return { x, y, show: rand() < keep && x < CALENDAR.x0 - 0.02, r: 1 + rand() * 1.4, o: 0.35 + rand() * 0.5 };
}).filter((p) => p.show);

const slots = bookedSlots();

export function StaticPipeline({ activeGate }: { activeGate?: string | null }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      {particles.map((p, i) => (
        <circle
          key={i}
          cx={(p.x * W).toFixed(1)}
          cy={(p.y * H).toFixed(1)}
          r={p.r.toFixed(2)}
          fill="var(--color-on-system)"
          opacity={p.o.toFixed(2)}
        />
      ))}

      {GATES.map((gate) => {
        const x = gate.x * W;
        const on = activeGate === gate.key;
        return (
          <g key={gate.key}>
            <line
              x1={x}
              x2={x}
              y1={H * 0.18}
              y2={H * 0.82}
              stroke={on ? "var(--color-signal)" : "var(--color-on-system-muted)"}
              strokeWidth={on ? 1.5 : 1}
              strokeDasharray="2 5"
              opacity={on ? 1 : 0.6}
            />
          </g>
        );
      })}

      {slots.map((s, i) => {
        const cw = ((CALENDAR.x1 - CALENDAR.x0) / CALENDAR.cols) * W * 0.72;
        const ch = ((CALENDAR.y1 - CALENDAR.y0) / CALENDAR.rows) * H * 0.62;
        return (
          <rect
            key={i}
            x={(s.x * W - cw / 2).toFixed(1)}
            y={(s.y * H - ch / 2).toFixed(1)}
            width={cw.toFixed(1)}
            height={ch.toFixed(1)}
            rx="1.5"
            fill={s.booked ? "var(--color-signal)" : "none"}
            stroke={s.booked ? "none" : "var(--color-on-system-muted)"}
            opacity={s.booked ? (activeGate === "booked" ? 1 : 0.9) : 0.35}
          />
        );
      })}
    </svg>
  );
}
