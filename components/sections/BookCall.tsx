import { founder, site } from "@/lib/site";
import { Section, SectionLabel } from "@/components/ui/Section";
import { Reveal, Words } from "@/components/ui/Reveal";
import { FounderPhoto } from "@/components/ui/FounderPhoto";
import { BookingEmbed } from "@/components/booking/BookingEmbed";
import { QualifyForm } from "@/components/booking/QualifyForm";

const onTheCall = [
  "We look at your offer, your buyers and where your pipeline stands today.",
  "You see where leads are leaking and what a connected system would fix first.",
  "You leave with a plan and a price, whether or not we work together.",
];

export function BookCall() {
  return (
    <Section id="book-a-call" tone="white" aria-labelledby="book-title">
      <div className="grid grid-cols-12 gap-x-6 gap-y-12">
        <div className="col-span-12 lg:col-span-4">
          <SectionLabel number="10">Book a call</SectionLabel>
          <Reveal mode="words" as="h2" id="book-title" className="display mt-5 text-balance text-[2.25rem] text-ink sm:text-5xl">
            <Words text="Take 30 minutes with the founder." />
          </Reveal>

          <h3 className="mt-10 font-mono text-[12px] uppercase tracking-[0.08em] text-ink">What happens on the call</h3>
          <ol className="mt-4 space-y-4 text-[16px]">
            {onTheCall.map((item, i) => (
              <li key={item} className="flex gap-4">
                <span className="font-mono text-[13px] text-muted">0{i + 1}</span>
                <span>{item}</span>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex items-center gap-4 border-t border-hairline pt-6">
            <FounderPhoto className="w-16 shrink-0" sizes="64px" />
            <div className="text-[15px]">
              <p className="font-medium text-ink">{founder.name}</p>
              <p className="text-muted">{founder.role}</p>
            </div>
          </div>

          <p className="mt-6 text-[15px] text-muted">
            Prefer email?{" "}
            <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center text-ink underline underline-offset-4">
              {site.email}
            </a>
          </p>
        </div>

        <div className="col-span-12 lg:col-span-8">
          <div className="overflow-hidden rounded-base border border-hairline-strong bg-surface">
            <BookingEmbed />
          </div>
        </div>
      </div>

      <div id="qualify" className="mt-24 grid grid-cols-12 gap-x-6 gap-y-8 border-t border-ink pt-12 lg:mt-32">
        <div className="col-span-12 grid gap-x-6 gap-y-4 lg:grid-cols-12">
          <h3 className="display text-[30px] text-ink lg:col-span-5">Prefer to send details first?</h3>
          <p className="text-muted lg:col-span-6 lg:col-start-7">
            Tell us a little about your company and we&apos;ll come back with whether we can help and
            which package fits, usually within one working day.
          </p>
        </div>
        <div className="col-span-12 mt-4">
          <QualifyForm />
        </div>
      </div>
    </Section>
  );
}
