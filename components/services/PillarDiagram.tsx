import type { Pillar } from "@/lib/site";

type Node = { x: number; y: number; label: string; end?: boolean };
type Diagram = { nodes: Node[]; paths: string[] };

const diagrams: Record<Pillar["diagram"], Diagram> = {
  acquire: {
    nodes: [
      { x: 70, y: 60, label: "Meta Ads" },
      { x: 70, y: 150, label: "Outbound" },
      { x: 70, y: 240, label: "Landing page" },
      { x: 220, y: 150, label: "Offer" },
      { x: 340, y: 150, label: "Leads", end: true },
    ],
    paths: [
      "M118 60 C170 60 170 150 196 150",
      "M118 150 L196 150",
      "M118 240 C170 240 170 150 196 150",
      "M244 150 L312 150",
    ],
  },
  convert: {
    nodes: [
      { x: 60, y: 150, label: "Lead" },
      { x: 180, y: 150, label: "AI score" },
      { x: 330, y: 80, label: "Calendar", end: true },
      { x: 330, y: 220, label: "Nurture" },
    ],
    paths: [
      "M86 150 L150 150",
      "M210 150 C260 150 260 80 296 80",
      "M210 150 C260 150 260 220 296 220",
    ],
  },
  operate: {
    nodes: [
      { x: 200, y: 50, label: "Calendar" },
      { x: 90, y: 150, label: "CRM" },
      { x: 310, y: 150, label: "Reports", end: true },
      { x: 200, y: 250, label: "Inbox" },
    ],
    paths: [
      "M172 58 C120 70 96 100 92 128",
      "M172 242 C120 230 96 200 92 172",
      "M118 140 C180 112 240 112 282 140",
      "M282 160 C240 188 180 188 118 160",
    ],
  },
};

/**
 * Inline SVG diagram for a service pillar. Paths draw in (stroke-dashoffset)
 * when an ancestor has data-active="true"; without motion they are fully drawn.
 */
export function PillarDiagram({ kind, title }: { kind: Pillar["diagram"]; title: string }) {
  const d = diagrams[kind];
  return (
    <svg viewBox="0 0 400 300" className="h-auto w-full" role="img" aria-label={title}>
      {d.paths.map((path, i) => (
        <path
          key={path}
          d={path}
          pathLength={1}
          className="draw-path"
          style={{ ["--draw-i" as string]: i }}
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth="1.25"
        />
      ))}
      {d.nodes.map((n) => (
        <g key={n.label}>
          <rect
            x={n.x - 46}
            y={n.y - 16}
            width="92"
            height="32"
            rx="2"
            fill={n.end ? "var(--color-ink)" : "var(--color-surface)"}
            stroke="var(--color-ink)"
            strokeWidth="1"
          />
          {n.end ? <circle cx={n.x - 32} cy={n.y} r="3.5" fill="var(--color-signal)" /> : null}
          <text
            x={n.end ? n.x + 6 : n.x}
            y={n.y + 4}
            textAnchor="middle"
            className="font-mono"
            fontSize="11"
            fill={n.end ? "var(--color-canvas)" : "var(--color-ink)"}
          >
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
