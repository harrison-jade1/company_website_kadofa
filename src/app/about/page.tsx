import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { CompanyStance } from "@/components/CompanyStance";
import { LinkedInIconLink } from "@/components/LinkedInIconLink";
import { Reveal } from "@/components/Reveal";
import { founder, leaders } from "@/data/founders";
import {
  COMPANY_CALENDLY_URL,
  COMPANY_CITY,
  COMPANY_FOUNDED,
  COMPANY_NAME,
  COMPANY_RAISED,
  COMPANY_TEAM_SIZE,
} from "@/lib/company";

export const metadata: Metadata = {
  title: `About · ${COMPANY_NAME}`,
  description: `${COMPANY_NAME} is an AI and blockchain company based in ${COMPANY_CITY}, founded in ${COMPANY_FOUNDED}.`,
};

export default function AboutPage() {
  return (
    <div className="pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <Link
            href="/"
            className="text-sm text-muted transition hover:text-copper"
          >
            ← Back home
          </Link>
          <p className="mt-6 text-sm uppercase tracking-[0.18em] text-copper">
            About
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
            An AI and blockchain company in {COMPANY_CITY}.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            {COMPANY_NAME} was founded in {COMPANY_FOUNDED}. The team is{" "}
            {COMPANY_TEAM_SIZE} people. The company has raised {COMPANY_RAISED}{" "}
            so far. The work is applied AI and blockchain.
          </p>
          <CompanyStance className="mt-8" />
        </Reveal>

        <Reveal delay={0.08} className="mt-12">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Headquarters", value: COMPANY_CITY },
              { label: "Founded", value: COMPANY_FOUNDED },
              { label: "Team", value: "Around 50" },
              { label: "Raised", value: COMPANY_RAISED },
            ].map((item) => (
              <div key={item.label} className="border-t border-line pt-5">
                <p className="text-xs uppercase tracking-[0.18em] text-muted">
                  {item.label}
                </p>
                <p className="mt-2 font-display text-xl tracking-[-0.02em] sm:text-2xl">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <section className="mt-20">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.18em] text-copper">
              Founder
            </p>
          </Reveal>
          <Reveal delay={0.06} className="mt-6">
            <article className="flex flex-col gap-6 rounded-2xl border border-line bg-surface px-5 py-6 sm:flex-row sm:items-start sm:px-8 sm:py-8">
              {founder.photo ? (
                <Image
                  src={founder.photo}
                  alt={founder.name}
                  width={176}
                  height={176}
                  className="h-32 w-32 rounded-2xl object-cover sm:h-44 sm:w-44"
                />
              ) : null}
              <div>
                <div className="flex items-center gap-3">
                  <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                    {founder.name}
                  </h2>
                  {founder.linkedin ? (
                    <LinkedInIconLink
                      href={founder.linkedin}
                      label={`${founder.name} on LinkedIn`}
                    />
                  ) : null}
                </div>
                <p className="mt-2 text-sm text-copper">{founder.role}</p>
                <p className="mt-4 max-w-xl leading-relaxed text-muted">
                  {founder.bio}
                </p>
              </div>
            </article>
          </Reveal>
        </section>

        <section className="mt-20">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.18em] text-copper">
              Leadership
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              Decision makers
            </h2>
            <p className="mt-3 max-w-xl text-muted">
              Other decision makers are the CEO, investors, and core engineering
              lead. Their profiles are kept private.
            </p>
          </Reveal>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-base text-foreground">
            {leaders.map((person) => (
              <li key={person.role}>{person.role}</li>
            ))}
          </ul>
        </section>

        <Reveal className="mt-24 border-t border-line pt-12">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
            Want to work with us?
          </h2>
          <p className="mt-3 max-w-lg text-muted">
            Tell us what you are building. We typically reply within one
            business day.
          </p>
          <a
            href={COMPANY_CALENDLY_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 text-sm font-bold text-white transition hover:bg-accent-strong"
          >
            Book a call
          </a>
        </Reveal>
      </div>
    </div>
  );
}
