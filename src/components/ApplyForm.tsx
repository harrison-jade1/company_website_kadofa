"use client";

import { FormEvent, useState } from "react";
import { submitMessage } from "@/lib/submit-message";

const fieldClass =
  "w-full rounded-md border border-line bg-background px-3 py-2.5 text-foreground outline-none transition focus:border-copper/60";

const levelLabels: Record<string, string> = {
  Junior: "Junior — 0–2 years",
  "Mid-level": "Mid-level — 3–5 years",
  Senior: "Senior — 6+ years",
};

export function ApplyForm({
  role,
  levels,
  fullTimeOnly,
  requiresGithub,
}: {
  role: string;
  levels: Array<"Junior" | "Mid-level" | "Senior">;
  fullTimeOnly: boolean;
  requiresGithub: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setError("");

    const failure = await submitMessage({
      kind: "apply",
      role,
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      level: String(data.get("level") || ""),
      employment: String(data.get("employment") || ""),
      location: String(data.get("location") || ""),
      github: requiresGithub ? String(data.get("github") || "") : "",
      portfolio: String(data.get("portfolio") || ""),
      company_website: String(data.get("company_website") || ""),
    });

    if (failure) {
      setStatus("error");
      setError(failure);
      return;
    }

    setStatus("sent");
    form.reset();
  }

  if (status === "sent") {
    return (
      <p className="mt-8 flex items-center gap-2.5 text-sm font-semibold text-[#3DDC84]" role="status">
        <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0" aria-hidden>
          <circle cx="10" cy="10" r="9" fill="#3DDC84" />
          <path
            d="M5.6 10.2 8.4 13l6-6.2"
            fill="none"
            stroke="#041018"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Sent successfully
      </p>
    );
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-8 inline-flex h-11 items-center justify-center rounded-full bg-accent px-5 text-sm font-bold text-white transition hover:bg-accent-strong"
      >
        Apply for this role
      </button>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-4 border-t border-line pt-8">
      <div>
        <p className="text-xs uppercase tracking-[0.18em] text-copper">Application</p>
        <h3 className="mt-2 font-display text-xl font-semibold tracking-[-0.03em]">Application form</h3>
        <p className="mt-2 text-sm text-muted">
          Complete the form below to apply for {role}. Fields marked * are required.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-2 text-sm">
          <span className="text-muted">Full name *</span>
          <input required name="name" autoComplete="name" className={fieldClass} />
        </label>
        <label className="block space-y-2 text-sm">
          <span className="text-muted">Email address *</span>
          <input required type="email" name="email" autoComplete="email" className={fieldClass} />
        </label>
        <label className="block space-y-2 text-sm">
          <span className="text-muted">Experience level *</span>
          <select required name="level" defaultValue="" className={fieldClass}>
            <option value="" disabled>
              Select level
            </option>
            {levels.map((level) => (
              <option key={level} value={level}>
                {levelLabels[level]}
              </option>
            ))}
          </select>
        </label>
        <label className="block space-y-2 text-sm">
          <span className="text-muted">Employment preference *</span>
          <select required name="employment" defaultValue={fullTimeOnly ? "Full-time" : ""} className={fieldClass}>
            {fullTimeOnly ? null : (
              <option value="" disabled>
                Select preference
              </option>
            )}
            <option value="Full-time">Full-time</option>
            {fullTimeOnly ? null : (
              <>
                <option value="Part-time">Part-time</option>
                <option value="Open to both">Open to both</option>
              </>
            )}
          </select>
        </label>
        <label className="block space-y-2 text-sm sm:col-span-2">
          <span className="text-muted">Current location *</span>
          <input required name="location" autoComplete="country-name" className={fieldClass} />
        </label>
        {requiresGithub ? (
          <label className="block space-y-2 text-sm sm:col-span-2">
            <span className="text-muted">GitHub profile *</span>
            <input
              required
              name="github"
              placeholder="https://github.com/…"
              className={fieldClass}
            />
            <span className="block text-xs text-muted">
              Share your GitHub profile or relevant smart-contract repositories.
            </span>
          </label>
        ) : null}
        <label className="block space-y-2 text-sm sm:col-span-2">
          <span className="text-muted">CV/portfolio</span>
          <input name="portfolio" className={fieldClass} />
        </label>
      </div>
      <label className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <span>Website</span>
        <input name="company_website" tabIndex={-1} autoComplete="off" />
      </label>
      {fullTimeOnly ? <p className="text-sm text-muted">This role is full-time only.</p> : null}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex h-11 items-center justify-center rounded-full bg-accent px-5 text-sm font-bold text-white transition hover:bg-accent-strong disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Submit application"}
        </button>
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            setStatus("idle");
            setError("");
          }}
          className="text-sm text-muted transition hover:text-foreground"
        >
          Cancel
        </button>
      </div>
      {status === "error" ? (
        <p className="rounded-md bg-[#f8e8e4] px-3 py-2 text-sm font-bold text-[#9b3a2f]" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );
}
