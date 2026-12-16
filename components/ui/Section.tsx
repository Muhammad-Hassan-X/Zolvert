import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { Reveal, Words } from "@/components/ui/Reveal";
import { Scramble } from "@/components/ui/Scramble";

type Tone = "paper" | "white" | "system";

const toneClasses: Record<Tone, string> = {
  paper: "bg-canvas text-body",
  white: "bg-surface text-body",
  system: "system-band on-system",
};

/** Standard section shell: 72px vertical padding on mobile, 128px on desktop. */
export function Section({
  tone = "paper",
  className,
  children,
  ...props
}: HTMLAttributes<HTMLElement> & { tone?: Tone }) {
  return (
    <section
      className={cn("border-t border-hairline py-[72px] lg:py-32", toneClasses[tone], tone === "system" && "border-system-line", className)}
      {...props}
    >
      <Container>{children}</Container>
    </section>
  );
}

/** Mono section label, e.g. "02 / Services". */
export function SectionLabel({
  number,
  children,
  tone = "paper",
  className,
}: {
  number: string;
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "font-mono text-[13px] uppercase tracking-[0.08em]",
        tone === "system" ? "text-on-system-muted" : "text-muted",
        className
      )}
    >
      <span className={tone === "system" ? "text-on-system" : "text-ink"}>{number}</span>
      <span aria-hidden="true"> / </span>
      <span className="sr-only"> — </span>
      {typeof children === "string" ? <Scramble text={children} /> : children}
    </p>
  );
}

/**
 * Left-aligned editorial header on a 12-column grid:
 * label + heading in columns 1–7, supporting copy in columns 8–12.
 */
export function SectionHeader({
  number,
  label,
  title,
  intro,
  tone = "paper",
  as: Heading = "h2",
  className,
}: {
  number: string;
  label: string;
  title: string;
  intro?: ReactNode;
  tone?: Tone;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={cn("grid grid-cols-12 gap-x-6 gap-y-6", className)}>
      <div className="col-span-12 lg:col-span-7">
        <SectionLabel number={number} tone={tone}>
          {label}
        </SectionLabel>
        <Reveal mode="words" as={Heading} className={cn(
          "display mt-5 text-balance text-[2.25rem] sm:text-5xl lg:text-[3.5rem]",
          tone === "system" ? "text-on-system" : "text-ink"
        )}>
          <Words text={title} />
        </Reveal>
      </div>
      {intro ? (
        <Reveal
          index={1}
          className={cn(
            "col-span-12 self-end lg:col-span-5 lg:col-start-8",
            tone === "system" ? "text-on-system-muted" : "text-muted"
          )}
        >
          <div className="max-w-md">{intro}</div>
        </Reveal>
      ) : null}
    </div>
  );
}
