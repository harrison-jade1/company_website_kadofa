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
  const [hero, ...rest] = solution.gallery;

  return (
    <article className="pb-24">
      <section className="relative min-h-[70svh] overflow-hidden pt-24">
        <div className="absolute inset-0">
          <video
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden
          >
            <source src={solution.videoSrc} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,11,0.62)_0%,rgba(5,7,11,0.78)_50%,rgba(5,7,11,0.98)_100%)]" />
        </div>

        <div className="relative mx-auto flex min-h-[70svh] max-w-6xl flex-col justify-end px-5 pb-16 sm:px-8 sm:pb-20">
          <Reveal>
            <Link
              href="/solutions"
              className="text-sm text-muted transition hover:text-accent"
            >
              ← All solutions
            </Link>
            <p className="mt-6 text-sm uppercase tracking-[0.2em] text-accent">
              {solution.eyebrow}
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
              {solution.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
              {solution.headline}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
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
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/#contact"
              className="mt-10 inline-flex h-12 items-center justify-center rounded-md bg-accent px-6 text-sm font-semibold text-[#041018] transition hover:bg-accent-strong"
            >
              Contact Us
            </Link>
          </Reveal>

          {hero ? (
            <Reveal delay={0.1} className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line">
              <Image
                src={hero.src}
                alt={hero.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority
              />
            </Reveal>
          ) : null}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
            In the field
          </h2>
          <p className="mt-3 max-w-xl text-muted">
            Real assets, real teams, real conversations — the work behind
            on-chain products.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((image, i) => (
            <Reveal
              key={image.src}
              delay={0.05 * i}
              className={`relative overflow-hidden rounded-xl border border-line ${
                i === 0 ? "sm:col-span-2 lg:col-span-2 lg:row-span-2" : ""
              }`}
            >
              <div
                className={`relative ${
                  i === 0 ? "aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[420px]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition duration-700 hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-6xl px-5 sm:px-8">
        <div className="border-t border-line pt-12">
          <p className="text-sm uppercase tracking-[0.2em] text-muted">
            More solutions
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {others.map((item) => (
              <Link
                key={item.slug}
                href={`/solutions/${item.slug}`}
                className="group border-t border-line pt-5 transition hover:border-accent/50"
              >
                <h3 className="font-display text-xl tracking-[-0.02em] transition group-hover:text-accent">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{item.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
