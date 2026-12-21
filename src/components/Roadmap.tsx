import Image from "next/image";
import { TOKEN_NAME, TOKEN_STANDARD } from "@/lib/company";
import { roadmap, type RoadmapMark } from "@/data/roadmap";
import { Reveal } from "./Reveal";

const markClass: Record<RoadmapMark, string> = {
  Shipped: "text-copper",
  Building: "text-foreground",
  Planned: "text-muted",
};

export function Roadmap() {
  return (
    <section id="roadmap" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.18em] text-copper">
            Roadmap
          </p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
            Hiring and launches, 2027 to 2030.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            The public plan is straightforward: hire against delivery, and
            launch AI and blockchain projects on a yearly path through 2030.
          </p>
        </Reveal>

        <div className="mt-14 space-y-8">
          {roadmap.map((phase, index) => (
            <Reveal key={phase.id} delay={0.04 * index}>
              <article className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
                <p className="text-xs tracking-[0.16em] text-copper">
                  {phase.label}
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em]">
                  {phase.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                  {phase.summary}
                </p>
                <ul className="mt-6 grid gap-4 md:grid-cols-2">
                  {phase.items.map((item) => (
                    <li key={item.title} className="border-t border-line pt-3">
                      <div className="flex items-baseline justify-between gap-3">
                        <p className="font-display text-base font-semibold">
                          {item.title}
                        </p>
                        <p
                          className={`text-[11px] uppercase tracking-[0.14em] ${markClass[item.mark]}`}
                        >
                          {item.mark}
                        </p>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {item.body}
                      </p>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <div className="flex items-center gap-4 rounded-2xl border border-line bg-surface px-5 py-4">
            <Image
              src="/katirx-token.svg"
              alt=""
              width={48}
              height={48}
              className="h-12 w-12"
            />
            <p className="text-sm leading-relaxed text-muted">
              {TOKEN_NAME} is our independent {TOKEN_STANDARD} token, still in
              development and aimed at a public release in 2027.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
