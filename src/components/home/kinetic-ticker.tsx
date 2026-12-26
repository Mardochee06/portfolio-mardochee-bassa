"use client";

import { useReducedMotion } from "framer-motion";

const ITEMS = [
  "DÉVELOPPEMENT FULL STACK",
  "NEXT.JS & TYPESCRIPT",
  "LARAVEL & PHP",
  "REACT NATIVE & EXPO",
  "POSTGRESQL · NEON",
  "DIGITALISATION MÉTIER",
  "VERCEL · RENDER",
  "APPLICATIONS WEB & MOBILES",
];

export function KineticTicker() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-label="Domaines et technologies"
      className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--surface)] py-4 select-none"
    >
      <div
        className={
          prefersReduced
            ? "flex flex-wrap justify-center gap-x-8 gap-y-2 px-4 text-[11px] font-mono tracking-[0.2em] text-[var(--muted)]"
            : "flex w-max items-center gap-8 text-[11px] font-mono tracking-[0.2em] text-[var(--muted)] hover:[animation-play-state:paused]"
        }
        style={
          prefersReduced
            ? undefined
            : {
                animation: "archTicker 36s linear infinite",
              }
        }
      >
        {(prefersReduced ? ITEMS : [...ITEMS, ...ITEMS]).map((label, idx) => (
          <span
            key={idx}
            className="inline-flex items-center gap-8 whitespace-nowrap"
          >
            <span className="text-[var(--fg)]/85">{label}</span>
            <span className="text-[var(--accent)] font-light">/</span>
          </span>
        ))}
      </div>
      <style jsx>{`
        @keyframes archTicker {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
}
