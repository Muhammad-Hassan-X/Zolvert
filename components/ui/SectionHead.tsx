import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function SectionHead({
  eyebrow,
  title,
  description,
  align = "center",
  className,
  as: Heading = "h2",
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" ? "mx-auto text-center" : "text-left", className)}>
      {eyebrow ? <div className="mb-4">{eyebrow}</div> : null}
      <Heading className="mt-0 text-ink">{title}</Heading>
      {description ? (
        <p className={cn("mt-4 text-[17px] leading-relaxed text-muted", align === "center" && "mx-auto")}>
          {description}
        </p>
      ) : null}
    </div>
  );
}