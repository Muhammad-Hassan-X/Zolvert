import Image from "next/image";
import { cn } from "@/lib/cn";

export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Image
        src={tone === "dark" ? "/zolvert-mark.png" : "/zolvert-mark-white.png"}
        alt=""
        width={28}
        height={28}
        className="h-7 w-7"
        aria-hidden="true"
      />
      <span
        className={cn(
          "text-[18px] font-semibold tracking-[-0.02em]",
          tone === "dark" ? "text-ink" : "text-on-dark"
        )}
      >
        Zolvert
      </span>
    </span>
  );
}