import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { roadmap, type RoadmapMark } from "@/data/roadmap";
import { COMPANY_CALENDLY_URL, COMPANY_FOUNDED, COMPANY_NAME } from "@/lib/company";

export const metadata: Metadata = {
  title: `Roadmap · ${COMPANY_NAME}`,
  description: `${COMPANY_NAME} roadmap for hiring and project launches from 2027 through 2030.`,
};

const markClass: Record<RoadmapMark, string> = {
  Shipped: "text-copper",
  Building: "text-foreground",
  Planned: "text-muted",
};

export default function RoadmapPage() {
  return (
    <div className="pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <Link
            href="/#roadmap"
            className="text-sm text-muted transition hover:text-copper"
          >
            ← Back to the homepage
          </Link>
          <p className="mt-6 text-sm uppercase tracking-[0.18em] text-copper">
            Roadmap
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
            Hiring and launches, 2027 to 2030.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            {COMPANY_NAME} was founded in {COMPANY_FOUNDED}. The years ahead
            are a sequence of hiring and public launches.
          </p>
        </Reveal>

        <div className="mt-16 space-y-16">
          {roadmap.map((phase, phaseIndex) => (
            <Reveal key={phase.id} delay={0.05 * phaseIndex}>
              <section className="border-t border-line pt-10">
                <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
                  <div>
                    <p className="text-xs tracking-[0.18em] text-copper">
                      {phase.label}
                    </p>
                    <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
                      {phase.title}
                    </h2>
                  </div>
                  <div>
                    <p className="max-w-xl leading-relaxed text-muted">
                      {phase.summary}
                    </p>
                    <ul className="mt-8 grid gap-4">
                      {phase.items.map((item) => (
                        <li
                          key={item.title}
                          className="rounded-2xl border border-line bg-surface px-5 py-5 sm:px-6"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                            <h3 className="font-display text-lg font-semibold tracking-[-0.02em]">
                              {item.title}
                            </h3>
                            <p
                              className={`text-[11px] tracking-[0.16em] uppercase ${markClass[item.mark]}`}
                            >
                              {item.mark}
                            </p>
                          </div>
                          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                            {item.body}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20 border-t border-line pt-12">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
            Building something on this path?
          </h2>
          <p className="mt-3 max-w-lg text-muted">
            Tell us whether the work is AI, blockchain, or both.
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
