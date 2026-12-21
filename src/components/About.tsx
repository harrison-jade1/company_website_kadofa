import Image from "next/image";
import {
  COMPANY_CITY,
  COMPANY_FOUNDED,
  COMPANY_NAME,
  COMPANY_RAISED,
  COMPANY_TEAM_SIZE,
} from "@/lib/company";
import { founder, leaders } from "@/data/founders";
import { CompanyStance } from "./CompanyStance";
import { LinkedInIconLink } from "./LinkedInIconLink";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.18em] text-copper">About</p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
            An AI and blockchain company in {COMPANY_CITY}.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {COMPANY_NAME} was founded in {COMPANY_FOUNDED}. The team is{" "}
            {COMPANY_TEAM_SIZE} people. The company has raised {COMPANY_RAISED}{" "}
            so far. The work is applied AI and blockchain. The team is mainly
            remote workers from other countries, except the core engineering
            lead and private investors.
          </p>
          <CompanyStance className="mt-8" />
        </Reveal>

        <Reveal delay={0.08} className="mt-12">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Headquarters", value: COMPANY_CITY },
              { label: "Founded", value: COMPANY_FOUNDED },
              { label: "Team", value: "Around 50" },
              { label: "Raised", value: COMPANY_RAISED },
            ].map((item) => (
              <div key={item.label} className="border-t border-line pt-5">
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

        <Reveal delay={0.1} className="mt-14">
          <article className="flex flex-col gap-6 rounded-2xl border border-line bg-background px-5 py-6 sm:flex-row sm:items-start sm:px-8 sm:py-8">
            {founder.photo ? (
              <Image
                src={founder.photo}
                alt={founder.name}
                width={144}
                height={144}
                className="h-28 w-28 rounded-2xl object-cover sm:h-36 sm:w-36"
              />
            ) : null}
            <div>
              <p className="text-sm text-copper">{founder.role}</p>
              <div className="mt-2 flex items-center gap-3">
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em]">
                  {founder.name}
                </h3>
                {founder.linkedin ? (
                  <LinkedInIconLink
                    href={founder.linkedin}
                    label={`${founder.name} on LinkedIn`}
                  />
                ) : null}
              </div>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">
                {founder.bio}
              </p>
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.12} className="mt-10">
          <p className="text-sm uppercase tracking-[0.18em] text-copper">
            Decision makers
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Other decision makers are the CEO, investors, and core engineering
            lead. Their profiles are kept private.
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-base text-foreground">
            {leaders.map((person) => (
              <li key={person.role}>{person.role}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
