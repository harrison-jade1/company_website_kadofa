"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { HeroBadge } from "./HeroBadge";

const VIDEO_SRC =
  "https://videos.pexels.com/video-files/3129671/3129671-uhd_2560_1440_30fps.mp4";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0">
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster=""
          aria-hidden
        >
          <source src={VIDEO_SRC} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,11,0.55)_0%,rgba(5,7,11,0.72)_45%,rgba(5,7,11,0.96)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(61,206,255,0.18),transparent_50%)]" />
        <div className="grid-glow absolute inset-0 opacity-60" />
      </div>

      <div className="pointer-events-none absolute left-1/2 top-24 -translate-x-1/2 lg:left-auto lg:right-[8%] lg:top-[18%] lg:translate-x-0 xl:right-[12%]">
        <HeroBadge />
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-32">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <Image
            src="/logo-mark.png"
            alt=""
            width={390}
            height={408}
            priority
            className="mb-6 h-16 w-16 object-contain sm:h-20 sm:w-20"
          />
          <p className="font-display text-4xl font-semibold tracking-[-0.04em] text-foreground sm:text-6xl md:text-7xl lg:text-8xl">
            Kevin<span className="text-accent">trolix</span>
          </p>
          <h1 className="mt-5 max-w-2xl font-display text-2xl font-medium leading-tight tracking-[-0.02em] text-foreground/95 sm:text-4xl">
            Code the Real World.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            A US-based, remote-first studio shipping token platforms, smart
            contracts, and chain infrastructure for the next wave of on-chain
            assets.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center rounded-md bg-accent px-6 text-sm font-semibold text-[#041018] transition hover:bg-accent-strong"
            >
              Contact Us
            </a>
            <a
              href="/solutions"
              className="inline-flex h-12 items-center justify-center rounded-md border border-line px-6 text-sm text-foreground transition hover:border-accent/40 hover:bg-accent-dim"
            >
              Explore solutions
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-14 flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-muted"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inset-0 rounded-full bg-accent animate-pulse-ring" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-accent" />
          </span>
          Remote-first · Founded 2026
        </motion.div>
      </div>
    </section>
  );
}
