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
      className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--bg)]"
    >
      {/* Subtle architectural blueprint lines */}
      <div className="pointer-events-none absolute inset-0 arch-grid-subtle opacity-35 [mask-image:radial-gradient(ellipse_at_70%_35%,black_25%,transparent_80%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 pt-5 sm:pt-7 pb-8 lg:pb-10">
        {/* Compact Top Architectural Meta Rail */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_ARCH }}
          className="flex flex-wrap items-center justify-between gap-2 pb-4 sm:pb-5 border-b border-[var(--border)] text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--muted)]"
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-[var(--fg)] font-medium">
              01 / {profile.roleTitle}
            </span>
            <span className="text-[var(--border-strong)]">/</span>
            <span>{profile.location}</span>
          </div>

          {profile.availableForWork && (
            <span className="text-[var(--accent)] border-l-2 border-[var(--accent)] pl-2.5">
              {profile.availabilityText}
            </span>
          )}
        </motion.div>

        {/* Main Balanced Two-Column Hero — Text & Full Portrait visible together above the fold */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pt-6 sm:pt-8">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <LineReveal delay={0.05}>
              <h1 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[52px] font-semibold tracking-[-0.035em] leading-[1.06] text-[var(--fg)]">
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

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: EASE_ARCH }}
              className="text-sm sm:text-base leading-[1.68] text-[var(--muted)] max-w-xl"
            >
              Je suis{" "}
              <strong className="font-semibold text-[var(--fg)]">
                {profile.displayName}
              </strong>
              . {profile.shortBio}
            </motion.p>

            {/* Action Cluster */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: EASE_ARCH }}
              className="flex flex-wrap items-center gap-2.5 pt-1"
            >
              <MagneticWrap>
                <Link
                  href="/projets"
                  className="group inline-flex items-center gap-2.5 px-5 py-3 text-xs sm:text-sm font-medium bg-[var(--fg)] text-[var(--bg)] transition-opacity hover:opacity-92"
                >
                  <span>Explorer mes réalisations</span>
                  <span className="relative overflow-hidden w-4 h-4 inline-flex items-center justify-center">
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-5" />
                    <ArrowRight className="w-4 h-4 absolute -translate-x-5 transition-transform duration-300 group-hover:translate-x-0" />
                  </span>
                </Link>
              </MagneticWrap>

              <MagneticWrap>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-medium border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  <span>Discuter de votre projet</span>
                </Link>
              </MagneticWrap>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-medium border border-[var(--border)] text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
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

            {/* Compact Architectural Proof Strip */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: EASE_ARCH }}
              className="pt-5 border-t border-[var(--border)] grid grid-cols-3 gap-4 max-w-xl"
            >
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--muted)]">
                  Expérience
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[var(--fg)] mt-0.5">
                  Melesisoft &amp; Indépendant
                </div>
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--muted)]">
                  Formation
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[var(--fg)] mt-0.5">
                  Génie Logiciel · CFI-CIRAS
                </div>
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[var(--muted)]">
                  Portfolio
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[var(--fg)] mt-0.5">
                  {projectCount} projets présentés
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Sculptural Portrait Stage — Directly aligned beside text, fully visible above the fold */}
          <div className="lg:col-span-5 flex items-center justify-center lg:justify-end">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.14, ease: EASE_ARCH }}
              className="relative w-full max-w-[380px] lg:max-w-[400px] h-[340px] sm:h-[390px] lg:h-[430px] flex items-end justify-center overflow-hidden border border-[var(--border)] bg-[var(--surface)]"
            >
              {/* Subtle vertical light monolith */}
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

              {/* Subtle architectural coordinates along right edge */}
              <div
                aria-hidden="true"
                className="hidden sm:flex absolute right-3 top-5 bottom-5 items-center text-[10px] font-mono tracking-[0.2em] text-[var(--muted-soft)] writing-vertical select-none z-20"
              >
                WEB &amp; MOBILE · 04°16&apos;S 15°17&apos;E
              </div>

              {/* Unmodified Cutout Portrait */}
              <img
                src={profile.avatarUrl || "/images/mardochee-detoure.png"}
                alt={`Portrait de ${profile.displayName}`}
                className="relative z-10 h-[92%] w-auto max-w-[88%] object-contain object-bottom select-none"
                loading="eager"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
