import Link from "next/link";
import { Reveal } from "./Reveal";

/** Home teaser only — the full stack lives on /stack. */
export function Stack() {
  return (
    <section id="stack" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.2em] text-accent">
            Technology
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
            Eight layers, from the asset to the audit.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Issuance, identity, chains, and the systems that keep a tokenized
            asset honest in production.
          </p>
          <Link
            href="/stack"
            className="mt-8 inline-flex h-12 items-center justify-center rounded-md bg-accent px-6 text-sm font-semibold text-[#041018] transition hover:bg-accent-strong"
          >
            View stack
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
