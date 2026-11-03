import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { stackLayers } from "@/data/stack";

export const metadata: Metadata = {
  title: "Stack · Kevintrolix",
  description:
    "The Kevintrolix technology stack — from RWA tokenization and chains to backend, web3, data, infrastructure, and security.",
};

export default function StackPage() {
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
            Technology
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">
            Eight layers, from the asset to the audit.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            Issuance, identity, chains, and the systems that keep a tokenized
            asset honest in production.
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
                aria-label="Blade Morgan walks into the office, has tea, and starts work while engineering managers discuss. Code the Real World."
              >
                <source src="/videos/stack-morning.mp4" type="video/mp4" />
              </video>
            </div>
          </figure>
        </Reveal>

        <Reveal delay={0.08} className="mt-14">
          <ol className="relative">
            <span
              className="absolute bottom-6 left-[5px] top-6 w-px bg-gradient-to-b from-accent via-accent/35 to-transparent"
              aria-hidden
            />
            {stackLayers.map((layer, index) => (
              <li
                key={layer.name}
                className="relative grid gap-3 border-b border-line/80 py-5 sm:grid-cols-[240px_1fr] sm:items-center sm:gap-8"
              >
                <div className="flex items-center gap-4">
                  <span
                    className="relative z-10 h-2.5 w-2.5 shrink-0 rounded-full bg-accent shadow-[0_0_12px_var(--glow)]"
                    aria-hidden
                  />
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.16em] text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h2 className="font-display text-lg font-semibold tracking-[-0.02em] sm:text-xl">
                      {layer.name}
                    </h2>
                  </div>
                </div>
                <ul className="flex flex-wrap gap-2 pl-6 sm:pl-0">
                  {layer.tools.map((tool) => (
                    <li
                      key={tool}
                      className="rounded-md border border-line bg-surface px-3 py-1.5 font-mono text-xs text-foreground sm:text-sm"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </div>
  );
}
