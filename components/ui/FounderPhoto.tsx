import Image from "next/image";
import { founder } from "@/lib/site";
import { cn } from "@/lib/cn";

/** Founder photo, or a monogram placeholder until the photo exists (TODO(asset)). */
export function FounderPhoto({ className, sizes = "(min-width: 1024px) 400px, 100vw" }: { className?: string; sizes?: string }) {
  return (
    <div className={cn("relative aspect-[4/5] overflow-hidden rounded-base bg-hairline", className)}>
      {founder.photo ? (
        <Image
          src={founder.photo}
          alt={`${founder.name}, ${founder.role}`}
          fill
          sizes={sizes}
          className="object-cover"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-start justify-end p-5" role="img" aria-label={`${founder.name}, ${founder.role}`}>
          <span aria-hidden="true" className="display text-[clamp(3rem,8vw,5.5rem)] leading-none text-ink/80">
            {founder.initials}
          </span>
        </div>
      )}
    </div>
  );
}
