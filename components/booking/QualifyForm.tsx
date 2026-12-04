"use client";

import { useRef, useState } from "react";
import type { FormEvent, InputHTMLAttributes, ReactNode } from "react";
import { site } from "@/lib/site";
import { cn } from "@/lib/cn";
import { BUDGET_RANGES, LIMITS, normalise, validate, type QualifyErrors, type QualifyInput } from "@/lib/qualify";
import { Button } from "@/components/ui/Button";

type Status = "idle" | "sending" | "success" | "error";

export function QualifyForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<QualifyErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const input = normalise(data);
    const found = validate(input);
    setErrors(found);
    setServerError("");

    const firstInvalid = Object.keys(found)[0] as keyof QualifyInput | undefined;
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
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

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative grid grid-cols-12 gap-x-6 gap-y-6" aria-describedby="qualify-note">
      <Field id="q-name" name="name" label="Name" autoComplete="name" maxLength={LIMITS.name} error={errors.name} required className="sm:col-span-6" />
      <Field id="q-email" name="email" type="email" label="Work email" autoComplete="email" maxLength={LIMITS.email} error={errors.email} required className="sm:col-span-6" />
      <Field id="q-company" name="company" label="Company" autoComplete="organization" maxLength={LIMITS.company} error={errors.company} required className="sm:col-span-6" />
      <Field id="q-website" name="website" label="Website" placeholder="yourcompany.com" autoComplete="url" inputMode="url" maxLength={LIMITS.website} error={errors.website} className="sm:col-span-6" />

      <FieldShell id="q-budget" label="Monthly ad budget" error={errors.budget} required className="col-span-12">
        <select
          id="q-budget"
          name="budget"
          defaultValue=""
          aria-invalid={errors.budget ? true : undefined}
          aria-describedby={errors.budget ? "q-budget-error" : undefined}
          className={inputClass(!!errors.budget)}
        >
          <option value="" disabled>
            Choose a range
          </option>
          {BUDGET_RANGES.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </FieldShell>

      <FieldShell id="q-message" label="What would you like to fix first?" error={errors.message} className="col-span-12">
        <textarea
          id="q-message"
          name="message"
          rows={4}
          maxLength={LIMITS.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "q-message-error" : undefined}
          className={cn(inputClass(!!errors.message), "h-auto py-3")}
        />
      </FieldShell>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="q-company-url">Leave this field empty</label>
        <input id="q-company-url" name="company_url" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="col-span-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="qualify-note" className="text-[14px] text-muted">
          Fields marked * are required. We reply within one working day.
        </p>
        <Button type="submit" size="lg" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send details"}
        </Button>
      </div>

      <div className="col-span-12" role="alert" aria-live="assertive">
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
