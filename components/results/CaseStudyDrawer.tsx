"use client";

import { useRef } from "react";
import type { CaseStudy } from "@/content/proof";
import { Icon } from "@/components/ui/icons";

/**
 * Case-study row that opens a native <dialog> drawer (focus is trapped and
 * restored by the browser; Esc closes). Right-hand drawer on desktop,
 * bottom sheet on mobile.
 */
export function CaseStudyDrawer({
  study,
  index,
  total,
  variant = "row",
}: {
  study: CaseStudy;
  index: number;
  total?: number;
  /** "row": list row. "card": large carousel card. */
  variant?: "row" | "card";
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = `case-${study.slug}-title`;

  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  return (
    <>
      {variant === "card" ? (
        <button
          type="button"
          onClick={open}
          aria-haspopup="dialog"
          className="group flex h-full w-full flex-col rounded-base border border-hairline-strong bg-surface p-6 text-left transition-colors duration-150 hover:border-ink lg:min-h-[420px] lg:p-10"
        >
          <span className="flex w-full items-center justify-between font-mono text-[12px] uppercase tracking-[0.08em] text-muted">
            <span>{study.industry}</span>
            <span>
              0{index + 1}
              {total ? ` / 0${total}` : ""}
            </span>
          </span>
          <span className="display mt-10 block text-[clamp(3.5rem,8vw,6.5rem)] leading-none text-ink">
            {study.metricValue}
          </span>
          <span className="mt-3 block text-[17px] text-body">{study.metricLabel}</span>
          <span className="mt-8 block max-w-md text-[15px] text-muted">{study.problem}</span>
          <span className="mt-auto flex w-full items-end justify-between gap-4 pt-10">
            <span className="display text-[28px] text-ink">{study.company}</span>
            <span className="inline-flex min-h-11 items-center gap-2 text-[15px] text-ink">
              <span className="underline-offset-4 group-hover:underline">Read the case</span>
              <Icon name="arrow-right" className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </span>
          </span>
        </button>
      ) : (
        <button
          type="button"
          onClick={open}
          aria-haspopup="dialog"
          className="group grid w-full grid-cols-12 items-baseline gap-x-6 gap-y-2 border-b border-hairline py-7 text-left transition-colors duration-150 hover:bg-surface/60 lg:py-8"
        >
          <span className="col-span-12 font-mono text-[13px] text-muted sm:col-span-1">0{index + 1}</span>
          <span className="col-span-12 sm:col-span-4">
            <span className="display block text-[26px] text-ink">{study.company}</span>
            <span className="mt-1 block text-[14px] text-muted">{study.industry}</span>
          </span>
          <span className="col-span-12 sm:col-span-5">
            <span className="display block text-[34px] text-ink">{study.metricValue}</span>
            <span className="block text-[15px] text-body">{study.metricLabel}</span>
          </span>
          <span className="col-span-12 inline-flex min-h-11 items-center gap-2 text-[15px] text-ink sm:col-span-2 sm:justify-end">
            <span className="underline-offset-4 group-hover:underline">Read the case</span>
            <Icon name="arrow-right" className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </span>
        </button>
      )}

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        data-lenis-prevent
        onClick={(e) => {
          // Clicking the backdrop (the dialog element itself) closes it.
          if (e.target === e.currentTarget) close();
        }}
        className="m-0 mt-auto max-h-[92svh] w-full max-w-none overflow-y-auto bg-canvas p-0 text-body backdrop:bg-ink/50 sm:ml-auto sm:mt-0 sm:h-full sm:max-h-none sm:w-[min(560px,100%)]"
      >
        <div className="flex min-h-full flex-col p-6 sm:p-10">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-muted">Case study · {study.industry}</p>
              <h3 id={titleId} className="display mt-3 text-[36px] text-ink">
                {study.company}
              </h3>
            </div>
            <button
              type="button"
              onClick={close}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-base border border-hairline-strong text-ink hover:border-ink"
            >
              <Icon name="close" className="h-5 w-5" />
              <span className="sr-only">Close</span>
            </button>
          </div>

          <dl className="mt-8 grid grid-cols-2 border-y border-hairline">
            {study.metrics.map((m, i) => (
              <div key={m.label} className={i > 0 ? "border-l border-hairline py-5 pl-5" : "py-5 pr-5"}>
                <dt className="sr-only">{m.label}</dt>
                <dd>
                  <span className="display block text-[30px] text-ink">{m.value}</span>
                  <span className="mt-1 block text-[14px] text-muted">{m.label}</span>
                </dd>
              </div>
            ))}
          </dl>

          <h4 className="mt-8 font-mono text-[12px] uppercase tracking-[0.08em] text-ink">The problem</h4>
          <p className="mt-2">{study.problem}</p>

          <h4 className="mt-8 font-mono text-[12px] uppercase tracking-[0.08em] text-ink">The system we built</h4>
          <ol className="mt-4 flex flex-wrap items-center gap-y-3" aria-label="System steps">
            {study.system.map((step, i) => (
              <li key={step} className="flex items-center">
                <span
                  className={
                    i === study.system.length - 1
                      ? "flex items-center gap-1.5 rounded-base bg-ink px-2.5 py-1.5 font-mono text-[12px] text-canvas"
                      : "rounded-base border border-ink px-2.5 py-1.5 font-mono text-[12px] text-ink"
                  }
                >
                  {i === study.system.length - 1 ? (
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-signal" />
                  ) : null}
                  {step}
                </span>
                {i < study.system.length - 1 ? (
                  <span aria-hidden="true" className="mx-1.5 h-px w-5 bg-ink" />
                ) : null}
              </li>
            ))}
          </ol>
          <p className="mt-4">{study.built}</p>

          {study.quote ? (
            <blockquote className="mt-10 border-l-2 border-ink pl-5">
              <p className="display text-[22px] leading-snug text-ink">&ldquo;{study.quote}&rdquo;</p>
              <footer className="mt-3 text-[14px] text-muted">{study.company} team</footer>
            </blockquote>
          ) : null}

          <div className="mt-auto pt-10">
            <a
              href={`/case-studies/${study.slug}`}
              className="inline-flex min-h-11 items-center gap-2 text-[15px] text-ink underline-offset-4 hover:underline"
            >
              Open as a page <Icon name="arrow-right" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
