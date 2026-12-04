import { site } from "@/lib/site";
import { verified } from "@/content/proof";
import { Container } from "@/components/ui/Container";
import { BookingEmbed } from "@/components/sections/BookingEmbed";
import { Reveal } from "@/components/ui/Reveal";

export function CTABand() {
  const clientWordmarks = verified.clientWordmarks;

  return (
    <section
      id="book-a-call"
      className="flex min-h-[calc(100svh-4rem)] flex-col border-t border-hairline-soft bg-canvas"
    >
      <Container className="flex w-full flex-1 flex-col justify-between py-10 sm:py-12">
        <Reveal>
        <div className="mx-auto w-full max-w-2xl text-center">
          <h2 className="text-3xl font-semibold leading-tight tracking-[-0.015em] text-ink sm:text-4xl">
            Ready to turn more conversations into clients?
          </h2>
          <p className="mt-3 text-[16px] leading-relaxed text-muted">
            Take 30 minutes with us. We&apos;ll walk through where your pipeline stands and
            show you the fastest path to more booked calls — with {site.name}.
          </p>
          <p className="mt-2 text-sm text-muted-soft">
            Free 30-minute call · No commitment · Prefer email?{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-medium text-ink underline-offset-4 hover:underline"
            >
              {site.email}
            </a>
          </p>
        </div>
        </Reveal>

        <div className="mx-auto mt-8 w-full max-w-3xl overflow-hidden rounded-lg border border-hairline bg-canvas shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
          <BookingEmbed />
        </div>

        {/* Only confirmed client names are shown (see content/proof.ts). */}
        {clientWordmarks.length > 0 ? (
          <div className="mt-8 flex flex-col items-center justify-center border-t border-hairline-soft pt-6">
            <p className="text-sm text-muted-soft">Trusted by teams building their pipeline</p>
            <ul className="mt-3 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
              {clientWordmarks.map(({ name }) => (
                <li
                  key={name}
                  className="text-[15px] font-semibold tracking-tight text-muted-soft"
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </Container>
    </section>
  );
}