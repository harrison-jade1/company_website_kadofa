"use client";

import { motion, useReducedMotion } from "framer-motion";

const CYCLE = 14;

const pieces = [
  { kind: "eth" as const, x: [74, -42, 58, -16, 0, 0, 74], y: [-16, 52, -56, 14, 0, 0, -16] },
  { kind: "sol" as const, x: [-70, 38, -52, 28, 0, 0, -70], y: [14, -58, 44, -8, 0, 0, 14] },
  { kind: "usdt" as const, x: [20, 66, -64, 8, 0, 0, 20], y: [-68, 6, 20, 56, 0, 0, -68] },
  { kind: "token" as const, x: [-22, -74, 42, 62, 0, 0, -22], y: [64, -12, -50, 34, 0, 0, 64] },
  { kind: "rwa" as const, x: [52, -10, -56, 68, 0, 0, 52], y: [56, 64, -18, -44, 0, 0, 56] },
];

const times = [0, 0.14, 0.28, 0.42, 0.54, 0.9, 1];

const glyphClass = "h-16 w-16 drop-shadow-[0_0_16px_rgba(61,206,255,0.4)]";

function Ethereum() {
  return (
    <svg viewBox="0 0 64 64" className={glyphClass} aria-hidden>
      <path d="M32 6 50 32 32 38.5 14 32Z" fill="#C9D4FF" />
      <path d="M32 6 14 32 32 26.5Z" fill="#8FA4FF" />
      <path d="M32 6 50 32 32 26.5Z" fill="#627EEA" />
      <path d="M32 42 50 35.5 32 58 14 35.5Z" fill="#627EEA" />
      <path d="M32 42 14 35.5 32 58Z" fill="#8FA4FF" />
      <path d="M32 38.5 50 32 32 42 14 32Z" fill="#C9D4FF" />
    </svg>
  );
}

function Solana() {
  return (
    <svg viewBox="0 0 64 64" className={glyphClass} aria-hidden>
      <defs>
        <linearGradient id="sol-bar" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9945FF" />
          <stop offset="100%" stopColor="#14F195" />
        </linearGradient>
      </defs>
      <path d="M12 16h33c.8 0 1.2.9.7 1.5L41.5 22H8.5c-.8 0-1.2-.9-.7-1.5L12 16Z" fill="url(#sol-bar)" />
      <path d="M12 29h33c.8 0 1.1.9.5 1.4L41 36H7.8c-.7 0-1-.9-.5-1.4L12 29Z" fill="url(#sol-bar)" />
      <path d="M12 42h33c.8 0 1.2.9.7 1.5L41.5 48H8.5c-.8 0-1.2-.9-.7-1.5L12 42Z" fill="url(#sol-bar)" />
    </svg>
  );
}

function Usdt() {
  return (
    <svg viewBox="0 0 64 64" className={glyphClass} aria-hidden>
      <circle cx="32" cy="32" r="26" fill="rgba(5,7,11,0.72)" stroke="#26A17B" strokeWidth="2.6" />
      <path d="M18 18h28v5H36.5v6.2h8.6v4.6H36.5V46h-9V33.8H19v-4.6h8.5V23H18v-5Z" fill="#26A17B" />
    </svg>
  );
}

function OurToken() {
  return (
    <svg viewBox="0 0 64 64" className={glyphClass} aria-hidden>
      <circle cx="32" cy="32" r="26" fill="rgba(5,7,11,0.78)" stroke="#3dceff" strokeWidth="2.4" />
      <image href="/logo-mark.png" x="16" y="14" width="32" height="34" style={{ mixBlendMode: "screen" }} />
    </svg>
  );
}

function Rwa() {
  return (
    <svg viewBox="0 0 64 64" className={glyphClass} aria-hidden>
      <circle cx="32" cy="32" r="26" fill="rgba(5,7,11,0.78)" stroke="#E7C56A" strokeWidth="2.4" />
      <path d="M21 36.5V27.2L32 18l11 9.2v9.3H21Z" fill="none" stroke="#E7C56A" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M28.5 36.5v-5.4h3.2v5.4M35.2 28.4h2.8v2.8h-2.8z" fill="#E7C56A" />
      <text x="32" y="48" textAnchor="middle" fill="#E7C56A" fontSize="9" fontFamily="ui-sans-serif, system-ui, sans-serif" letterSpacing="1.4">
        RWA
      </text>
    </svg>
  );
}

function Mark({ kind }: { kind: (typeof pieces)[number]["kind"] }) {
  if (kind === "eth") return <Ethereum />;
  if (kind === "sol") return <Solana />;
  if (kind === "usdt") return <Usdt />;
  if (kind === "token") return <OurToken />;
  return <Rwa />;
}

function BadgeFace() {
  return (
    <svg viewBox="0 0 220 220" className="h-full w-full" aria-hidden>
      <defs>
        <path id="badge-rim" d="M110 110m-84 0a84 84 0 1 1 168 0a84 84 0 1 1-168 0" />
        <radialGradient id="badge-fill" cx="50%" cy="42%" r="60%">
          <stop offset="0%" stopColor="rgba(61,206,255,0.22)" />
          <stop offset="70%" stopColor="rgba(5,7,11,0.2)" />
          <stop offset="100%" stopColor="rgba(5,7,11,0.72)" />
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="104" fill="rgba(5,7,11,0.62)" stroke="#3dceff" strokeWidth="1.6" />
      <circle cx="110" cy="110" r="96" fill="url(#badge-fill)" stroke="rgba(61,206,255,0.45)" strokeWidth="1" />
      <circle cx="110" cy="110" r="84" fill="none" stroke="rgba(61,206,255,0.35)" strokeDasharray="2 7" />
      <text fill="#3dceff" fontSize="11" letterSpacing="3.2" fontFamily="ui-sans-serif, system-ui, sans-serif">
        <textPath href="#badge-rim" startOffset="0">
          KEVINTROLIX · CODE THE REAL WORLD · KEVINTROLIX · CODE THE REAL WORLD ·
        </textPath>
      </text>
      <image href="/logo-mark.png" x="63" y="58" width="94" height="98" style={{ mixBlendMode: "screen" }} />
    </svg>
  );
}

export function HeroBadge() {
  const reduce = useReducedMotion();

  return (
    <div
      className="pointer-events-none relative h-[250px] w-[250px] sm:h-[280px] sm:w-[280px]"
      aria-hidden
    >
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-3xl" />

        {reduce ? (
          <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2">
            <BadgeFace />
          </div>
        ) : (
          <>
            {pieces.map((piece, index) => (
              <motion.div
                key={`${piece.kind}-${index}`}
                className="absolute left-1/2 top-1/2"
                style={{ marginLeft: -32, marginTop: -32 }}
                animate={{
                  x: piece.x,
                  y: piece.y,
                  opacity: [1, 1, 1, 0.85, 0, 0, 1],
                  scale: [1, 1.06, 0.94, 0.7, 0.35, 0.35, 1],
                  rotate: [0, 16, -12, 10, 0, 0, 0],
                }}
                transition={{
                  duration: CYCLE,
                  repeat: Infinity,
                  ease: "easeInOut",
                  times,
                }}
              >
                <Mark kind={piece.kind} />
              </motion.div>
            ))}

            <motion.div
              className="absolute left-1/2 top-1/2 h-64 w-64"
              style={{ marginLeft: -128, marginTop: -128 }}
              animate={{
                opacity: [0, 0, 1, 1, 0],
                scale: [0.55, 0.55, 1, 1, 0.7],
                rotate: [0, 0, 0, 320, 360],
              }}
              transition={{
                duration: CYCLE,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.46, 0.6, 0.9, 1],
              }}
            >
              <BadgeFace />
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}
