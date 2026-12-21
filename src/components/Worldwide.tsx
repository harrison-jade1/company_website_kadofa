import Image from "next/image";
import { COMPANY_CITY, COMPANY_TEAM_SIZE } from "@/lib/company";
import { Reveal } from "./Reveal";

const countries = [
  { code: "us", name: "United States" },
  { code: "ca", name: "Canada" },
  { code: "de", name: "Germany" },
  { code: "gb", name: "United Kingdom" },
  { code: "br", name: "Brazil" },
  { code: "ar", name: "Argentina" },
  { code: "rs", name: "Serbia" },
  { code: "pl", name: "Poland" },
  { code: "ua", name: "Ukraine" },
  { code: "in", name: "India" },
  { code: "za", name: "South Africa" },
  { code: "ng", name: "Nigeria" },
  { code: "ke", name: "Kenya" },
  { code: "pk", name: "Pakistan" },
  { code: "sg", name: "Singapore" },
  { code: "jp", name: "Japan" },
] as const;

export function Worldwide() {
  return (
    <section id="worldwide" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="text-sm uppercase tracking-[0.18em] text-copper">
            Team
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
            Based in {COMPANY_CITY}. Team {COMPANY_TEAM_SIZE}.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Headquarters are in San Francisco. The team is mainly remote workers
            from other countries, except the core engineering lead and private
            investors.
          </p>
          <ul className="mt-8 grid grid-cols-4 gap-2 sm:grid-cols-8">
            {countries.map((country) => (
              <li
                key={country.code}
                className="flex h-11 items-center justify-center rounded-lg border border-line bg-surface"
                title={country.name}
              >
                <Image
                  src={`/flags/${country.code}.svg`}
                  alt={country.name}
                  width={36}
                  height={24}
                  className="h-6 w-9 rounded-[2px] object-cover shadow-[0_0_0_1px_rgba(31,28,23,0.08)]"
                />
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="/images/sf-dusk.jpg"
              alt="San Francisco cable car on a downtown street at sunset"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
