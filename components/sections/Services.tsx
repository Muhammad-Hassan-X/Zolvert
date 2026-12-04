import { pillars } from "@/lib/site";
import { Section, SectionHeader } from "@/components/ui/Section";
import { PillarExplorer } from "@/components/services/PillarExplorer";

export function Services() {
  return (
    <Section id="services" tone="white">
      <SectionHeader
        number="02"
        label="Services"
        title="Three outcomes, one connected system."
        intro={
          <p>
            Each part works on its own, but the gains come from connecting them: the lead your ads
            capture is answered, qualified and booked without anyone copying it between tools.
          </p>
        }
      />
      <PillarExplorer pillars={pillars} />
    </Section>
  );
}
