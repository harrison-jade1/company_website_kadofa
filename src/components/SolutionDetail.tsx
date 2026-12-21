import Image from "next/image";
import Link from "next/link";
import type { Solution } from "@/data/solutions";
import { solutions } from "@/data/solutions";
import { Reveal } from "./Reveal";

type Props = {
  solution: Solution;
};

export function SolutionDetail({ solution }: Props) {
  const others = solutions.filter((s) => s.slug !== solution.slug);

  return (
    <article className="pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <Link
            href="/solutions"
            className="text-sm text-muted transition hover:text-copper"
          >
            ← All solutions
          </Link>
          <p className="mt-6 text-sm uppercase tracking-[0.18em] text-copper">
            {solution.eyebrow}
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
            {solution.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            {solution.headline}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal>
            <p className="text-base leading-relaxed text-foreground/90 sm:text-lg">
              {solution.intro}
            </p>
            <ul className="mt-8 space-y-3">
              {solution.highlights.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 border-t border-line pt-3 text-sm text-muted sm:text-[0.95rem]"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/#contact"
              className="mt-10 inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 text-sm font-bold text-white transition hover:bg-accent-strong"
            >
              Contact Us
            </Link>
          </Reveal>

          <Reveal delay={0.1} className="relative aspect-[16/9] overflow-hidden rounded-2xl">
            <Image
              src={solution.image}
              alt={solution.imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
              priority
            />
          </Reveal>
        </div>

        <div className="mt-24 border-t border-line pt-12">
          <p className="text-sm uppercase tracking-[0.18em] text-muted">
            More solutions
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {others.map((item) => (
              <Link
                key={item.slug}
                href={`/solutions/${item.slug}`}
                className="group border-t border-line pt-5 transition hover:border-copper/50"
              >
                <h3 className="font-display text-xl tracking-[-0.02em] transition group-hover:text-copper">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{item.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
