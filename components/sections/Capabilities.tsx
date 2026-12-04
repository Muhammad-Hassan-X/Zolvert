import { showcase, showcaseTools } from "@/lib/site";
import { Section, SectionHeader } from "@/components/ui/Section";
import { EventLog } from "@/components/showcase/EventLog";

/** Automation showcase: the system at work, as a dark band. */
export function Capabilities() {
  return (
    <Section id="capabilities" tone="system">
      <SectionHeader
        tone="system"
        number="04"
        label="Systems"
        title="The work that happens while you sell."
        intro={
          <p>
            Inbound replies, outbound follow-up and CRM housekeeping run in the background, around
            the clock. This is what that looks like from the inside.
          </p>
        }
      />
      <EventLog columns={showcase} tools={showcaseTools} />
    </Section>
  );
}
