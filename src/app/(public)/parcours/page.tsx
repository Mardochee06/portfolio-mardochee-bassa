import type { Metadata } from "next";
import { Award, ExternalLink, GraduationCap } from "lucide-react";
import { getEducationCertifications, getExperiences } from "@/lib/data";
import { ExperienceTimeline } from "@/components/parcours/experience-timeline";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/motion/primitives";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Expériences, Formations & Certifications",
  description:
    "Parcours chronologique de Mardochée BASSA : Développeur Full Stack chez Melesisoft, projets indépendants, Génie Logiciel au CFI-CIRAS, certifications Cisco et Agile/Scrum.",
};

export default async function ParcoursPage() {
  const [experiences, allEdu] = await Promise.all([
    getExperiences(),
    getEducationCertifications(),
  ]);

  const formations = allEdu.filter((e) => e.type === "formation");
  const certifications = allEdu.filter((e) => e.type === "certification");

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-20">
      {/* Header */}
      <ScrollReveal className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-widest text-[var(--accent)]">
          <span className="w-6 h-px bg-[var(--accent)]" />
          <span>Parcours professionnel &amp; académique</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-[var(--fg)]">
          Expériences, formations et certifications.
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          Un parcours alliant expérience concrète en entreprise (Melesisoft),
          accompagnement de projets indépendants et formation solide en Génie
          Logiciel et réseaux.
        </p>
      </ScrollReveal>

      {/* Experiences Chronological Timeline */}
      <section className="space-y-8">
        <ScrollReveal>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--fg)]">
            01 · Expériences professionnelles
          </h2>
        </ScrollReveal>
        <ExperienceTimeline experiences={experiences} />
      </section>

      {/* Formations */}
      <section className="space-y-6 pt-10 border-t border-[var(--border)]">
        <ScrollReveal className="flex items-center gap-2.5">
          <GraduationCap className="w-5 h-5 text-[var(--accent)]" />
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--fg)]">
            02 · Formations
          </h2>
        </ScrollReveal>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {formations.map((item) => (
            <StaggerItem
              key={item.id}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2 text-xs font-mono">
                <span className="text-[var(--accent)]">{item.organization}</span>
                <span className="text-[var(--muted)]">{item.dateLabel}</span>
              </div>
              <h3 className="text-lg font-semibold tracking-tight text-[var(--fg)]">
                {item.title}
              </h3>
              {item.details && (
                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  {item.details}
                </p>
              )}
              {item.credentialUrl && (
                <a
                  href={item.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--accent)] hover:underline pt-1"
                >
                  <span>Voir le justificatif</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* Certifications */}
      <section className="space-y-6 pt-10 border-t border-[var(--border)]">
        <ScrollReveal className="flex items-center gap-2.5">
          <Award className="w-5 h-5 text-[var(--accent)]" />
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--fg)]">
            03 · Certifications &amp; Attestations
          </h2>
        </ScrollReveal>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certifications.map((cert) => (
            <StaggerItem
              key={cert.id}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 flex flex-col justify-between gap-4 hover:border-[var(--border-strong)] transition-colors"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-[var(--accent)]">
                    {cert.organization}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[var(--bg)] border border-[var(--border)] text-[var(--muted)]">
                    {cert.dateLabel}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-semibold tracking-tight text-[var(--fg)]">
                  {cert.title}
                </h3>
                {cert.details && (
                  <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">
                    {cert.details}
                  </p>
                )}
              </div>

              {cert.credentialUrl && (
                <div className="pt-3 border-t border-[var(--border)]">
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--fg)] hover:text-[var(--accent)] transition-colors"
                  >
                    <span>Consulter le justificatif</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>
    </div>
  );
}
