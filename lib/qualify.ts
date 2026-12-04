/** Qualification form: fields and validation shared by the client form and the route handler. */

export const BUDGET_RANGES = [
  "Under €1,000 / month",
  "€1,000–3,000 / month",
  "€3,000–10,000 / month",
  "€10,000+ / month",
  "Not sure yet",
] as const;

export type QualifyInput = {
  name: string;
  email: string;
  company: string;
  website: string;
  budget: string;
  message: string;
};

export type QualifyErrors = Partial<Record<keyof QualifyInput, string>>;

export const LIMITS = { name: 120, email: 200, company: 160, website: 300, message: 2000 } as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalise(raw: Record<string, unknown>): QualifyInput {
  const s = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  return {
    name: s(raw.name),
    email: s(raw.email).toLowerCase(),
    company: s(raw.company),
    website: s(raw.website),
    budget: s(raw.budget),
    message: s(raw.message),
  };
}

export function validate(input: QualifyInput): QualifyErrors {
  const errors: QualifyErrors = {};

  if (!input.name) errors.name = "Please enter your name.";
  else if (input.name.length > LIMITS.name) errors.name = "That name is too long.";

  if (!input.email) errors.email = "Please enter your work email.";
  else if (!EMAIL_RE.test(input.email) || input.email.length > LIMITS.email)
    errors.email = "Please enter a valid email address.";

  if (!input.company) errors.company = "Please enter your company name.";
  else if (input.company.length > LIMITS.company) errors.company = "That company name is too long.";

  if (input.website) {
    const candidate = /^https?:\/\//i.test(input.website) ? input.website : `https://${input.website}`;
    try {
      const url = new URL(candidate);
      if (!url.hostname.includes(".") || input.website.length > LIMITS.website) throw new Error();
    } catch {
      errors.website = "Please enter a valid website, e.g. yourcompany.com.";
    }
  }

  if (!(BUDGET_RANGES as readonly string[]).includes(input.budget))
    errors.budget = "Please choose a monthly ad budget range.";

  if (input.message.length > LIMITS.message) errors.message = `Please keep the message under ${LIMITS.message} characters.`;

  return errors;
}
