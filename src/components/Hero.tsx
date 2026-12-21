"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  COMPANY_CALENDLY_URL,
  COMPANY_CITY,
  COMPANY_FOUNDED,
  COMPANY_NAME,
  COMPANY_RAISED,
  COMPANY_TEAM_SIZE,
} from "@/lib/company";

const scenes = [
  {
    src: "/images/sf-day.jpg",
    alt: "Golden Gate Bridge over the bay in San Francisco",
  },
  {
    src: "/images/sf-night.jpg",
    alt: "San Francisco Ferry Building and downtown buildings beside the water",
  },
  {
    src: "/images/developers-discuss.jpg",
    alt: "Developers discussing code together around a computer",
  },
];

export function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % scenes.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      {scenes.map((scene, sceneIndex) => (
        <Image
          key={scene.src}
          src={scene.src}
          alt={scene.alt}
          fill
          priority={sceneIndex === 0}
          className={`object-cover transition-opacity duration-[1800ms] ease-in-out ${
            sceneIndex === index ? "opacity-100" : "opacity-0"
          }`}
          sizes="100vw"
        />
      ))}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,18,28,0.38)_0%,rgba(12,18,28,0.22)_40%,rgba(12,18,28,0.74)_100%)]" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-32">
        <p className="text-sm uppercase tracking-[0.18em] text-white/75">
          {COMPANY_NAME} · {COMPANY_CITY}
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-white sm:text-6xl md:text-7xl">
          AI and blockchain, built for real work.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
          A San Francisco company that designs and ships AI systems and
          blockchain products — from internal tools and models to smart
          contracts and tokenized assets.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={COMPANY_CALENDLY_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-bold text-accent transition hover:bg-background"
          >
            Book a call
          </a>
          <a
            href="#solutions"
            className="inline-flex h-12 items-center justify-center rounded-full border border-white/40 px-6 text-sm text-white transition hover:bg-white/10"
          >
            See what we build
          </a>
        </div>
        <p className="mt-12 text-xs uppercase tracking-[0.18em] text-white/70">
          Founded {COMPANY_FOUNDED} · Team {COMPANY_TEAM_SIZE} · {COMPANY_RAISED}{" "}
          raised
        </p>
      </div>
    </section>
  );
}
