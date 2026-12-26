"use client";

import {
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
    <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
      {categories.map((category, idx) => {
        const items = skills.filter((s) => s.category === category);
        const mastered = items.filter((s) => s.level === "maitrise");
        const explored = items.filter((s) => s.level === "utilise");

        return (
          <StaggerItem key={category}>
            <div
              style={{ boxShadow: "var(--shadow-card)" }}
              className="h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-[var(--border-strong)] transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
                  <h3 className="text-sm font-semibold tracking-tight text-[var(--fg)]">
                    {category}
                  </h3>
                  <span className="text-xs font-mono text-[var(--accent)]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                {mastered.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[var(--accent)]">
                      Maîtrisées
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {mastered.map((skill) => (
                        <span
                          key={skill.id}
                          className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[var(--surface-muted)] text-[var(--fg)]"
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {explored.length > 0 && (
                  <div className="space-y-2 pt-1">
                    <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[var(--muted)]">
                      Utilisées / Explorées
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {explored.map((skill) => (
                        <span
                          key={skill.id}
                          className="px-2.5 py-1 rounded-lg text-xs border border-dashed border-[var(--border-strong)] text-[var(--muted)]"
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </StaggerItem>
        );
      })}
    </StaggerContainer>
  );
}
