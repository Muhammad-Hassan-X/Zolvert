import { founder } from "@/lib/site";
import { Section, SectionLabel } from "@/components/ui/Section";
import { Reveal, Words } from "@/components/ui/Reveal";
import { FounderPhoto } from "@/components/ui/FounderPhoto";
import { Icon } from "@/components/ui/icons";

/** Short founder section on the homepage. The full version lives at /about. */
export function Founder() {
  return (
    <Section id="founder" tone="paper" aria-labelledby="founder-title">
      {/* Photo and text sit side by side as one block, centred against each other. */}
      <div className="grid gap-10 md:grid-cols-[minmax(0,260px)_minmax(0,1fr)] md:items-center md:gap-14 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)] lg:gap-20">
        <Reveal>
          <FounderPhoto className="w-full max-w-[220px] md:max-w-none" sizes="(min-width: 1024px) 300px, 260px" />
        </Reveal>
        <div className="flex max-w-2xl flex-col">
          <SectionLabel number="01">Founder</SectionLabel>
          <Reveal mode="words" as="h2" id="founder-title" className="display mt-5 text-balance text-[2.25rem] text-ink sm:text-5xl">
            <Words text="Complete systems, not isolated workflows." />
          </Reveal>
          <Reveal index={1} className="mt-8 space-y-5 text-body">
            {founder.why.map((p) => (
              <p key={p} className="max-w-xl">{p}</p>
            ))}
          </Reveal>
          <Reveal index={2} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-hairline pt-6">
            <div>
              <p className="font-medium text-ink">{founder.name}</p>
              <p className="text-[15px] text-muted">{founder.role}</p>
            </div>
            <a
              href={founder.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-[15px] text-ink underline-offset-4 hover:underline"
            >
              <Icon name="linkedin" className="h-4 w-4" />
              LinkedIn
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a href="/about" className="inline-flex min-h-11 items-center text-[15px] text-ink underline-offset-4 hover:underline">
              More about Zolvert →
            </a>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
