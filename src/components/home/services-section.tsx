"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/motion/primitives";
import { SpotlightCard } from "@/components/motion/spotlight-card";

const SERVICES = [
  {
    num: "01",
    tag: "WEB SUR MESURE",
    title: "Applications Web & Plateformes",
    description:
      "Sites professionnels, catalogues e-commerce, tableaux de bord et logiciels de gestion conçus avec Next.js, React ou Laravel.",
    deliverables: "Next.js · TypeScript · Laravel · SEO",
  },
  {
    num: "02",
    tag: "MOBILE TERRAIN",
    title: "Applications Mobiles iOS & Android",
    description:
      "Applications mobiles rapides et intuitives avec React Native et Expo, pensées pour fonctionner proprement sur le terrain.",
    deliverables: "React Native · Expo · SQLite · API",
  },
  {
    num: "03",
    tag: "TRANSFORMATION",
    title: "Digitalisation d'activités métier",
    description:
      "Analyse de vos processus internes (stock, ventes, scolarité, trésorerie, commandes) et conception d'outils clairs et durables.",
    deliverables: "Analyse métier · Modélisation BDD · Back-office",
  },
  {
    num: "04",
    tag: "PRODUCTION & SUIVI",
    title: "Déploiement Cloud & Maintenance",
    description:
      "Mise en ligne fiable (Vercel, Neon, Render), administration de bases de données, optimisation des performances et évolutions.",
    deliverables: "Vercel · Neon · Render · PostgreSQL · Oracle",
  },
];

export function ServicesSection() {
  return (
    <section className="border-b border-[var(--border)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-20 sm:py-28">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--accent)]">
              <span className="w-8 h-px bg-[var(--accent)]" />
              <span>02 / Accompagnement &amp; Services</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] leading-[1.08] text-[var(--fg)]">
              Du besoin métier{" "}
              <span className="font-normal text-[var(--muted)]">
                jusqu&apos;à la mise en production.
              </span>
            </h2>
          </div>

          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[var(--fg)] hover:text-[var(--accent)] transition-colors border-b border-[var(--border-strong)] pb-1"
          >
            <span>Parler de votre projet</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </ScrollReveal>

        {/* Architectural 1px hairline-divided 2x2 matrix (no generic floating rounded boxes) */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 border border-[var(--border)] arch-hairline-grid">
          {SERVICES.map((service) => (
            <StaggerItem key={service.num} className="bg-[var(--surface)]">
              <SpotlightCard className="h-full p-7 sm:p-9 lg:p-10">
                <div className="flex flex-col justify-between gap-8 h-full">
                  <div className="space-y-5">
                    <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
                      <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[var(--accent)]">
                        {service.tag}
                      </span>
                      <span className="font-mono text-2xl sm:text-3xl font-light tracking-tight text-[var(--muted-soft)] group-hover:text-[var(--fg)] transition-colors">
                        {service.num}
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                        {service.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--muted)] max-w-lg">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[var(--border)] flex items-center justify-between gap-3 text-[11px] font-mono text-[var(--muted)]">
                    <span>{service.deliverables}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0 text-[var(--muted-soft)] group-hover:text-[var(--accent)] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
