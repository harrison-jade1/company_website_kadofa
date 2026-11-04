"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { roadmap, type RoadmapMark } from "@/data/roadmap";

const markClass: Record<RoadmapMark, string> = {
  Shipped: "text-accent",
  Building: "text-foreground",
  Planned: "text-muted",
};

const stageFilms: Record<string, string[]> = {
  now: [
    "/videos/roadmap/now-discuss.mp4",
    "/videos/roadmap/now-client.mp4",
    "/videos/roadmap/now-coffee.mp4",
    "/videos/roadmap/now-office.mp4",
  ],
  "2027": [
    "/videos/roadmap/2027-typing.mp4",
    "/videos/roadmap/2027-ketrix.mp4",
    "/videos/roadmap/2027-call.mp4",
    "/videos/roadmap/2027-standup.mp4",
  ],
  further: [
    "/videos/roadmap/further-lake.mp4",
    "/videos/roadmap/further-energy.mp4",
    "/videos/roadmap/further-ridge.mp4",
  ],
};

function StageList({ phaseId }: { phaseId: string }) {
  const phase = roadmap.find((item) => item.id === phaseId);
  if (!phase) return null;

  return (
    <ul className="grid gap-3">
      {phase.items.map((item) => (
        <li
          key={item.title}
          className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-1 border-t border-line/80 pt-3"
        >
          <span className="font-display text-base font-semibold tracking-[-0.02em] sm:text-lg">
            {item.title}
          </span>
          <span
            className={`font-mono text-[11px] tracking-[0.14em] uppercase ${markClass[item.mark]}`}
          >
            {item.mark}
          </span>
          <p className="col-span-2 text-sm leading-relaxed text-muted">
            {item.line}
          </p>
        </li>
      ))}
    </ul>
  );
}

function StaticRoadmap() {
  return (
    <section id="roadmap" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-sm uppercase tracking-[0.2em] text-accent">Roadmap</p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
          Now. 2027. Further.
        </h2>
        <div className="mt-14 grid gap-8">
          {roadmap.map((phase) => (
            <article
              key={phase.id}
              className="overflow-hidden rounded-2xl border border-line bg-surface"
            >
              <img
                src={phase.image}
                alt={phase.imageAlt}
                className="aspect-video w-full object-cover"
              />
              <div className="p-5 sm:p-8">
                <p className="font-mono text-xs tracking-[0.18em] text-accent">
                  {phase.label}
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em]">
                  {phase.title}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                  {phase.summary}
                </p>
                <div className="mt-6">
                  <StageList phaseId={phase.id} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Roadmap() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(0);
  const [clip, setClip] = useState(0);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66.666%"]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = value < 0.28 ? 0 : value < 0.72 ? 1 : 2;
    setActive((current) => (current === next ? current : next));
  });

  useEffect(() => {
    setClip(0);
  }, [active]);

  const stage = roadmap[active];
  const playlist = stageFilms[stage.id] ?? stageFilms.now;
  const film = playlist[clip] ?? playlist[0];

  useEffect(() => {
    const el = videoRef.current;
    if (!el || reduce) return;
    const onEnded = () => {
      if (!el.duration || el.currentTime < el.duration - 0.4) return;
      setClip((current) => (current + 1) % playlist.length);
    };
    el.addEventListener("ended", onEnded);
    el.play().catch(() => {});
    return () => el.removeEventListener("ended", onEnded);
  }, [film, playlist.length, reduce]);

  if (reduce) return <StaticRoadmap />;

  function focusStage(index: number) {
    const section = sectionRef.current;
    if (!section) return;
    const distance = section.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: section.offsetTop + distance * (index / (roadmap.length - 1)),
      behavior: "smooth",
    });
  }

  return (
    <section ref={sectionRef} id="roadmap" className="relative h-[320vh]">
      <div className="sticky top-16 flex h-[calc(100svh-4rem)] flex-col overflow-hidden border-t border-line bg-background sm:top-[4.25rem] sm:h-[calc(100svh-4.25rem)]">
        <video
          key={film}
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src={film}
          muted
          playsInline
          preload="auto"
          aria-hidden
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,7,11,0.78)_0%,rgba(5,7,11,0.22)_32%,rgba(5,7,11,0.05)_58%,rgba(5,7,11,0.28)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,11,0.7)_0%,rgba(5,7,11,0)_24%,rgba(5,7,11,0)_68%,rgba(5,7,11,0.72)_100%)]" />

        <div className="relative z-10 mx-auto flex w-full max-w-6xl items-end justify-between gap-6 px-5 pt-8 sm:px-8 sm:pt-10">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-accent">
              Roadmap
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Now. 2027. Further.
            </h2>
          </div>
          <Link
            href="/roadmap"
            className="hidden shrink-0 text-sm text-muted transition hover:text-accent sm:inline"
          >
            Read the notes
          </Link>
        </div>

        <div className="relative z-10 min-h-0 flex-1">
          <motion.div style={{ x }} className="flex h-full w-[300%]">
            {roadmap.map((phase) => (
              <div
                key={phase.id}
                className="flex h-full w-1/3 items-center px-5 sm:px-8"
              >
                <div className="mx-auto flex h-full w-full max-w-6xl flex-col justify-end gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div className="max-w-xs">
                    <p className="font-display text-5xl font-semibold tracking-[-0.04em] text-accent sm:text-7xl">
                      {phase.label}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-foreground/80 sm:text-base">
                      {phase.summary}
                    </p>
                  </div>
                  <div className="max-h-[min(52vh,26rem)] w-full max-w-md overflow-y-auto rounded-2xl border border-line bg-background/75 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-6">
                    <StageList phaseId={phase.id} />
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-6 sm:px-8 sm:pb-8">
          <div className="mb-4 h-px w-full bg-white/15">
            <motion.div
              style={{ width: bar }}
              className="h-px bg-accent shadow-[0_0_12px_var(--glow)]"
            />
          </div>
          <div className="flex items-center justify-between gap-3">
            {roadmap.map((phase, index) => (
              <button
                key={phase.id}
                type="button"
                onClick={() => focusStage(index)}
                className={`font-mono text-[11px] tracking-[0.16em] uppercase transition ${
                  active === index
                    ? "text-accent"
                    : "text-foreground/70 hover:text-foreground"
                }`}
              >
                {phase.label}
              </button>
            ))}
            <Link
              href="/roadmap"
              className="font-mono text-[11px] tracking-[0.16em] text-foreground/70 uppercase transition hover:text-accent sm:hidden"
            >
              Notes
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
