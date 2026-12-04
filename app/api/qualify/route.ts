import { normalise, validate } from "@/lib/qualify";

/**
 * Qualification form endpoint.
 * Delivers each valid submission as JSON to QUALIFY_WEBHOOK_URL (for example an n8n webhook).
 * TODO(endpoint): set QUALIFY_WEBHOOK_URL in the Vercel project's environment variables.
 */

const WINDOW_MS = 10 * 60 * 1000;
// Generous enough for a real visitor correcting and resending; the honeypot catches bots.
const MAX_PER_WINDOW = 10;

// Best-effort rate limit per IP. In-memory, so it resets per serverless instance;
// enough to stop casual abuse. Use a shared store (e.g. Vercel KV) for a hard limit.
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const json = (status: number, body: Record<string, unknown>) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return json(429, { ok: false, error: "You've sent several messages in a short time. Please wait a few minutes and try again, or email us." });
  }

  let raw: Record<string, unknown>;
  try {
    raw = await request.json();
  } catch {
    return json(400, { ok: false, error: "Invalid request." });
  }

  // Honeypot: real visitors never see or fill this field. Pretend success.
  if (typeof raw.company_url === "string" && raw.company_url.trim() !== "") {
    return json(200, { ok: true });
  }

  const input = normalise(raw);
  const errors = validate(input);
  if (Object.keys(errors).length > 0) {
    return json(422, { ok: false, errors });
  }

  const webhook = process.env.QUALIFY_WEBHOOK_URL;
  if (!webhook) {
    console.error("[qualify] QUALIFY_WEBHOOK_URL is not set; submission not delivered.");
    return json(503, {
      ok: false,
      error: "The form isn't connected yet. Please email us instead.",
    });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...input, source: "zolvert.com qualification form", submittedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch (error) {
    console.error("[qualify] delivery failed:", error);
    return json(502, { ok: false, error: "We couldn't send that just now. Please try again or email us." });
  }

  return json(200, { ok: true });
}
