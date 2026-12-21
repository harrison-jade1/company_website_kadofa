import { COMPANY_CITY, COMPANY_EMAIL } from "@/lib/company";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-24 bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.18em] text-copper">
            Contact
          </p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
            Email the team.
          </h2>
          <p className="mt-5 max-w-xl text-muted">
            Write to us from any personal or business email. Click the address
            below to open your mail app and send a message. We typically reply
            within one business day. The company is based in {COMPANY_CITY}.
          </p>

          <a
            href={`mailto:${COMPANY_EMAIL}`}
            className="mt-10 inline-block cursor-pointer font-display text-2xl text-foreground transition hover:text-copper sm:text-3xl"
          >
            {COMPANY_EMAIL}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
