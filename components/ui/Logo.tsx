import Image from "next/image";
import { cn } from "@/lib/cn";

const WORDMARK = "Zolvert".split("");

const LETTER_DELAY = 200;
const LETTER_STAGGER = 60;

export function Logo({
  tone = "dark",
  className,
  animated = true,
  interactive = true,
}: {
  tone?: "dark" | "light";
  className?: string;
  animated?: boolean;
  interactive?: boolean;
}) {
  return (
    <span
      className={cn("inline-flex items-center gap-2.5", interactive && "group", className)}
    >
      <span
        className={cn(
          "h-7 w-7",
          animated && "logo-mark",
          interactive &&
            "transition-transform duration-500 ease-out group-hover:-rotate-3 group-hover:scale-105"
        )}
      >
        <Image
          src={tone === "dark" ? "/zolvert-mark.png" : "/zolvert-mark-white.png"}
          alt="Zolvert logo"
          width={28}
          height={28}
          className="h-7 w-7"
          aria-hidden="true"
        />
      </span>
      <span
        className={cn(
          "inline-flex font-display text-[19px] font-semibold tracking-[-0.02em]",
          tone === "dark" ? "text-ink" : "text-on-system"
        )}
      >
        {WORDMARK.map((letter, i) => (
          <span
            key={i}
            className={cn("inline-block", animated && "logo-letter")}
            style={
              animated ? { animationDelay: `${LETTER_DELAY + i * LETTER_STAGGER}ms` } : undefined
            }
          >
            {letter}
          </span>
        ))}
      </span>
    </span>
  );
}