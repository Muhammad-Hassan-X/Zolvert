import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { LegalShell, LegalSection, LegalParagraph, LegalList } from "@/components/LegalShell";

export const metadata: Metadata = pageMetadata({
  path: "/privacy",
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses, and protects your personal data when you visit the website, enquire about our services or book a call.`,
});

export default function PrivacyPage() {
  return (
    <LegalShell title="Privacy Policy" path="/privacy" updated="1 January 2026">
      <LegalSection heading="Who we are">
        <LegalParagraph>
          {site.name} ({site.domain}) builds lead generation, booking, and AI automation systems for
          B2B companies. This policy explains what information we collect when you visit this
          website, enquire about our services, or book a call, and how we use and protect it.
        </LegalParagraph>
      </LegalSection>

      <LegalSection heading="Information we collect">
        <LegalList
          items={[
            "Contact details you submit through forms or booking (name, email, company),",
            "Details you share during sales conversations and account onboarding,",
            "Technical data collected automatically (IP address, browser type, pages visited),",
            "Advertising and campaign data where we manage paid acquisition for you.",
          ]}
        />
      </LegalSection>

      <LegalSection heading="How we use your information">
        <LegalList
          items={[
            "To respond to enquiries and provide a quote or proposal,",
            "To schedule and run discovery calls and deliver contracted services,",
            "To operate and improve our website and campaigns,",
            "Where you opt in, to send occasional updates about our services.",
          ]}
        />
      </LegalSection>

      <LegalSection heading="Legal basis">
        <LegalParagraph>
          We process personal data on the basis of your consent (where given), performance of a
          contract (where you engage our services), and our legitimate interests in operating and
          improving our business. You may withdraw consent at any time by contacting us.
        </LegalParagraph>
      </LegalSection>

      <LegalSection heading="Cookies and third parties">
        <LegalParagraph>
          This website embeds a booking widget (Cal.com), which sets its own cookies to manage
          scheduling. Where advertising is active, platforms such as Meta may set cookies too.
          Third-party processors may include Cal.com, Meta, your CRM provider, and analytics
          providers. Each processor handles data under its own terms.
        </LegalParagraph>
      </LegalSection>

      <LegalSection heading="Data retention">
        <LegalParagraph>
          We keep enquiry data for as long as needed to respond to you and to fulfil contractual and
          legal obligations, after which it is deleted or anonymized.
        </LegalParagraph>
      </LegalSection>

      <LegalSection heading="Your rights">
        <LegalParagraph>
          Under applicable data protection law you may request access to, rectification of, or
          deletion of your personal data, object to or restrict processing, and request data
          portability. To exercise these rights, contact us at {site.email}. You also have the right
          to lodge a complaint with a supervisory authority.
        </LegalParagraph>
      </LegalSection>

      <LegalSection heading="Changes to this policy">
        <LegalParagraph>
          We may update this policy from time to time. Material changes will be reflected by the
          &ldquo;last updated&rdquo; date above.
        </LegalParagraph>
      </LegalSection>
    </LegalShell>
  );
}