import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { TeamPortrait } from "@/components/TeamPortrait";
import { founder, leaders, teamGroupPhoto } from "@/data/founders";

export const metadata: Metadata = {
  title: "About · Kevintrolix",
  description:
    "Kevintrolix is a startup. Our leaders and remote teammates are seniors from around the world, with real experience coding the real world.",
};

export default function AboutPage() {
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
            About
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
            A young company. A battle-tested team.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Kevintrolix launched in September 2026 as a US-based, remote-first
            startup. Our leaders and remote teammates are all seniors, from
            across the world, with real experience coding the real world.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-12">
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              { label: "Headquarters", value: "United States" },
              { label: "Model", value: "Remote-first" },
              { label: "Focus", value: "AI · Blockchain · RWA" },
            ].map((item) => (
              <div
                key={item.label}
                className="border-t border-line pt-5"
              >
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

        <Reveal delay={0.1} className="mt-16">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line">
            <Image
              src={teamGroupPhoto.src}
              alt={teamGroupPhoto.alt}
              fill
              className="object-cover object-center"
              sizes="(max-width: 1152px) 100vw, 1152px"
              priority
            />
          </div>
          <p className="mt-4 text-sm text-muted">
            The Kevintrolix crew in company uniform.
          </p>
        </Reveal>

        <section className="mt-20">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.2em] text-accent">
              Founder
            </p>
          </Reveal>
          <Reveal delay={0.06} className="mt-6">
            <article className="overflow-hidden rounded-2xl border border-line bg-surface md:grid md:grid-cols-[minmax(220px,280px)_1fr] md:items-center">
              <TeamPortrait
                src={founder.image}
                alt={founder.name ? `${founder.name}, ${founder.role}` : founder.role}
                sizes="280px"
                rounded="rounded-none border-0"
                priority
              />
              <div className="px-5 py-6 sm:px-8 sm:py-8">
                {founder.name ? (
                  <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                    {founder.name}
                  </h2>
                ) : null}
                <p className={`text-sm text-accent ${founder.name ? "mt-2" : ""}`}>
                  {founder.role}
                </p>
                <p className="mt-4 max-w-xl leading-relaxed text-muted">
                  {founder.bio}
                </p>
              </div>
            </article>
          </Reveal>
        </section>

        <section className="mt-20">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.2em] text-accent">
              Leadership
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              Decision makers
            </h2>
            <p className="mt-3 max-w-xl text-muted">
              The four leaders steering people, partnerships, operations, and
              engineering.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
            {leaders.map((person, i) => (
              <Reveal key={person.name} delay={0.06 * i} className="h-full">
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface">
                  <div className="mx-auto w-[84%] max-w-[220px] pt-4">
                    <TeamPortrait
                      src={person.image}
                      alt={`${person.name}, ${person.role}`}
                      sizes="220px"
                      rounded="rounded-xl"
                      imageClassName={person.portraitClass}
                      priority={i < 2}
                    />
                  </div>
                  <div className="mt-auto border-t border-line px-4 py-4">
                    <h3 className="font-display text-lg font-semibold tracking-[-0.02em]">
                      {person.name}
                    </h3>
                    <p className="mt-1 text-sm text-accent">{person.role}</p>
                    <p className="mt-2 text-xs text-muted">{person.focus}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <Reveal className="mt-24 border-t border-line pt-12">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
            Want to work with us?
          </h2>
          <p className="mt-3 max-w-lg text-muted">
            Tell us what you&apos;re building — we typically reply within one
            business day.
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
