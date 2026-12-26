"use client";

import * as React from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  MapPin,
  MessageCircle,
} from "lucide-react";
import type { SiteProfile } from "@/db/schema";
import { LineReveal, MagneticWrap } from "@/components/motion/primitives";
import { formatWhatsAppUrl } from "@/lib/utils";

const EASE_ARCH = [0.22, 1, 0.36, 1] as const;

export function HomeHero({
  profile,
  projectCount,
}: {
  profile: SiteProfile;
  projectCount: number;
}) {
  const prefersReduced = useReducedMotion();
  const sectionRef = React.useRef<HTMLElement>(null);

  const lightX = useMotionValue(0);
  const lightY = useMotionValue(0);
  const smoothLightX = useSpring(lightX, { stiffness: 100, damping: 24 });
  const smoothLightY = useSpring(lightY, { stiffness: 100, damping: 24 });

  const whatsappUrl = formatWhatsAppUrl(
    profile.whatsappNumber,
    "Bonjour Mardochée, je souhaite discuter d'un projet avec vous."
  );

  const handleHeroMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    lightX.set(relX * 28);
    lightY.set(relY * 18);
  };

  const handleHeroLeave = () => {
    lightX.set(0);
    lightY.set(0);
  };

  const commaIdx = profile.tagline.indexOf(",");
  const headlinePrimary =
    commaIdx > 0 ? profile.tagline.slice(0, commaIdx + 1) : profile.tagline;
  const headlineSecondary =
    commaIdx > 0 ? profile.tagline.slice(commaIdx + 1).trim() : "";

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleHeroMove}
      onMouseLeave={handleHeroLeave}
      className="relative overflow-hidden bg-[var(--bg)]"
    >
      {/* Clean ambient studio top wash — zero wireframe grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[900px] h-[420px] opacity-60 dark:opacity-50"
        style={{
          background:
            "radial-gradient(ellipse at center, var(--accent-soft) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 pt-6 sm:pt-10 pb-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            {/* Clean Eyebrow Pill — no dots, no harsh borders */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_ARCH }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-[0.12em] bg-[var(--accent-soft)] text-[var(--accent)] font-medium">
                {profile.roleTitle}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-mono text-[var(--muted)]">
                <MapPin className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>{profile.location}</span>
              </span>
            </motion.div>

            {/* Monumental Clean Headline */}
            <LineReveal delay={0.05}>
              <h1 className="text-[32px] sm:text-4xl lg:text-[46px] xl:text-[54px] font-semibold tracking-[-0.035em] leading-[1.07] text-[var(--fg)]">
                <span>{headlinePrimary}</span>
                {headlineSecondary && (
                  <>
                    {" "}
                    <span className="font-normal text-[var(--muted)]">
                      {headlineSecondary}
                    </span>
                  </>
                )}
              </h1>
            </LineReveal>

            {/* Bio */}
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: EASE_ARCH }}
              className="text-sm sm:text-base leading-[1.7] text-[var(--muted)] max-w-xl"
            >
              Je suis{" "}
              <strong className="font-semibold text-[var(--fg)]">
                {profile.displayName}
              </strong>
              . {profile.shortBio}
            </motion.p>

            {/* Sleek Pill Action Cluster */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: EASE_ARCH }}
              className="flex flex-wrap items-center gap-2.5 pt-1"
            >
              <MagneticWrap>
                <Link
                  href="/projets"
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-xs sm:text-sm font-medium bg-[var(--fg)] text-[var(--bg)] shadow-sm hover:opacity-92 transition-opacity"
                >
                  <span>Explorer mes projets</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </MagneticWrap>

              <MagneticWrap>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-xs sm:text-sm font-medium border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  <span>Me contacter</span>
                </Link>
              </MagneticWrap>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-full text-xs sm:text-sm font-medium border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[var(--accent)]" />
                <span>WhatsApp</span>
              </a>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-[var(--muted)]"
            >
              {profile.cvUrl && (
                <a
                  href={profile.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="inline-flex items-center gap-1.5 text-[var(--fg)] hover:text-[var(--accent)] transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>Télécharger le CV</span>
                </a>
              )}
              {profile.githubUrl && (
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[var(--fg)] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
              {profile.linkedinUrl && (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[var(--fg)] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </motion.div>

            {/* Clean Proof Strip */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: EASE_ARCH }}
              className="pt-4 grid grid-cols-3 gap-3 max-w-xl"
            >
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--muted)]">
                  Expérience
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[var(--fg)] mt-0.5 truncate">
                  Melesisoft
                </div>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--muted)]">
                  Formation
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[var(--fg)] mt-0.5 truncate">
                  CFI-CIRAS
                </div>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--muted)]">
                  Portfolio
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[var(--fg)] mt-0.5 truncate">
                  {projectCount} projets
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Sleek Sculpted Portrait Stage */}
          <div className="lg:col-span-5 flex items-center justify-center lg:justify-end">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.14, ease: EASE_ARCH }}
              style={{ boxShadow: "var(--shadow-card)" }}
              className="relative w-full max-w-[380px] lg:max-w-[410px] h-[350px] sm:h-[400px] lg:h-[445px] rounded-3xl flex items-end justify-center overflow-hidden border border-[var(--border)] bg-[var(--surface)]"
            >
              {/* Soft Studio Gradient Wash */}
              <div
                aria-hidden="true"
                style={{ background: "var(--studio-monolith)" }}
                className="pointer-events-none absolute inset-0"
              />

              {/* Dynamic Studio Rim-Light behind shoulders (face & skin 100% untouched) */}
              <motion.div
                aria-hidden="true"
                style={
                  prefersReduced
                    ? { background: "var(--studio-glow)" }
                    : {
                        background: "var(--studio-glow)",
                        x: smoothLightX,
                        y: smoothLightY,
                      }
                }
                className="pointer-events-none absolute -inset-6"
              />

              {/* Subtle Availability Pill Top-Left */}
              {profile.availableForWork && (
                <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between text-[11px] font-mono">
                  <span className="px-3 py-1 rounded-full bg-[var(--bg)]/80 backdrop-blur-md border border-[var(--border)] text-[var(--accent)]">
                    Disponible · Freelance
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[var(--bg)]/80 backdrop-blur-md border border-[var(--border)] text-[var(--muted)]">
                    Web &amp; Mobile
                  </span>
                </div>
              )}

              {/* Unmodified Cutout Portrait */}
              <img
                src={profile.avatarUrl || "/images/mardochee-detoure.png"}
                alt={`Portrait de ${profile.displayName}`}
                className="relative z-10 h-[89%] w-auto max-w-[88%] object-contain object-bottom select-none"
                loading="eager"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
