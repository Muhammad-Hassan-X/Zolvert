"use client";

import { useRef, useState } from "react";
import type { FormEvent, InputHTMLAttributes, ReactNode } from "react";
import { site } from "@/lib/site";
import { cn } from "@/lib/cn";
import { BUDGET_RANGES, LIMITS, normalise, validate, type QualifyErrors, type QualifyInput } from "@/lib/qualify";
import { Button } from "@/components/ui/Button";

type Status = "idle" | "sending" | "success" | "error";

/** The three steps and the fields each one owns. Same fields and API as before. */
const STEPS: { title: string; hint: string; fields: (keyof QualifyInput)[] }[] = [
  { title: "Roughly what ad budget do you have in mind?", hint: "Per month, paid directly to the platforms.", fields: ["budget"] },
  { title: "Tell us where the pipeline leaks.", hint: "A sentence or two is plenty. Both fields are optional.", fields: ["message", "website"] },
  { title: "Where should we send our answer?", hint: "We reply within one working day.", fields: ["name", "email", "company"] },
];

const EMPTY: QualifyInput = { name: "", email: "", company: "", website: "", budget: "", message: "" };

/**
 * Qualification form, one question group at a time, with a live "receipt" of
 * the answers beside it. Every field stays in one <form>, so submit, validation
 * and the /api/qualify contract are unchanged.
 */
export function QualifyForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<QualifyInput>(EMPTY);
  const [errors, setErrors] = useState<QualifyErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");

  const onChange = (event: FormEvent<HTMLFormElement>) => {
    const target = event.target as HTMLInputElement;
    if (!target.name || !(target.name in EMPTY)) return;
    setValues((v) => ({ ...v, [target.name]: target.value }));
    if (errors[target.name as keyof QualifyInput]) {
      setErrors((e) => ({ ...e, [target.name]: undefined }));
    }
  };

  const goTo = (next: number) => {
    setStep(next);
    // Move focus to the new question so keyboard and screen-reader users follow along.
    requestAnimationFrame(() => stepHeadingRef.current?.focus());
  };

  const stepErrors = (index: number, all: QualifyErrors) =>
    Object.fromEntries(STEPS[index].fields.filter((f) => all[f]).map((f) => [f, all[f]])) as QualifyErrors;

  const next = () => {
    const found = stepErrors(step, validate(normalise({ ...values })));
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    goTo(step + 1);
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step < STEPS.length - 1) {
      next();
      return;
    }
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const input = normalise(data);
    const found = validate(input);
    setErrors(found);
    setServerError("");

    const firstInvalid = Object.keys(found)[0] as keyof QualifyInput | undefined;
    if (firstInvalid) {
      const owner = STEPS.findIndex((s) => s.fields.includes(firstInvalid));
      if (owner !== step) goTo(owner);
      requestAnimationFrame(() => form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus());
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/qualify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, company_url: data.company_url ?? "" }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: QualifyErrors };
      if (res.ok && body.ok) {
        setStatus("success");
        form.reset();
        return;
      }
      if (body.errors) setErrors(body.errors);
      setServerError(body.error ?? "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setServerError("We couldn't reach the server. Please check your connection and try again.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div role="status" className="border-t border-ink pt-8">
        <p className="flex items-center gap-2 font-mono text-[13px] uppercase tracking-[0.08em] text-ink">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-signal ring-1 ring-ink" />
          Message delivered
        </p>
        <p className="display mt-3 text-[28px] text-ink">Your message has been delivered.</p>
        <p className="mt-3 text-muted">
          Our team will contact you soon. If it&apos;s urgent, email{" "}
          <a href={`mailto:${site.email}`} className="text-ink underline underline-offset-4">
            {site.email}
          </a>
          .
        </p>
      </div>
    );
  }

  const last = step === STEPS.length - 1;

  return (
    <div className="grid grid-cols-12 gap-x-6 gap-y-10">
      <form
        ref={formRef}
        onSubmit={onSubmit}
        onChange={onChange}
        noValidate
        className="relative col-span-12 flex flex-col lg:col-span-7"
        aria-describedby="qualify-note"
      >
        {/* Progress */}
        <div className="flex items-center justify-between font-mono text-[12px] uppercase tracking-[0.08em] text-muted">
          <p aria-live="polite">
            Step <span className="text-ink">{step + 1}</span> of {STEPS.length}
          </p>
          {step > 0 ? (
            <button type="button" onClick={() => goTo(step - 1)} className="inline-flex min-h-11 items-center gap-1.5 text-ink underline-offset-4 hover:underline">
              <span aria-hidden="true">←</span> Back
            </button>
          ) : null}
        </div>
        <div className="mt-2 flex gap-1.5" aria-hidden="true">
          {STEPS.map((s, i) => (
            <span key={s.title} className="relative h-[3px] flex-1 overflow-hidden bg-hairline">
              <span
                className={cn(
                  "absolute inset-0 origin-left bg-ink transition-transform duration-500 ease-brand",
                  i <= step ? "scale-x-100" : "scale-x-0"
                )}
              />
            </span>
          ))}
        </div>

        {STEPS.map((s, i) => (
          <fieldset key={s.title} hidden={i !== step} className="mt-8 min-w-0">
            <legend className="sr-only">{s.title}</legend>
            <h4
              ref={i === step ? stepHeadingRef : undefined}
              tabIndex={-1}
              className="display text-[26px] text-ink outline-none lg:text-[30px]"
            >
              {s.title}
            </h4>
            <p className="mt-2 text-[15px] text-muted">{s.hint}</p>

            <div className="mt-6 grid grid-cols-12 gap-x-6 gap-y-6">
              {i === 0 ? (
                <div className="col-span-12" role="radiogroup" aria-label="Monthly ad budget" aria-required="true" aria-invalid={errors.budget ? true : undefined} aria-describedby={errors.budget ? "q-budget-error" : undefined}>
                  <div className="flex flex-wrap gap-2.5">
                    {BUDGET_RANGES.map((r, ri) => (
                      <label key={r} className="cursor-pointer">
                        <input
                          type="radio"
                          name="budget"
                          value={r}
                          id={ri === 0 ? "q-budget" : undefined}
                          className="peer sr-only"
                        />
                        <span className="inline-flex min-h-11 items-center gap-2 rounded-full border border-hairline-strong bg-surface px-4 text-[15px] text-ink transition-colors duration-150 hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-canvas peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink">
                          {r}
                        </span>
                      </label>
                    ))}
                  </div>
                  {errors.budget ? (
                    <p id="q-budget-error" className="mt-2 text-[14px] text-error">
                      {errors.budget}
                    </p>
                  ) : null}
                </div>
              ) : null}

              {i === 1 ? (
                <>
                  <FieldShell id="q-message" label="What would you like to fix first?" error={errors.message} className="col-span-12">
                    <textarea
                      id="q-message"
                      name="message"
                      rows={4}
                      maxLength={LIMITS.message}
                      placeholder="e.g. Leads come in but nobody follows up fast enough."
                      aria-invalid={errors.message ? true : undefined}
                      aria-describedby={errors.message ? "q-message-error" : undefined}
                      className={cn(inputClass(!!errors.message), "h-auto py-3")}
                    />
                  </FieldShell>
                  <Field id="q-website" name="website" label="Website" placeholder="yourcompany.com" autoComplete="url" inputMode="url" maxLength={LIMITS.website} error={errors.website} className="col-span-12" />
                </>
              ) : null}

              {i === 2 ? (
                <>
                  <Field id="q-name" name="name" label="Name" autoComplete="name" maxLength={LIMITS.name} error={errors.name} required className="sm:col-span-6" />
                  <Field id="q-email" name="email" type="email" label="Work email" autoComplete="email" maxLength={LIMITS.email} error={errors.email} required className="sm:col-span-6" />
                  <Field id="q-company" name="company" label="Company" autoComplete="organization" maxLength={LIMITS.company} error={errors.company} required className="col-span-12" />
                </>
              ) : null}
            </div>
          </fieldset>
        ))}

        {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="q-company-url">Leave this field empty</label>
          <input id="q-company-url" name="company_url" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p id="qualify-note" className="text-[14px] text-muted">
            Fields marked * are required. Our team will contact you soon.
          </p>
          {last ? (
            <Button type="submit" size="lg" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send details"}
            </Button>
          ) : (
            <Button type="submit" size="lg">
              Next <span aria-hidden="true">→</span>
            </Button>
          )}
        </div>

        <div role="alert" aria-live="assertive" className="mt-4">
          {status === "error" && serverError ? (
            <p className="border-l-2 border-error pl-4 text-[15px] text-error">
              {serverError}{" "}
              <a href={`mailto:${site.email}`} className="underline underline-offset-4">
                {site.email}
              </a>
            </p>
          ) : null}
        </div>
      </form>

      <Receipt values={values} step={step} />
    </div>
  );
}

/** Live summary of the answers, styled as a receipt. Decorative duplicate of the form, so hidden from AT. */
function Receipt({ values, step }: { values: QualifyInput; step: number }) {
  const rows: { label: string; value: string }[] = [
    { label: "Budget", value: values.budget },
    { label: "Fix first", value: values.message },
    { label: "Website", value: values.website },
    { label: "Name", value: values.name },
    { label: "Email", value: values.email },
    { label: "Company", value: values.company },
  ];
  return (
    <aside aria-hidden="true" className="col-span-12 lg:col-span-5">
      <div className="receipt relative bg-surface px-6 pb-10 pt-7 font-mono text-[12px] text-ink shadow-[0_18px_40px_-28px_rgba(14,15,12,0.45)] lg:rotate-[1.5deg]">
        <div className="flex items-center justify-between uppercase tracking-[0.08em]">
          <span>Zolvert</span>
          <span className="text-muted">Step 0{step + 1}/03</span>
        </div>
        <p className="mt-1 text-muted">Discovery request</p>
        <div className="my-5 border-t border-dashed border-hairline-strong" />
        <dl className="space-y-3">
          {rows.map((r) => (
            <div key={r.label} className="flex gap-4">
              <dt className="w-20 shrink-0 uppercase tracking-[0.06em] text-muted">{r.label}</dt>
              <dd className={cn("min-w-0 flex-1 break-words text-right", !r.value && "text-hairline-strong")}>
                {r.value ? (r.value.length > 90 ? `${r.value.slice(0, 90)}…` : r.value) : "—"}
              </dd>
            </div>
          ))}
        </dl>
        <div className="my-5 border-t border-dashed border-hairline-strong" />
        <div className="flex items-center justify-between uppercase tracking-[0.06em]">
          <span className="text-muted">Reply within</span>
          <span>1 working day</span>
        </div>
        <div className="mt-6 h-10 bg-[repeating-linear-gradient(90deg,var(--color-ink)_0_2px,transparent_2px_4px,var(--color-ink)_4px_5px,transparent_5px_8px)] opacity-80" />
      </div>
    </aside>
  );
}

const inputClass = (invalid: boolean) =>
  cn(
    "mt-2 block h-12 w-full rounded-base border bg-surface px-3.5 text-[16px] text-ink placeholder:text-muted/70 focus:outline-2 focus:outline-offset-2 focus:outline-ink",
    invalid ? "border-error" : "border-hairline-strong"
  );

function FieldShell({
  id,
  label,
  error,
  required,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("col-span-12", className)}>
      <label htmlFor={id} className="text-[15px] font-medium text-ink">
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-[14px] text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function Field({
  id,
  name,
  label,
  error,
  required,
  className,
  ...input
}: {
  id: string;
  name: keyof QualifyInput;
  label: string;
  error?: string;
  required?: boolean;
  className?: string;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "name" | "id" | "className" | "required">) {
  return (
    <FieldShell id={id} label={label} error={error} required={required} className={className}>
      <input
        id={id}
        name={name}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={inputClass(!!error)}
        {...input}
      />
    </FieldShell>
  );
}

