"use client";

import { motion, useReducedMotion } from "framer-motion";

const seats = [
  { id: "us", x: 250, y: 236, label: "United States", lx: 262, ly: 214 },
  { id: "ca", x: 214, y: 156, label: "Canada", lx: 226, ly: 140 },
  { id: "br", x: 330, y: 470, label: "Brazil", lx: 176, ly: 454 },
  { id: "uk", x: 708, y: 168, label: "United Kingdom", lx: 612, ly: 148 },
  { id: "eu", x: 830, y: 206, label: "Europe", lx: 844, ly: 186 },
  { id: "af", x: 868, y: 408, label: "East Africa", lx: 884, ly: 430 },
  { id: "me", x: 1024, y: 286, label: "Gulf", lx: 1036, ly: 268 },
  { id: "in", x: 1168, y: 328, label: "South Asia", lx: 1104, ly: 356 },
  { id: "sea", x: 1296, y: 392, label: "Southeast Asia", lx: 1210, ly: 418 },
  { id: "ea", x: 1408, y: 228, label: "East Asia", lx: 1320, ly: 204 },
  { id: "au", x: 1388, y: 548, label: "Australia", lx: 1404, ly: 572 },
];

const routes = [
  ["us", "uk"],
  ["us", "eu"],
  ["us", "br"],
  ["us", "ea"],
  ["ca", "eu"],
  ["uk", "af"],
  ["eu", "me"],
  ["eu", "ea"],
  ["me", "in"],
  ["af", "in"],
  ["in", "sea"],
  ["sea", "ea"],
  ["ea", "au"],
  ["br", "af"],
  ["au", "sea"],
] as const;

const motes = [
  [120, 90],
  [260, 70],
  [420, 120],
  [540, 80],
  [180, 420],
  [90, 300],
  [480, 360],
  [560, 240],
  [640, 90],
  [760, 320],
  [920, 80],
  [980, 140],
  [1080, 90],
  [1240, 110],
  [1500, 160],
  [1460, 300],
  [1520, 460],
  [1180, 500],
  [1040, 560],
  [900, 620],
  [620, 540],
  [460, 640],
  [200, 600],
  [80, 520],
  [1320, 640],
  [700, 480],
  [360, 340],
  [1100, 460],
];

function point(id: string) {
  return seats.find((seat) => seat.id === id)!;
}

function arc(fromId: string, toId: string) {
  const from = point(fromId);
  const to = point(toId);
  const mx = (from.x + to.x) / 2;
  const my = Math.min(from.y, to.y) - Math.abs(to.x - from.x) * 0.22 - 28;
  return `M ${from.x} ${from.y} Q ${mx} ${my} ${to.x} ${to.y}`;
}

export function WorldMap() {
  const reduce = useReducedMotion();

  return (
    <section
      id="worldwide"
      className="relative isolate min-h-[100svh] scroll-mt-24 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[38%] w-[150%] -translate-x-1/2 -translate-y-1/2 sm:top-1/2 sm:w-[118%]">
        <motion.svg
          viewBox="0 0 1600 780"
          preserveAspectRatio="xMidYMid meet"
          className="h-auto w-full max-w-none"
          role="img"
          aria-label="World map of Kevintrolix remote seats and partner regions"
          animate={reduce ? undefined : { x: [0, -28, 0], y: [0, 14, 0] }}
          transition={
            reduce
              ? undefined
              : { duration: 26, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <defs>
            <radialGradient id="map-glow" cx="50%" cy="46%" r="58%">
              <stop offset="0%" stopColor="#3dceff" stopOpacity="0.16" />
              <stop offset="42%" stopColor="#3dceff" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#3dceff" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="land" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#e8edf5" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#3dceff" stopOpacity="0.1" />
            </linearGradient>
            <filter id="map-glow-filter" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="4.5" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="land-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="8" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <rect width="1600" height="780" fill="url(#map-glow)" />

          {Array.from({ length: 17 }).map((_, index) => (
            <line
              key={`v-${index}`}
              x1={40 + index * 95}
              y1="0"
              x2={40 + index * 95}
              y2="780"
              stroke="rgba(232,237,245,0.045)"
            />
          ))}
          {Array.from({ length: 9 }).map((_, index) => (
            <line
              key={`h-${index}`}
              x1="0"
              y1={40 + index * 88}
              x2="1600"
              y2={40 + index * 88}
              stroke="rgba(232,237,245,0.04)"
            />
          ))}

          <g fill="url(#land)" stroke="rgba(61,206,255,0.45)" strokeWidth="1.4" filter="url(#land-glow)">
            <path d="M96 168l110-62 150 18 92 54 36 78-28 96-86 62-110 28-96-36-72-78-18-84z" />
            <path d="M168 330l46-8 28 34-12 40-38 12-32-22z" />
            <path d="M248 430l96-36 84 28 48 92 18 96-42 78-96 22-78-48-42-86 12-90z" />
            <path d="M690 150l36-16 22 22-8 20-32 8-22-14z" />
            <path d="M736 168l92-28 78 24 36 48-22 42-88 24-78-16-28-36z" />
            <path d="M760 268l110-22 92 36 48 88 8 110-52 86-108 28-84-46-36-96 22-104z" />
            <path d="M980 176l150-36 210 22 170 48 70 72-28 78-120 36-180 8-150-28-96-42-26-70z" />
            <path d="M1188 360l78-8 52 28-6 36-64 18-52-16z" />
            <path d="M1288 500l110-18 78 28 22 52-48 40-108 10-52-28z" />
          </g>

          {routes.map(([from, to], index) => {
            const d = arc(from, to);
            return (
              <g key={`${from}-${to}`}>
                <motion.path
                  d={d}
                  fill="none"
                  stroke="#3dceff"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  filter="url(#map-glow-filter)"
                  initial={{ pathLength: 0, opacity: 0.15 }}
                  animate={
                    reduce
                      ? { pathLength: 1, opacity: 0.45 }
                      : { pathLength: [0, 1, 1], opacity: [0.12, 0.85, 0.2] }
                  }
                  transition={
                    reduce
                      ? { duration: 0 }
                      : {
                          duration: 6.4,
                          delay: index * 0.35,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }
                  }
                />
                {reduce ? null : (
                  <circle r="3" fill="#f4fbff" filter="url(#map-glow-filter)">
                    <animateMotion
                      dur={`${8 + (index % 4)}s`}
                      repeatCount="indefinite"
                      path={d}
                      begin={`${index * 0.45}s`}
                    />
                  </circle>
                )}
              </g>
            );
          })}

          {motes.map(([x, y], index) => (
            <motion.circle
              key={`mote-${x}-${y}`}
              cx={x}
              cy={y}
              r={index % 4 === 0 ? 1.8 : 1.1}
              fill="#3dceff"
              initial={{ opacity: 0.15 }}
              animate={
                reduce ? { opacity: 0.35 } : { opacity: [0.08, 0.7, 0.08] }
              }
              transition={
                reduce
                  ? { duration: 0 }
                  : { duration: 3.6 + (index % 5), delay: index * 0.18, repeat: Infinity }
              }
            />
          ))}

          {seats.map((seat, index) => (
            <g key={seat.id}>
              {reduce ? null : (
                <motion.circle
                  cx={seat.x}
                  cy={seat.y}
                  r="14"
                  fill="none"
                  stroke="#3dceff"
                  strokeWidth="1.2"
                  initial={{ opacity: 0.35, scale: 0.5 }}
                  animate={{ opacity: [0.55, 0], scale: [0.55, 2.1] }}
                  transition={{ duration: 3.4, delay: index * 0.22, repeat: Infinity }}
                  style={{ transformOrigin: `${seat.x}px ${seat.y}px` }}
                />
              )}
              <circle
                cx={seat.x}
                cy={seat.y}
                r="4.2"
                fill="#3dceff"
                filter="url(#map-glow-filter)"
              />
              <text
                x={seat.lx}
                y={seat.ly}
                fill="#e8edf5"
                fontSize="15"
                fontFamily="var(--font-body), sans-serif"
                opacity="0.86"
              >
                {seat.label}
              </text>
            </g>
          ))}
        </motion.svg>
        </div>

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_42%,rgba(5,7,11,0.4)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-background to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-background via-background/75 to-transparent" />
        <div className="absolute bottom-0 left-0 h-[48%] w-[42%] bg-[radial-gradient(ellipse_at_bottom_left,rgba(5,7,11,0.88),transparent_72%)]" />
        {reduce ? null : (
          <motion.div
            className="absolute inset-y-0 w-[38%] bg-[linear-gradient(90deg,transparent,rgba(61,206,255,0.08),transparent)]"
            animate={{ x: ["-45%", "280%"] }}
            transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
          />
        )}
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 sm:px-8 sm:pb-24">
        <p className="text-sm uppercase tracking-[0.2em] text-accent">Worldwide</p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
          Remote people, spread across the map.
        </h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          A US base, and a remote team hiring step by step. Partner agencies
          sit in the same picture, from the Americas through Europe, Africa,
          Asia, and Australia.
        </p>
        <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted">
          Each light is a remote seat or a partner region. Lines are the work
          moving between them, not a flight path.
        </p>
      </div>
    </section>
  );
}
