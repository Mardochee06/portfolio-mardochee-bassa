import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  getEducationCertifications,
  getExperiences,
  getProjects,
  getSiteProfile,
  getSkills,
} from "@/lib/data";
import { HomeHero } from "@/components/home/home-hero";
import { KineticTicker } from "@/components/home/kinetic-ticker";
import { ServicesSection } from "@/components/home/services-section";
import { MetricsStrip } from "@/components/home/metrics-strip";
import { ProjectCard } from "@/components/projects/project-card";
import { SkillsMatrix } from "@/components/skills/skills-matrix";
import { ScrollReveal } from "@/components/motion/primitives";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [profile, allPublishedProjects, allSkills, allExperiences, allEdu] =
    await Promise.all([
      getSiteProfile(),
      getProjects({ onlyPublished: true }),
      getSkills(),
      getExperiences(),
      getEducationCertifications(),
    ]);

  const featuredProjects = allPublishedProjects
    .filter((p) => p.featured)
    .slice(0, 4);
  const displayedProjects =
    featuredProjects.length > 0
      ? featuredProjects
      : allPublishedProjects.slice(0, 4);

  const certifications = allEdu.filter((e) => e.type === "certification");
  const prodCount = allPublishedProjects.filter(
    (p) => p.status === "en_production"
  ).length;

  return (
    <div>
      {/* 01 · Sculptural Architectural Hero */}
      <HomeHero profile={profile} projectCount={allPublishedProjects.length} />

      {/* Kinetic Architectural Ticker */}
      <KineticTicker />

      {/* 02 · Services orientés Freelance & Digitalisation */}
      <ServicesSection />

      {/* Chiffres clés animés */}
      <MetricsStrip
        projectCount={allPublishedProjects.length}
        prodCount={prodCount}
        certCount={certifications.length}
        skillCount={allSkills.length}
      />

      {/* 03 · Projets Phares (Mise en page éditoriale asymétrique) */}
      <section className="border-b border-[var(--border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-20 sm:py-28">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--accent)]">
                <span className="w-8 h-px bg-[var(--accent)]" />
                <span>03 / Réalisations sélectionnées</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] leading-[1.08] text-[var(--fg)]">
                Des applications pensées pour{" "}
                <span className="font-normal text-[var(--muted)]">
                  des besoins métier réels.
                </span>
              </h2>
            </div>

            <Link
              href="/projets"
              className="group inline-flex items-center gap-2 px-5 py-2.5 text-xs font-mono uppercase tracking-[0.12em] border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              <span>Tous les projets ({allPublishedProjects.length})</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </ScrollReveal>

          <div className="space-y-6">
            {displayedProjects[0] && (
              <ProjectCard
                project={displayedProjects[0]}
                index={0}
                featuredLayout
              />
            )}
            {displayedProjects.length > 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayedProjects.slice(1).map((project, idx) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={idx + 1}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 04 · Compétences (Fiche technique architecturale) */}
      <section className="border-b border-[var(--border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-20 sm:py-28">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--accent)]">
                <span className="w-8 h-px bg-[var(--accent)]" />
                <span>04 / Stack &amp; Compétences</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] leading-[1.08] text-[var(--fg)]">
                Polyvalence Full Stack,{" "}
                <span className="font-normal text-[var(--muted)]">
                  transparence sur le niveau réel.
                </span>
              </h2>
            </div>

            <Link
              href="/a-propos"
              className="group inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.14em] text-[var(--fg)] hover:text-[var(--accent)] transition-colors border-b border-[var(--border-strong)] pb-1"
            >
              <span>À propos de mon approche</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </ScrollReveal>

          <SkillsMatrix skills={allSkills} />
        </div>
      </section>

      {/* 05 · Aperçu Expériences & Certifications */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-20 sm:py-28">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--accent)]">
              <span className="w-8 h-px bg-[var(--accent)]" />
              <span>05 / Expériences &amp; Certifications</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] leading-[1.08] text-[var(--fg)]">
              Expérience terrain{" "}
              <span className="font-normal text-[var(--muted)]">
                et socle en Génie Logiciel.
              </span>
            </h2>
          </div>

          <Link
            href="/parcours"
            className="group inline-flex items-center gap-2 px-5 py-2.5 text-xs font-mono uppercase tracking-[0.12em] border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
          >
            <span>Parcours complet</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[var(--border)] arch-hairline-grid">
          {/* Experiences column */}
          <div className="lg:col-span-7 bg-[var(--surface)] divide-y divide-[var(--border)]">
            {allExperiences.slice(0, 2).map((exp, idx) => (
              <ScrollReveal key={exp.id} className="p-7 sm:p-9 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.16em]">
                  <span className="text-[var(--accent)]">
                    0{idx + 1} / {exp.company}
                  </span>
                  <span className="text-[var(--muted)]">{exp.period}</span>
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-[var(--fg)]">
                  {exp.role}
                </h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  {exp.description}
                </p>
              </ScrollReveal>
            ))}
          </div>

          {/* Certifications column */}
          <div className="lg:col-span-5 bg-[var(--surface)] p-7 sm:p-9 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-3 text-[11px] font-mono uppercase tracking-[0.18em]">
                <span className="text-[var(--accent)]">
                  Certifications &amp; Attestations
                </span>
                <span className="text-[var(--muted)]">
                  0{certifications.length}
                </span>
              </div>

              <ul className="divide-y divide-[var(--border)]">
                {certifications.map((cert) => (
                  <li key={cert.id} className="py-3.5 first:pt-0 last:pb-0">
                    <div className="text-sm font-medium text-[var(--fg)]">
                      {cert.title}
                    </div>
                    <div className="text-xs text-[var(--muted)] mt-1 flex items-center justify-between">
                      <span>{cert.organization}</span>
                      <span className="font-mono text-[11px]">
                        {cert.dateLabel}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/parcours"
              className="group inline-flex items-center justify-between pt-4 border-t border-[var(--border)] text-xs font-mono uppercase tracking-[0.12em] text-[var(--fg)] hover:text-[var(--accent)] transition-colors"
            >
              <span>Formations &amp; justificatifs</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
