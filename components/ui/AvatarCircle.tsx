import { cn } from "@/lib/cn";

type Tone = "orange" | "pink" | "violet" | "emerald";

const toneClasses: Record<Tone, string> = {
  orange: "bg-badge-orange/25 text-ink",
  pink: "bg-badge-pink/25 text-ink",
  violet: "bg-badge-violet/25 text-ink",
  emerald: "bg-badge-emerald/25 text-ink",
};

export function AvatarCircle({
  initials,
  tone,
  className,
}: {
  initials: string;
  tone: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-9 w-9 select-none items-center justify-center rounded-full text-[13px] font-medium",
        toneClasses[tone],
        className
      )}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}