import type { Testimonial } from "@/content/proof";
import { Carousel } from "@/components/ui/Carousel";

/** Testimonials in the shared carousel. Every quote stays in the HTML. */
export function TestimonialSlider({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <Carousel label="Client testimonials" className="mt-8" itemClassName="w-[86%] sm:w-[62%] lg:w-[44%]">
      {testimonials.map((t) => (
        <figure key={t.name} className="flex h-full flex-col border-l border-ink pl-6">
          <blockquote className="flex-1 text-[18px] leading-[1.55] text-ink lg:text-[20px]">
            &ldquo;{t.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-6 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 items-center justify-center rounded-base bg-hairline font-mono text-[12px] text-ink"
            >
              {t.initials}
            </span>
            <span>
              <span className="block text-[15px] font-medium text-ink">{t.name}</span>
              <span className="block text-[14px] text-muted">{t.role}</span>
            </span>
          </figcaption>
        </figure>
      ))}
    </Carousel>
  );
}
