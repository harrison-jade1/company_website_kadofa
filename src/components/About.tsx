import Link from "next/link";
import { Reveal } from "./Reveal";

/** Home teaser only — photos live on /about. */
export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.2em] text-accent">About</p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
            A young company. A battle-tested team.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            We are a startup. Our leaders and remote teammates are all
            seniors from around the world, with real experience coding the
            real world.
          </p>
          <Link
            href="/about"
            className="mt-8 inline-flex h-12 items-center justify-center rounded-md bg-accent px-6 text-sm font-semibold text-[#041018] transition hover:bg-accent-strong"
          >
            View About
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
