import { deliveryPromise, faqs, founder, packages, site } from "@/lib/site";
import { services } from "@/lib/services";
import { verified } from "@/content/proof";

export const dynamic = "force-static";

/** /llms.txt — a plain-text summary of Zolvert for language models (llmstxt.org format). */
export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.name} is a B2B lead generation and AI automation agency founded by ${founder.name}. ${deliveryPromise}. Clients own every account, ad and automation.`,
    "",
    "## Services",
    "",
    ...services.map((s) => `- [${s.label}](${site.url}/services/${s.slug}): ${s.outcome} ${s.description}`),
    "",
    "## Pricing",
    "",
    ...packages.map((p) => `- ${p.name} (${p.price}, ${p.priceNote.toLowerCase()}): ${p.bestFor}`),
    "",
    "## Case studies",
    "",
    ...verified.caseStudies.map((c) => `- [${c.company}](${site.url}/case-studies/${c.slug}): ${c.metricValue} ${c.metricLabel}`),
    "",
    "## Key pages",
    "",
    `- [Home](${site.url}/)`,
    `- [Services](${site.url}/services)`,
    `- [About](${site.url}/about)`,
    `- [Contact](${site.url}/contact)`,
    `- [Book a call](${site.url}/#book-a-call)`,
    "",
    "## FAQ",
    "",
    ...faqs.map((f) => `- ${f.q} ${f.a}`),
    "",
    "## Contact",
    "",
    `- Email: ${site.email}`,
    `- Booking: ${site.bookingUrl}`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
