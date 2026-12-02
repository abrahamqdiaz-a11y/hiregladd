"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { JobsCopy } from "@/content/jobs";

/**
 * Job seeker application (Netlify Forms), used by /jobs/ and /es/trabajos/.
 * Same setup as components/ContactForm.tsx: the form is also declared in plain
 * HTML in public/__forms.html so Netlify detects it. Keep field names in sync.
 *
 * Both languages post to the same "apply" form. The hidden "page-language"
 * field records which page it came from. Option values are always English.
 */
export const APPLY_FORM = "apply";

const input =
  "mt-2 block w-full rounded-lg border-2 border-gray-400 bg-white px-4 py-3 text-lg text-ink placeholder:text-gray-500 focus:border-accent focus:outline-none focus-visible:outline-3 focus-visible:outline-accent";

export function ApplyForm({ copy }: { copy: JobsCopy }) {
  const f = copy.form;
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = new FormData(e.currentTarget);
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      router.push(copy.thanksPath);
    } catch {
      setStatus("error");
    }
  }

  function Label({ htmlFor, children, optional = false }: { htmlFor: string; children: ReactNode; optional?: boolean }) {
    return (
      <label htmlFor={htmlFor} className="block text-lg font-semibold">
        {children}
        {optional ? (
          <span className="ml-1 font-normal text-muted">{f.optional}</span>
        ) : (
          <>
            <span className="ml-1 text-accent" aria-hidden="true">*</span>
            <span className="sr-only"> ({f.required})</span>
          </>
        )}
      </label>
    );
  }

  function Select({ id, options }: { id: string; options: { value: string; label: string }[] }) {
    return (
      <select id={id} name={id} required defaultValue="" className={input}>
        <option value="" disabled>{f.choose}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    );
  }

  return (
    <form
      name={APPLY_FORM}
      method="POST"
      action={copy.thanksPath}
      data-netlify="true"
      data-netlify-honeypot="bot-field"
      onSubmit={onSubmit}
      className="space-y-6"
    >
      <input type="hidden" name="form-name" value={APPLY_FORM} />
      <input type="hidden" name="page-language" value={copy.lang === "es" ? "Spanish" : "English"} />
      <p className="hidden" aria-hidden="true">
        <label>
          Don&apos;t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label htmlFor="apply-name">{f.name}</Label>
          <input id="apply-name" name="name" type="text" required autoComplete="name" className={input} />
        </div>
        <div>
          <Label htmlFor="apply-phone">{f.phone}</Label>
          <input id="apply-phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" className={input} />
        </div>
        <div>
          <Label htmlFor="apply-email" optional>{f.email}</Label>
          <input id="apply-email" name="email" type="email" autoComplete="email" className={input} />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="apply-area">{f.area}</Label>
          <p id="apply-area-hint" className="mt-1 text-base text-muted">{f.areaHint}</p>
          <input
            id="apply-area"
            name="area"
            type="text"
            required
            autoComplete="postal-code"
            aria-describedby="apply-area-hint"
            className={input}
          />
        </div>
        <div>
          <Label htmlFor="work">{f.work}</Label>
          <Select id="work" options={f.workOptions} />
        </div>
        <div>
          <Label htmlFor="experience">{f.experience}</Label>
          <Select id="experience" options={f.experienceOptions} />
        </div>
      </div>

      <fieldset aria-describedby="shifts-hint">
        <legend className="text-lg font-semibold">{f.shifts}</legend>
        <p id="shifts-hint" className="mt-1 text-base text-muted">{f.shiftsHint}</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {f.shiftOptions.map((s) => (
            <label
              key={s.name}
              className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border-2 border-gray-300 bg-white px-4 py-2 text-lg has-[:checked]:border-accent has-[:checked]:bg-accent-soft"
            >
              <input type="checkbox" name={s.name} value="Yes" className="h-5 w-5 accent-[var(--color-accent)]" />
              {s.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="transport">{f.transport}</Label>
          <Select id="transport" options={f.transportOptions} />
        </div>
        <div>
          <Label htmlFor="languages">{f.language}</Label>
          <Select id="languages" options={f.languageOptions} />
        </div>
      </div>

      <div>
        <Label htmlFor="apply-notes" optional>{f.notes}</Label>
        <p id="apply-notes-hint" className="mt-1 text-base text-muted">{f.notesHint}</p>
        <textarea id="apply-notes" name="notes" rows={3} aria-describedby="apply-notes-hint" className={input} />
      </div>

      <label className="flex cursor-pointer gap-3 text-base text-muted">
        <input type="checkbox" name="sms-consent" value="Yes" className="mt-1 h-5 w-5 flex-none accent-[var(--color-accent)]" />
        <span>{f.smsConsent}</span>
      </label>

      {status === "error" && (
        <p role="alert" className="rounded-lg border-2 border-red-700 bg-red-50 p-4 text-base font-medium text-red-800">
          {f.error}
        </p>
      )}

      <div className="flex flex-col gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-8 py-3 text-lg font-semibold text-white hover:bg-accent-dark disabled:opacity-70 sm:self-start"
        >
          {status === "sending" ? f.sending : f.submit}
        </button>
        <p className="text-base text-muted">
          {f.privacyNote}{" "}
          <Link href="/privacy/#job-seekers" className="font-medium text-accent underline underline-offset-2">
            {f.privacyLink}
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
