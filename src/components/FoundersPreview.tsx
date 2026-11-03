import Image from "next/image";
import Link from "next/link";
import { Reveal } from "./Reveal";
import { TeamPortrait } from "./TeamPortrait";
import { leaders, teamGroupPhoto } from "@/data/founders";

export function FoundersPreview() {
  return (
    <section id="team" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.2em] text-accent">Team</p>
          <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="max-w-xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
              The people shipping Kevintrolix.
            </h2>
            <Link
              href="/founders"
              className="shrink-0 text-sm text-accent transition hover:text-accent-strong"
            >
              Meet leadership →
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="mt-12">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line">
            <Image
              src={teamGroupPhoto.src}
              alt={teamGroupPhoto.alt}
              fill
              className="object-cover object-center"
              sizes="(max-width: 1152px) 100vw, 1152px"
              priority
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/85 to-transparent px-5 py-5 sm:px-8 sm:py-6">
              <p className="font-display text-lg tracking-[-0.02em] sm:text-xl">
                Kevintrolix team
              </p>
              <p className="mt-1 text-sm text-muted">
                One uniform. One remote-first crew across AI, blockchain, and
                RWA.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {leaders.map((person, i) => (
            <Reveal key={person.name} delay={0.06 * i}>
              <Link
                href="/founders"
                className="group block overflow-hidden rounded-2xl border border-line bg-surface transition hover:border-accent/40"
              >
                <div className="relative">
                  <TeamPortrait
                    src={person.image}
                    alt={person.name}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    rounded="rounded-none border-0"
                    imageClassName={person.portraitClass}
                    className="transition duration-700 group-hover:brightness-110"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/70 to-transparent px-4 pb-4 pt-16">
                    <h3 className="font-display text-lg font-semibold tracking-[-0.02em]">
                      {person.name}
                    </h3>
                    <p className="mt-0.5 text-sm text-accent">{person.role}</p>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
