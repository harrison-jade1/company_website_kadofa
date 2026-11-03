"use client";

import { FormEvent, useState } from "react";
import { COMPANY_EMAIL } from "@/lib/company";
import { submitMessage } from "@/lib/submit-message";
import { Reveal } from "./Reveal";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setError("");

    const failure = await submitMessage({
      kind: "contact",
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      company: String(data.get("company") || ""),
      message: String(data.get("message") || ""),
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

  return (
    <section id="contact" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.2em] text-accent">
            Contact
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
            Tell us what you&apos;re building.
          </h2>
          <p className="mt-5 max-w-md text-muted">
            Send a message to our team. We typically reply within one business
            day.
          </p>

          <div className="mt-10">
            <a
              href={`mailto:${COMPANY_EMAIL}`}
              className="block font-display text-xl text-foreground transition hover:text-accent sm:text-2xl"
            >
              {COMPANY_EMAIL}
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            onSubmit={onSubmit}
            className="space-y-5 rounded-2xl border border-line bg-surface p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block space-y-2 text-sm">
                <span className="text-muted">Name</span>
                <input
                  required
                  name="name"
                  className="w-full rounded-md border border-line bg-background px-3 py-2.5 text-foreground outline-none transition focus:border-accent/50"
                  placeholder="Alex Rivera"
                />
              </label>
              <label className="block space-y-2 text-sm">
                <span className="text-muted">Email</span>
                <input
                  required
                  type="email"
                  name="email"
                  className="w-full rounded-md border border-line bg-background px-3 py-2.5 text-foreground outline-none transition focus:border-accent/50"
                  placeholder="you@company.com"
                />
              </label>
            </div>
            <label className="block space-y-2 text-sm">
              <span className="text-muted">Company</span>
              <input
                name="company"
                className="w-full rounded-md border border-line bg-background px-3 py-2.5 text-foreground outline-none transition focus:border-accent/50"
                placeholder="Optional"
              />
            </label>
            <label className="block space-y-2 text-sm">
              <span className="text-muted">Message</span>
              <textarea
                required
                name="message"
                rows={5}
                className="w-full resize-y rounded-md border border-line bg-background px-3 py-2.5 text-foreground outline-none transition focus:border-accent/50"
                placeholder="What are you tokenizing or building?"
              />
            </label>
            <label className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
              <span>Website</span>
              <input name="company_website" tabIndex={-1} autoComplete="off" />
            </label>
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex h-12 w-full items-center justify-center rounded-md border border-accent/40 bg-accent-dim text-sm font-semibold text-accent transition hover:bg-accent hover:text-[#041018] disabled:opacity-60 sm:w-auto sm:px-8"
            >
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
            {status === "sent" ? (
              <p className="flex items-center gap-2.5 text-sm font-semibold text-[#3DDC84]" role="status">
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
            ) : null}
            {status === "error" ? <p className="text-sm text-muted">{error}</p> : null}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
