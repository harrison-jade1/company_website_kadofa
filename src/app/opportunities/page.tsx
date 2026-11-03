import type { Metadata } from "next";
import Link from "next/link";
import { ApplyForm } from "@/components/ApplyForm";
import { Reveal } from "@/components/Reveal";
import { closedRoles, roles } from "@/data/roles";

export const metadata: Metadata = {
  title: "Opportunities · Kevintrolix",
  description:
    "Open roles at Kevintrolix across smart contracts, Web3 product, design, and delivery. Part-time is open on most seats.",
};

export default function OpportunitiesPage() {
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
            Hiring
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
            Opportunities
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Seven open roles. Part-time is open on most seats. Product Designer
            and Head of Engineering are full-time only.
          </p>
        </Reveal>

        <Reveal delay={0.06} className="mt-12">
          <div className="overflow-hidden rounded-2xl border border-line bg-black">
            <video
              className="aspect-video w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Hiring: HR talks with a candidate online, the candidate reads the role and asks questions, a technical assessment plays across several screens, then the contract is signed, hands are shaken, and onboarding begins."
            >
              <source src="/videos/hiring-process.mp4" type="video/mp4" />
            </video>
          </div>
        </Reveal>

        <div className="mt-16 flex flex-col gap-6">
          {roles.map((role, index) => (
            <Reveal key={role.title} delay={0.04 * index}>
              <article
                id={role.title.toLowerCase().replace(/\s+/g, "-")}
                className="rounded-2xl border border-line bg-surface px-5 py-6 sm:px-8 sm:py-8"
              >
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                  {role.code} · {role.track}
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
                  {role.title}
                </h2>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted">{role.summary}</p>
                <h3 className="mt-8 text-xs uppercase tracking-[0.18em] text-muted">Responsibilities</h3>
                <ul className="mt-3 max-w-3xl list-disc space-y-2 pl-5 text-sm leading-relaxed marker:text-accent">
                  {role.responsibilities.map((item) => (
                    <li key={item} className="pl-1">
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 max-w-3xl text-sm leading-relaxed">
                  <span className="text-muted">{role.stackLabel}: </span>
                  {role.stack}
                </p>
                <p className="mt-6 text-sm text-muted">{role.employmentNote}</p>
                <ApplyForm
                  role={role.title}
                  levels={role.levels}
                  fullTimeOnly={role.partTime === null}
                />
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16 border-t border-line pt-10">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.03em]">
            Not open
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            These seats are full. We will update this page if one opens.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {closedRoles.map((title) => (
              <li
                key={title}
                className="rounded-md border border-line px-3 py-1.5 text-sm text-muted"
              >
                {title}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </div>
  );
}
