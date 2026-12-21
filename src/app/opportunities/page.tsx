import type { Metadata } from "next";
import Link from "next/link";
import { ApplyForm } from "@/components/ApplyForm";
import { Reveal } from "@/components/Reveal";
import { closedRoles, roles } from "@/data/roles";
import { COMPANY_NAME } from "@/lib/company";

export const metadata: Metadata = {
  title: `Opportunities · ${COMPANY_NAME}`,
  description: `Listed roles at ${COMPANY_NAME}. Applications are reviewed selectively.`,
};

export default function OpportunitiesPage() {
  return (
    <div className="pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <Link
            href="/"
            className="text-sm text-muted transition hover:text-copper"
          >
            ← Back home
          </Link>
          <p className="mt-6 text-sm uppercase tracking-[0.18em] text-copper">
            Roles
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
            Opportunities
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Hiring is selective. Roles listed here are reviewed as the company
            needs them.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            Nine listed roles. Part-time is open on most seats. Product Designer
            and Head of Engineering are full-time only.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            Special roles such as protocol engineer and similar seats are hired
            directly by the HR team through other channels, not through this
            page.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            Full-time annual salary ranges below are a general proposal for US
            and Europe based talents. We can discuss and agree on a lower or
            higher range than mentioned here.
          </p>
        </Reveal>

        <div className="mt-16 flex flex-col gap-6">
          {roles.map((role, index) => (
            <Reveal key={role.title} delay={0.04 * index}>
              <article
                id={role.title.toLowerCase().replace(/\s+/g, "-")}
                className="rounded-2xl border border-line bg-surface px-5 py-6 sm:px-8 sm:py-8"
              >
                <p className="text-xs uppercase tracking-[0.16em] text-copper">
                  {role.code} · {role.track}
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
                  {role.title}
                </h2>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted">{role.summary}</p>
                <h3 className="mt-8 text-xs uppercase tracking-[0.18em] text-muted">Responsibilities</h3>
                <ul className="mt-3 max-w-3xl list-disc space-y-2 pl-5 text-sm leading-relaxed marker:text-copper">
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
                <h3 className="mt-8 text-xs uppercase tracking-[0.18em] text-muted">
                  Full-time annual salary
                </h3>
                <ul className="mt-3 max-w-xl space-y-1.5 text-sm leading-relaxed">
                  {role.bands.map((band) => (
                    <li key={band.level}>
                      <span className="text-muted">{band.level}: </span>
                      {band.salary}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-muted">{role.employmentNote}</p>
                <ApplyForm
                  role={role.title}
                  levels={role.levels}
                  fullTimeOnly={role.partTime === null}
                  requiresGithub={role.requiresGithub}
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
            Protocol engineer and other special roles are not listed here; HR
            hires those people through other channels.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {closedRoles.map((title) => (
              <li
                key={title}
                className="rounded-full border border-line px-3 py-1.5 text-sm text-muted"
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
