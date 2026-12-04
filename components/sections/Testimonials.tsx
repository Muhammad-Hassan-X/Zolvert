import { verified } from "@/content/proof";
import { Container } from "@/components/ui/Container";
import { SectionHead } from "@/components/ui/SectionHead";
import { AvatarCircle } from "@/components/ui/AvatarCircle";
import { BadgePill } from "@/components/ui/BadgePill";
import { Reveal } from "@/components/ui/Reveal";

export function Testimonials() {
  // Only confirmed, approved testimonials are shown (see content/proof.ts).
  const testimonials = verified.testimonials;
  if (testimonials.length === 0) return null;

  return (
    <section id="clients" className="border-t border-hairline-soft bg-surface-soft py-16 sm:py-24">
      <Container>
        <SectionHead
          eyebrow={<BadgePill>Clients</BadgePill>}
          title={
            <span className="text-3xl font-semibold leading-tight tracking-[-0.015em] sm:text-[40px]">
              Trusted by operators who value their pipeline
            </span>
          }
          description="A few words from the teams building their pipeline with Zolvert."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((quote, index) => (
            <Reveal key={quote.name} delay={index * 70} className="h-full">
              <figure className="flex h-full flex-col rounded-md border border-hairline-soft bg-surface-card p-6">
                <blockquote className="flex-1 text-[15px] leading-relaxed text-body">
                  &ldquo;{quote.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-hairline-soft pt-4">
                  <AvatarCircle initials={quote.initials} tone={quote.tone} />
                  <div>
                    <p className="text-sm font-medium text-ink">{quote.name}</p>
                    <p className="text-[13px] text-muted">{quote.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
