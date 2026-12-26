"use client";

import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/primitives";
import type { Skill } from "@/db/schema";

const CATEGORY_ORDER = [
  "Backend",
  "Frontend",
  "Mobile",
  "Bases de données",
  "Déploiement & Cloud",
  "Outils & Support",
];

export function SkillsMatrix({ skills }: { skills: Skill[] }) {
  const categories = Array.from(
    new Set([
      ...CATEGORY_ORDER.filter((c) => skills.some((s) => s.category === c)),
      ...skills.map((s) => s.category),
    ])
  );

  return (
    <div className="space-y-6">
      {/* Architectural Column Headers */}
      <ScrollReveal className="hidden lg:grid lg:grid-cols-12 gap-6 pb-3 border-b border-[var(--border-strong)] text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--muted)]">
        <div className="lg:col-span-3">Discipline</div>
        <div className="lg:col-span-6 text-[var(--accent)]">
          Maîtrise &amp; pratique régulière
        </div>
        <div className="lg:col-span-3">Utilisées / Découvertes</div>
      </ScrollReveal>

      {/* Architectural Specification Ledger Rows */}
      <StaggerContainer className="divide-y divide-[var(--border)] border-b border-[var(--border)] lg:border-t-0 border-t">
        {categories.map((category, idx) => {
          const items = skills.filter((s) => s.category === category);
          const mastered = items.filter((s) => s.level === "maitrise");
          const explored = items.filter((s) => s.level === "utilise");

          return (
            <StaggerItem
              key={category}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 py-6 sm:py-7 transition-colors hover:bg-[var(--surface)]/70 lg:px-3 -mx-0 lg:-mx-3"
            >
              {/* Discipline */}
              <div className="lg:col-span-3 flex items-baseline gap-3">
                <span className="font-mono text-xs text-[var(--accent)]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="text-base font-semibold tracking-tight text-[var(--fg)]">
                  {category}
                </h3>
              </div>

              {/* Mastered */}
              <div className="lg:col-span-6 space-y-2">
                <div className="lg:hidden text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--accent)]">
                  Maîtrise
                </div>
                <div className="flex flex-wrap gap-2">
                  {mastered.map((skill) => (
                    <span
                      key={skill.id}
                      className="px-3 py-1.5 text-xs sm:text-[13px] font-medium border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg)] transition-colors group-hover:border-[var(--accent)]/50"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Explored */}
              <div className="lg:col-span-3 space-y-2">
                {explored.length > 0 ? (
                  <>
                    <div className="lg:hidden text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--muted)]">
                      Utilisées / Découvertes
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {explored.map((skill) => (
                        <span
                          key={skill.id}
                          className="px-2.5 py-1.5 text-xs font-mono border border-dashed border-[var(--border-strong)] text-[var(--muted)]"
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </>
                ) : (
                  <span className="hidden lg:inline-block text-xs font-mono text-[var(--muted-soft)]">
                    —
                  </span>
                )}
              </div>
            </StaggerItem>
          );
        })}
      </StaggerContainer>
    </div>
  );
}
