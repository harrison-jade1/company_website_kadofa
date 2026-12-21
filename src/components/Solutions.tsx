import Image from "next/image";
import Link from "next/link";
import { solutions } from "@/data/solutions";
import { Reveal } from "./Reveal";

export function Solutions() {
  return (
    <section id="solutions" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.18em] text-copper">
            Solutions
          </p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
            AI systems and blockchain products, in one company.
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Kadofa works on two connected lines: applied AI for operations and
            products, and blockchain systems for tokens, assets, and on-chain
            applications.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {solutions.map((item, i) => (
            <Reveal key={item.slug} delay={0.05 * i}>
              <article>
                <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <p className="mt-5 text-xs tracking-[0.16em] text-copper">
                  0{i + 1} · {item.eyebrow}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                  {item.intro}
                </p>
                <ul className="mt-4 space-y-2">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-3 text-sm text-muted"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                      {highlight}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/solutions/${item.slug}`}
                  className="mt-5 inline-flex items-center gap-2 text-sm text-copper"
                >
                  More on {item.title}
                  <span aria-hidden>→</span>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
