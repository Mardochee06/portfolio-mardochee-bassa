"use client";

import * as React from "react";
import type { Project, ProjectStatus } from "@/db/schema";
import { ProjectCard } from "./project-card";
import { cn } from "@/lib/utils";

const STATUS_FILTERS: Array<{ value: "all" | ProjectStatus; label: string }> = [
  { value: "all", label: "Tous les statuts" },
  { value: "en_production", label: "En production" },
  { value: "termine", label: "Terminés" },
  { value: "en_developpement", label: "En développement" },
];

export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [statusFilter, setStatusFilter] = React.useState<"all" | ProjectStatus>(
    "all"
  );
  const [categoryFilter, setCategoryFilter] = React.useState<string>("all");

  const categories = React.useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => set.add(p.category));
    return ["all", ...Array.from(set)];
  }, [projects]);

  const filtered = React.useMemo(() => {
    return projects.filter((p) => {
      const okStatus = statusFilter === "all" || p.status === statusFilter;
      const okCat = categoryFilter === "all" || p.category === categoryFilter;
      return okStatus && okCat;
    });
  }, [projects, statusFilter, categoryFilter]);

  return (
    <div className="space-y-8">
      {/* Filter Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[var(--border)]">
        <div className="flex flex-wrap items-center gap-2">
          {STATUS_FILTERS.map((f) => {
            const active = statusFilter === f.value;
            return (
              <button
                key={f.value}
                type="button"
                onClick={() => setStatusFilter(f.value)}
                className={cn(
                  "px-4 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer",
                  active
                    ? "bg-[var(--fg)] text-[var(--bg)] border-[var(--fg)]"
                    : "bg-[var(--surface)] text-[var(--muted)] border-[var(--border)] hover:text-[var(--fg)] hover:border-[var(--border-strong)]"
                )}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => {
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={cn(
                  "px-3 py-1 rounded-md text-xs font-mono border transition-colors cursor-pointer",
                  active
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "border-[var(--border)] text-[var(--muted)] hover:text-[var(--fg)]"
                )}
              >
                {cat === "all" ? "Tout" : cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-12 text-center space-y-2">
          <p className="text-sm font-medium text-[var(--fg)]">
            Aucun projet ne correspond à ces filtres.
          </p>
          <button
            type="button"
            onClick={() => {
              setStatusFilter("all");
              setCategoryFilter("all");
            }}
            className="text-xs font-mono text-[var(--accent)] underline underline-offset-4 cursor-pointer"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      )}
    </div>
  );
}
