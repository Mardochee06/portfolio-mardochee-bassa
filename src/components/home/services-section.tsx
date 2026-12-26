"use client";

import { ArrowUpRight, Globe, Layers, Server, Smartphone } from "lucide-react";
import Link from "next/link";
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/primitives";
import { SpotlightCard } from "@/components/motion/spotlight-card";

const SERVICES = [
  {
    num: "01",
    icon: Globe,
    title: "Applications Web & Plateformes",
    description:
      "Sites professionnels, catalogues e-commerce, tableaux de bord et logiciels de gestion conçus avec Next.js, React ou Laravel.",
    deliverables: "Next.js · React · Laravel · TypeScript",
  },
  {
    num: "02",
    icon: Smartphone,
    title: "Applications Mobiles",
    description:
      "Applications Android & iOS fluides avec React Native et Expo, pensées pour une utilisation terrain rapide.",
    deliverables: "React Native · Expo · SQLite · API",
  },
  {
    num: "03",
    icon: Layers,
    title: "Digitalisation d'activités",
    description:
      "Analyse de vos processus métier (stock, ventes, scolarité, trésorerie, commandes) et transformation en outils clairs et durables.",
    deliverables: "Analyse métier · BDD · Back-office",
  },
  {
    num: "04",
    icon: Server,
    title: "Déploiement Cloud & Suivi",
    description:
      "Mise en production fiable (Vercel, Neon, Render), administration de bases de données, optimisation et maintenance continue.",
    deliverables: "Vercel · Neon · Render · PostgreSQL",
  },
];

export function ServicesSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
      <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 sm:mb-12">
        <div className="space-y-2.5 max-w-2xl">
          <div className="text-xs font-mono uppercase tracking-[0.18em] text-[var(--accent)]">
            02 · Services &amp; Accompagnement
          </div>
          <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.1] text-[var(--fg)]">
            Du besoin métier{" "}
            <span className="font-normal text-[var(--muted)]">
              jusqu&apos;à la mise en production.
            </span>
          </h2>
        </div>

        <Link
          href="/contact"
          className="group inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[var(--fg)] hover:text-[var(--accent)] transition-colors"
        >
          <span>Parler de votre projet</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </ScrollReveal>

      <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {SERVICES.map((service) => {
          const Icon = service.icon;
          return (
            <StaggerItem key={service.num}>
              <SpotlightCard
                className="h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 transition-all duration-300 hover:border-[var(--border-strong)] hover:-translate-y-1"
              >
                <div
                  className="flex flex-col justify-between gap-6 h-full"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="h-10 w-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="font-mono text-xs text-[var(--muted-soft)]">
                        {service.num}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[var(--fg)]">
                        {service.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[var(--muted)]">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[var(--border)] flex items-center justify-between gap-3 text-[11px] font-mono text-[var(--muted)]">
                    <span>{service.deliverables}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0 text-[var(--muted-soft)] group-hover:text-[var(--accent)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </SpotlightCard>
            </StaggerItem>
          );
        })}
      </StaggerContainer>
    </section>
  );
}
