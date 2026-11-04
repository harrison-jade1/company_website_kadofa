import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { roadmap, type RoadmapMark } from "@/data/roadmap";

export const metadata: Metadata = {
  title: "Roadmap · Kevintrolix",
  description:
    "Kevintrolix roadmap since September 2026: what is live now, what is aimed at 2027, and what comes further on.",
};

const markClass: Record<RoadmapMark, string> = {
  Shipped: "text-accent",
  Building: "text-foreground",
  Planned: "text-muted",
};

export default function RoadmapPage() {
  return (
    <div className="pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <Link
            href="/"
            className="text-sm text-muted transition hover:text-accent"
          >
            ← Back home
          </Link>
          <p className="mt-6 text-sm uppercase tracking-[0.2em] text-accent">
            Roadmap
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
            Now. 2027. Further.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Kevintrolix was founded in September 2026. The first stage is what
            is already in motion. 2027 is the first full year, including
            Ketrix. Further is the work after that, with no year attached.
          </p>
        </Reveal>

        <div className="mt-16 space-y-16">
          {roadmap.map((phase, phaseIndex) => (
            <Reveal key={phase.id} delay={0.05 * phaseIndex}>
              <section className="border-t border-line pt-10">
                <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
                  <div>
                    <p className="font-mono text-xs tracking-[0.18em] text-accent">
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
                              className={`font-mono text-[11px] tracking-[0.16em] uppercase ${markClass[item.mark]}`}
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
            Tell us the asset, the chain, and the date you need it live.
          </p>
          <Link
            href="/#contact"
            className="mt-8 inline-flex h-12 items-center justify-center rounded-md bg-accent px-6 text-sm font-semibold text-[#041018] transition hover:bg-accent-strong"
          >
            Contact Us
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
