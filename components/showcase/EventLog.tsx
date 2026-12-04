"use client";

import { useEffect, useRef, useState } from "react";
import type { LogEvent } from "@/lib/site";
import { cn } from "@/lib/cn";
import { useMotionEnabled } from "@/lib/useMotionEnabled";

const CYCLE_MS = 2500;
const VISIBLE_ROWS = 4;
const INITIAL_AGES = [0, 8, 23, 41];

type Row = LogEvent & { id: number; bornAt: number };
type Column = { name: string; events: LogEvent[] };

function initialRows(column: Column): Row[] {
  return column.events.slice(0, VISIBLE_ROWS).map((e, i) => ({ ...e, id: i, bornAt: -INITIAL_AGES[i] }));
}

function age(seconds: number) {
  if (seconds < 2) return "now";
  if (seconds < 60) return `${Math.round(seconds)}s`;
  return `${Math.floor(seconds / 60)}m`;
}

/**
 * Three live-looking event logs (example events). A new row arrives in one
 * column every 2.5 s, round-robin. Pauses off-screen, when the tab is hidden,
 * under reduced motion, or when the visitor presses Pause.
 */
export function EventLog({ columns, tools }: { columns: Column[]; tools: readonly string[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [rows, setRows] = useState<Row[][]>(() => columns.map(initialRows));
  const [clock, setClock] = useState(0); // seconds since start
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [userPaused, setUserPaused] = useState(false);
  const [running, setRunning] = useState(false);
  const canAnimate = useMotionEnabled();
  const cursor = useRef(columns.map(() => VISIBLE_ROWS));
  const turn = useRef(0);
  const nextId = useRef(100);
  const clockRef = useRef(0);


  // Run only while on screen and the tab is visible.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || !canAnimate) return;
    let onScreen = false;
    const update = () => setRunning(onScreen && document.visibilityState === "visible");
    const observer = new IntersectionObserver((entries) => {
      onScreen = entries.some((e) => e.isIntersecting);
      update();
    });
    observer.observe(el);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [canAnimate]);

  useEffect(() => {
    if (!running || userPaused) return;
    const id = window.setInterval(() => {
      const c = turn.current % columns.length;
      turn.current += 1;
      const events = columns[c].events;
      const event = events[cursor.current[c] % events.length];
      cursor.current[c] += 1;
      clockRef.current += CYCLE_MS / 1000;
      const now = clockRef.current;
      const row: Row = { ...event, id: nextId.current++, bornAt: now };
      setClock(now);
      setRows((prev) => prev.map((col, i) => (i === c ? [row, ...col].slice(0, VISIBLE_ROWS) : col)));
      setActiveTool(event.tool);
    }, CYCLE_MS);
    return () => window.clearInterval(id);
  }, [running, userPaused, columns]);

  return (
    <div ref={rootRef} className="mt-16 lg:mt-20">
      <div className="flex items-center justify-between gap-4 border-b border-system-line pb-4">
        <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-on-system-muted">
          Example events · not live client data
        </p>
        {canAnimate ? (
          <button
            type="button"
            onClick={() => setUserPaused((p) => !p)}
            aria-pressed={userPaused}
            className="inline-flex min-h-11 items-center gap-2 rounded-base px-2 font-mono text-[12px] uppercase tracking-[0.08em] text-on-system hover:text-signal"
          >
            {userPaused ? "Play" : "Pause"}
            <span className="sr-only"> the example event feed</span>
          </button>
        ) : null}
      </div>

      <div className="grid gap-px bg-system-line md:grid-cols-3">
        {columns.map((column, c) => (
          <section key={column.name} className="bg-system p-5 lg:p-6" aria-label={`${column.name} events`}>
            <h3 className="flex items-center gap-2 font-mono text-[13px] uppercase tracking-[0.08em] text-on-system">
              <span aria-hidden="true" className="signal-pulse h-1.5 w-1.5 rounded-full bg-signal" />
              {column.name}
            </h3>
            <ol className="mt-5 min-h-[208px] space-y-0" role="log" aria-live="off">
              {rows[c].map((row) => (
                <li
                  key={row.id}
                  className={cn(
                    "flex items-start justify-between gap-3 border-t border-system-line py-3 font-mono text-[13px] leading-snug",
                    row.id >= 100 && "log-in"
                  )}
                >
                  <span className="min-w-0 text-on-system">
                    <StateMark state={row.state} />
                    {row.text}
                    <span className="block pl-4 text-[11px] text-on-system-muted">{row.tool}</span>
                  </span>
                  <span className="shrink-0 text-[11px] text-on-system-muted tabular-nums">
                    {age(clock - row.bornAt)}
                  </span>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>

      <div className="mt-10">
        <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-on-system-muted">Integrations in use</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {tools.map((tool) => {
            const on = activeTool === tool;
            return (
              <li
                key={tool}
                className={cn(
                  "rounded-base border px-3 py-1.5 font-mono text-[12px] transition-colors duration-300",
                  on ? "border-signal text-signal" : "border-system-line text-on-system-muted"
                )}
              >
                {tool}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function StateMark({ state }: { state: LogEvent["state"] }) {
  if (state === "booked") {
    return (
      <span className="mr-2 inline-block bg-signal px-1 text-[10px] uppercase text-on-signal" aria-label="Booked">
        bkd
      </span>
    );
  }
  return (
    <span
      aria-hidden="true"
      className={cn(
        "mr-2.5 inline-block h-1.5 w-1.5 -translate-y-px rounded-full",
        state === "live" ? "bg-signal" : "bg-on-system-muted"
      )}
    />
  );
}
