import Link from "next/link";
import { Reveal } from "./Reveal";

/** Home teaser only — the film and solution list live on /solutions. */
export function Solutions() {
  return (
    <section id="solutions" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.2em] text-accent">
            Solutions
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
            Three ways we help you go live on-chain.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            We partner with founders and institutions who need serious
            engineering — not slideware.
          </p>
          <Link
            href="/solutions"
            className="mt-8 inline-flex h-12 items-center justify-center rounded-md bg-accent px-6 text-sm font-semibold text-[#041018] transition hover:bg-accent-strong"
          >
            View solutions
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
