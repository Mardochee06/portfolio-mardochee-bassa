"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import type { Project } from "@/db/schema";
import { cn, getProjectStatusMeta } from "@/lib/utils";
import { SpotlightCard } from "@/components/motion/spotlight-card";

export function ProjectCard({
  project,
  index,
  featuredLayout = false,
}: {
  project: Project;
  index: number;
  featuredLayout?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const status = getProjectStatusMeta(project.status);
  const num = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: Math.min((index % 3) * 0.08, 0.22),
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ boxShadow: "var(--shadow-card)" }}
      className="group relative rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden transition-all duration-300 hover:border-[var(--border-strong)] hover:-translate-y-1"
    >
      <SpotlightCard className="h-full">
        <div
          className={cn(
            "h-full",
            featuredLayout
              ? "grid grid-cols-1 lg:grid-cols-12"
              : "flex flex-col"
          )}
        >
          {/* Visual Stage */}
          <Link
            href={`/projets/${project.slug}`}
            className={cn(
              "relative block w-full overflow-hidden bg-[var(--surface-muted)]",
              featuredLayout
                ? "lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[360px] border-b lg:border-b-0 lg:border-r border-[var(--border)]"
                : "aspect-[16/10] border-b border-[var(--border)]"
            )}
          >
            {project.coverImageUrl ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.coverImageUrl}
                  alt={`Aperçu de ${project.title}`}
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/35 to-transparent"
                />
              </>
            ) : (
              <div className="relative h-full w-full p-6 sm:p-8 flex flex-col justify-between">
                <div
                  className="absolute inset-0 opacity-20 dark:opacity-25 pointer-events-none transition-opacity duration-500 group-hover:opacity-35"
                  style={{
                    background: `radial-gradient(ellipse at 82% 18%, ${project.accentColor || "#059669"}, transparent 65%)`,
                  }}
                />
                <div className="relative z-10 text-[11px] font-mono tracking-[0.14em] text-[var(--muted)] pr-28">
                  {num} / {project.category.toUpperCase()} · {project.year}
                </div>

                <div className="relative z-10 space-y-2">
                  <div
                    className="h-1 w-10 rounded-full transition-all duration-500 group-hover:w-16"
                    style={{
                      backgroundColor: project.accentColor || "var(--accent)",
                    }}
                  />
                  <div
                    className={cn(
                      "font-semibold tracking-[-0.03em] text-[var(--fg)] leading-[1.05]",
                      featuredLayout
                        ? "text-3xl sm:text-4xl"
                        : "text-2xl sm:text-3xl"
                    )}
                  >
                    {project.title}
                  </div>
                  {project.clientOrContext && (
                    <div className="text-[11px] font-mono text-[var(--muted)]">
                      {project.clientOrContext}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* High-Contrast Status Pill */}
            <div className="absolute top-3.5 right-3.5 z-10">
              <span
                className={cn(
                  "inline-flex items-center px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider border backdrop-blur-md",
                  project.coverImageUrl
                    ? "bg-black/65 text-white border-white/20"
                    : status.badgeClass
                )}
              >
                {status.label}
              </span>
            </div>
          </Link>

          {/* Content Column */}
          <div
            className={cn(
              "flex-1 p-5 sm:p-6 flex flex-col justify-between gap-5",
              featuredLayout && "lg:col-span-5 lg:p-8"
            )}
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[var(--muted)]">
                <span>
                  {project.category} · {project.year}
                </span>
                {project.screenshots && project.screenshots.length > 0 && (
                  <span className="text-[var(--accent)]">
                    {project.screenshots.length} captures
                  </span>
                )}
              </div>

              <div className="flex items-start justify-between gap-3">
                <Link
                  href={`/projets/${project.slug}`}
                  className={cn(
                    "font-semibold tracking-[-0.02em] text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors",
                    featuredLayout ? "text-2xl" : "text-lg sm:text-xl"
                  )}
                >
                  {project.title}
                </Link>
                <Link
                  href={`/projets/${project.slug}`}
                  aria-label={`Voir l'étude de cas ${project.title}`}
                  className="mt-1 text-[var(--muted)] group-hover:text-[var(--accent)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              <p className="text-sm text-[var(--muted)] leading-relaxed">
                {project.subtitle}
              </p>

              {featuredLayout && project.problem && (
                <p className="text-xs sm:text-sm text-[var(--muted)]/90 leading-relaxed pt-2 line-clamp-3">
                  {project.problem}
                </p>
              )}
            </div>

            <div className="space-y-4">
              {/* Tech Stack */}
              <div className="flex flex-wrap gap-1.5">
                {project.technologies
                  .slice(0, featuredLayout ? 6 : 4)
                  .map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-[var(--surface-muted)] text-[var(--fg)]/80"
                    >
                      {tech}
                    </span>
                  ))}
                {project.technologies.length > (featuredLayout ? 6 : 4) && (
                  <span className="px-2 py-1 text-[11px] font-mono text-[var(--muted)]">
                    +{project.technologies.length - (featuredLayout ? 6 : 4)}
                  </span>
                )}
              </div>

              {/* Actions Footer */}
              <div className="pt-3.5 border-t border-[var(--border)] flex items-center justify-between gap-3 text-xs">
                <Link
                  href={`/projets/${project.slug}`}
                  className="font-medium text-[var(--fg)] hover:text-[var(--accent)] transition-colors inline-flex items-center gap-1"
                >
                  <span>Voir le projet</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>

                <div className="flex items-center gap-3.5">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Démo</span>
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Code</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </motion.article>
  );
}
