import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { getSiteProfile, getSkills } from "@/lib/data";
import { SkillsMatrix } from "@/components/skills/skills-matrix";
import { ScrollReveal } from "@/components/motion/primitives";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "À propos & Compétences",
  description:
    "Parcours, formation en Génie Logiciel au CFI-CIRAS, vision du développement et compétences techniques de Mardochée BASSA.",
};

export default async function AboutPage() {
  const [profile, skills] = await Promise.all([getSiteProfile(), getSkills()]);

  const bioParagraphs = profile.longBio
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-14 sm:py-20 space-y-24">
      {/* Intro & Portrait */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <ScrollReveal className="lg:col-span-7 space-y-7">
          <div className="inline-flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--accent)]">
            <span className="w-8 h-px bg-[var(--accent)]" />
            <span>À propos</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.035em] text-[var(--fg)] leading-[1.04]">
            {profile.fullName}
          </h1>
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[var(--muted)]">
            {profile.roleTitle} · {profile.location}
          </p>

          <div className="space-y-4 text-base text-[var(--muted)] leading-[1.75] pt-2">
            {bioParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Editorial Vision Block — NO star/sparkle icon */}
          <blockquote className="border-t border-b border-[var(--border)] py-7 my-4 space-y-3">
            <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--accent)]">
              <span className="w-6 h-px bg-[var(--accent)]" />
              <span>Ma vision du développement</span>
            </div>
            <p className="text-lg sm:text-xl font-medium tracking-[-0.015em] text-[var(--fg)] leading-relaxed">
              « {profile.vision} »
            </p>
          </blockquote>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {profile.cvUrl && (
              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-medium bg-[var(--fg)] text-[var(--bg)] hover:opacity-90 transition-opacity"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Télécharger mon CV (PDF)</span>
              </a>
            )}
            <Link
              href="/parcours"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-medium border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              <span>Expériences &amp; certifications</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </ScrollReveal>

        {/* Sculptural Portrait & Facts */}
        <ScrollReveal delay={0.1} className="lg:col-span-5 space-y-4">
          <div
            className="relative rounded-3xl border border-[var(--border)] bg-[var(--surface)] pt-8 px-6 overflow-hidden flex flex-col items-center justify-end"
            style={{
              backgroundImage: "var(--studio-monolith)",
              boxShadow: "var(--shadow-card)",
            }}
          >
            <div
              className="pointer-events-none absolute inset-0"
              style={{ background: "var(--studio-glow)" }}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profile.avatarUrl || "/images/mardochee-detoure.png"}
              alt={profile.displayName}
              className="relative z-10 w-[82%] max-w-[310px] h-auto object-contain"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div
              style={{ boxShadow: "var(--shadow-card)" }}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-2"
            >
              <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--accent)]">
                Formation
              </div>
              <div className="text-sm font-semibold text-[var(--fg)]">
                Licence 3 Génie Logiciel
              </div>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                CFI-CIRAS · Enseignements achevés, soutenance en attente.
              </p>
            </div>

            <div
              style={{ boxShadow: "var(--shadow-card)" }}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-2"
            >
              <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--accent)]">
                Langues &amp; Qualités
              </div>
              <div className="text-xs text-[var(--fg)] space-y-1">
                <p>Français : courant</p>
                <p className="text-[var(--muted)]">
                  Anglais : intermédiaire (doc technique)
                </p>
              </div>
              <p className="text-[11px] font-mono text-[var(--muted)] pt-1">
                Rigueur · Autonomie · Sens du service
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Skills Matrix */}
      <section className="space-y-10 pt-14 border-t border-[var(--border)]">
        <ScrollReveal className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--accent)]">
            <span className="w-8 h-px bg-[var(--accent)]" />
            <span>Compétences techniques</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[var(--fg)]">
            Technologies maîtrisées{" "}
            <span className="font-normal text-[var(--muted)]">
              et outils pratiqués.
            </span>
          </h2>
        </ScrollReveal>

        <SkillsMatrix skills={skills} />
      </section>
    </div>
  );
}
