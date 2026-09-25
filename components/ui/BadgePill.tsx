import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Tone = "default" | "orange" | "pink" | "violet" | "emerald" | "success" | "dark";

const toneClasses: Record<Tone, string> = {
  default: "bg-surface-card text-ink",
  orange: "bg-badge-orange/15 text-ink",
  pink: "bg-badge-pink/15 text-ink",
  violet: "bg-badge-violet/15 text-ink",
  emerald: "bg-badge-emerald/15 text-ink",
  success: "bg-success/15 text-ink",
  dark: "bg-surface-dark text-on-dark",
};

export function BadgePill({
  tone = "default",
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: Tone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-medium leading-5",
        toneClasses[tone],
        className
      )}
      {...props}
    />
  );
}