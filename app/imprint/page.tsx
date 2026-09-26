import type { Metadata } from "next";
import { site } from "@/lib/site";
import { LegalShell, LegalSection, LegalParagraph } from "@/components/LegalShell";

export const metadata: Metadata = {
  title: "Imprint",
  description: `Legal information for ${site.name}.`,
};

export default function ImprintPage() {
  return (
    <LegalShell title="Imprint" updated="1 January 2026">
      <LegalSection heading="Company information">
        <LegalParagraph>
          [Legal entity name]
          <br />
          [Registered office / business address]
          <br />
          [Registration number / Commercial registry]
          <br />
          VAT ID: [VAT number]
        </LegalParagraph>
      </LegalSection>

      <LegalSection heading="Contact">
        <LegalParagraph>
          Email: {site.email}
          <br />
          Website: {site.url}
        </LegalParagraph>
      </LegalSection>

      <LegalSection heading="Represented by">
        <LegalParagraph>[Managing director / Authorized representative name]</LegalParagraph>
      </LegalSection>

      <LegalSection heading="Responsible for content">
        <LegalParagraph>
          As the operator of this website, we are responsible for its editorial content in
          accordance with applicable law. All content, branding, and materials on {site.domain} are
          the property of their respective owners.
        </LegalParagraph>
      </LegalSection>

      <LegalSection heading="Dispute resolution">
        <LegalParagraph>
          We participate in dispute resolution proceedings before a consumer arbitration board where
          required by law. We are not obliged and we are not willing to participate in a dispute
          resolution procedure before a consumer arbitration board.
        </LegalParagraph>
      </LegalSection>
    </LegalShell>
  );
}