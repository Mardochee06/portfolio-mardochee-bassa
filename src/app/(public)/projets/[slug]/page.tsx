import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Target,
} from "lucide-react";
import { getProjectBySlug, getProjects } from "@/lib/data";
import { cn, getProjectStatusMeta } from "@/lib/utils";
import { ScrollReveal } from "@/components/motion/primitives";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) {
    return { title: "Projet introuvable" };
  }
  return {
    title: project.title,
    description: project.subtitle,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project || !project.published) {
    notFound();
  }

  const allProjects = await getProjects({ onlyPublished: true });
  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const nextProject =
    allProjects.length > 1
      ? allProjects[(currentIndex + 1) % allProjects.length]
      : null;

  const status = getProjectStatusMeta(project.status);

  return (
    <article className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* Back link */}
      <div>
        <Link
          href="/projets"
          className="inline-flex items-center gap-2 text-xs font-mono text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Retour aux projets</span>
        </Link>
      </div>

      {/* Header */}
      <ScrollReveal className="space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={cn(
              "inline-flex items-center px-3 py-1 text-[11px] font-mono uppercase tracking-[0.14em] border",
              status.badgeClass
            )}
          >
            {status.label}
          </span>
          <span className="text-xs font-mono text-[var(--muted)]">
            {project.category} · {project.year}
          </span>
          {project.clientOrContext && (
            <span className="text-xs font-mono text-[var(--muted)]">
              · {project.clientOrContext}
            </span>
          )}
        </div>

        <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-[var(--fg)]">
          {project.title}
        </h1>

        <p className="text-lg text-[var(--muted)] leading-relaxed max-w-3xl">
          {project.subtitle}
        </p>

        {/* External links */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-medium bg-[var(--fg)] text-[var(--bg)] hover:opacity-90 transition-opacity"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Ouvrir le projet en ligne</span>
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-medium border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--accent)] transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>Consulter le dépôt GitHub</span>
            </a>
          )}
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-mono border border-[var(--border)] text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
          >
            <span>Un besoin similaire ?</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </ScrollReveal>

      {/* Cover Visual */}
      <ScrollReveal>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden">
          {project.coverImageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.coverImageUrl}
              alt={`Capture principale de ${project.title}`}
              className="w-full max-h-[520px] object-cover"
            />
          ) : (
            <div className="relative h-64 sm:h-80 p-8 sm:p-12 flex flex-col justify-between arch-grid-subtle">
              <div
                className="absolute inset-0 opacity-25 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 75% 30%, ${project.accentColor || "#0D6E5C"}, transparent 65%)`,
                }}
              />
              <div className="relative z-10 flex items-center justify-between text-xs font-mono text-[var(--muted)]">
                <span>IDENTITÉ VISUELLE // {project.slug.toUpperCase()}</span>
                <span>{project.year}</span>
              </div>
              <div className="relative z-10 space-y-2">
                <div
                  className="h-1.5 w-14 rounded-full"
                  style={{ backgroundColor: project.accentColor || "var(--accent)" }}
                />
                <div className="text-3xl sm:text-5xl font-semibold tracking-tight text-[var(--fg)]">
                  {project.title}
                </div>
                <p className="text-xs font-mono text-[var(--muted)]">
                  Aperçus visuels &amp; démonstration disponibles sur demande
                </p>
              </div>
            </div>
          )}
        </div>
      </ScrollReveal>

      {/* Problem & Objectives */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ScrollReveal className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent)]">
            <Layers className="w-4 h-4" />
            <span>Problème traité</span>
          </div>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--muted)]">
            {project.problem}
          </p>
        </ScrollReveal>

        <ScrollReveal
          delay={0.08}
          className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7 space-y-3"
        >
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent)]">
            <Target className="w-4 h-4" />
            <span>Objectifs</span>
          </div>
          <p className="text-sm sm:text-base leading-relaxed text-[var(--muted)]">
            {project.objectives}
          </p>
        </ScrollReveal>
      </div>

      {/* Features & Stack */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <ScrollReveal className="lg:col-span-7 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7 space-y-4">
          <h2 className="text-lg font-semibold tracking-tight text-[var(--fg)]">
            Fonctionnalités principales
          </h2>
          <ul className="space-y-3">
            {project.features.map((feat, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm text-[var(--muted)] leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </ScrollReveal>

        <ScrollReveal
          delay={0.08}
          className="lg:col-span-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7 space-y-4"
        >
          <h2 className="text-lg font-semibold tracking-tight text-[var(--fg)]">
            Technologies utilisées
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-lg text-xs font-mono border border-[var(--border)] bg-[var(--bg)] text-[var(--fg)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </ScrollReveal>
      </div>

      {/* Screenshots Gallery (if any) */}
      {project.screenshots && project.screenshots.length > 0 && (
        <ScrollReveal className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight text-[var(--fg)]">
            Captures d&apos;écran
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {project.screenshots.map((shot, idx) => (
              <figure
                key={idx}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={shot.url}
                  alt={shot.caption || `${project.title} — capture ${idx + 1}`}
                  className="w-full aspect-[16/10] object-cover"
                  loading="lazy"
                />
                {shot.caption && (
                  <figcaption className="px-4 py-3 text-xs text-[var(--muted)] border-t border-[var(--border)]">
                    {shot.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </ScrollReveal>
      )}

      {/* Next project */}
      {nextProject && (
        <div className="pt-8 border-t border-[var(--border)] flex items-center justify-between gap-4">
          <div className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]">
            Projet suivant
          </div>
          <Link
            href={`/projets/${nextProject.slug}`}
            className="group inline-flex items-center gap-2 text-base sm:text-lg font-semibold text-[var(--fg)] hover:text-[var(--accent)] transition-colors"
          >
            <span>{nextProject.title}</span>
            <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      )}
    </article>
  );
}
