import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { solutions } from "@/data/solutions";

export const metadata: Metadata = {
  title: "Solutions · Kevintrolix",
  description:
    "Kevintrolix builds tokenization, token platforms, and blockchain services. Ketrix, our token, is in development for a CoinMarketCap release in 2027.",
};

export default function SolutionsPage() {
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
            Solutions
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
            Three ways we help you go live on-chain.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Crypto and tokens, used the way people already live and work —
            a purchase, a paycheck, a tool, a gift.
          </p>
        </Reveal>

        <Reveal delay={0.06} className="mt-12">
          <figure>
            <div className="overflow-hidden rounded-2xl border border-line bg-black">
              <video
                className="aspect-video w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="A woman walks outside using her phone, engineers receive tokens as they ship work, a cleaner mops through a quiet checkout, a man gives flowers paid in ether, then meals, mopping, flowers, and the team play together."
              >
                <source src="/videos/solutions-life-5.mp4" type="video/mp4" />
              </video>
            </div>
          </figure>
        </Reveal>

        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {solutions.map((item, i) => (
            <Reveal key={item.slug} delay={0.08 * i}>
              <Link
                href={`/solutions/${item.slug}`}
                className="group relative block border-t border-line pt-6 outline-none transition focus-visible:ring-2 focus-visible:ring-accent/60"
              >
                <span className="font-mono text-xs text-accent/80">
                  0{i + 1}
                </span>
                <h2 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] transition group-hover:text-accent sm:text-2xl">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                  {item.short}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm text-accent opacity-80 transition group-hover:opacity-100">
                  View details
                  <span
                    aria-hidden
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
                <div className="mt-4 h-px w-12 bg-accent/50 transition-all duration-500 group-hover:w-20" />
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20 border-t border-line pt-12">
          <p className="text-sm uppercase tracking-[0.2em] text-accent">
            In development
          </p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            Ketrix, plus the work beside client delivery.
          </h2>
          <div className="mt-8 grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">
                Ketrix
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                Ketrix is our token, now in development. It is ready to release
                to CoinMarketCap in 2027.
              </p>
              <Link
                href="/#roadmap"
                className="mt-4 inline-flex items-center gap-2 text-sm text-accent"
              >
                See the roadmap
                <span aria-hidden>→</span>
              </Link>
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">
                AI and side projects
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                We are also building several AI projects and small side
                projects alongside the core platform work.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
