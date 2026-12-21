import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { solutions } from "@/data/solutions";
import { COMPANY_NAME, TOKEN_NAME, TOKEN_STANDARD } from "@/lib/company";

export const metadata: Metadata = {
  title: `Solutions · ${COMPANY_NAME}`,
  description: `${COMPANY_NAME} builds AI systems and blockchain products, including tokenization and token development.`,
};

export default function SolutionsPage() {
  return (
    <div className="pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <Link
            href="/#solutions"
            className="text-sm text-muted transition hover:text-copper"
          >
            ← Back to the homepage
          </Link>
          <p className="mt-6 text-sm uppercase tracking-[0.18em] text-copper">
            Solutions
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
            AI systems and blockchain products.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            The same four lines of work are on the homepage. These pages add
            the longer notes for each one.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-10 md:grid-cols-2">
          {solutions.map((item, i) => (
            <Reveal key={item.slug} delay={0.06 * i}>
              <Link href={`/solutions/${item.slug}`} className="group block">
                <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <span className="mt-5 block text-xs tracking-[0.16em] text-copper">
                  0{i + 1}
                </span>
                <h2 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] transition group-hover:text-copper sm:text-2xl">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                  {item.short}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20 border-t border-line pt-12">
          <div className="flex items-start gap-4">
            <Image
              src="/katirx-token.svg"
              alt=""
              width={56}
              height={56}
              className="h-14 w-14"
            />
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-copper">
                In development
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em]">
                {TOKEN_NAME}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                {TOKEN_NAME} is our independent {TOKEN_STANDARD} token. It is
                aimed at a public release in 2027.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
