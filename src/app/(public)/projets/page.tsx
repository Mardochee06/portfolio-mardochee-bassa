import type { Metadata } from "next";
import { getProjects } from "@/lib/data";
import { ProjectsExplorer } from "@/components/projects/projects-explorer";
import { ScrollReveal } from "@/components/motion/primitives";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projets & Réalisations",
  description:
    "Découvrez les applications web et mobiles conçues et développées par Mardochée BASSA : Styfer Groupe, Parapharmacie, KoTanga School, PesaMenga, HeureuseShop, EadcApp.",
};

export default async function ProjectsPage() {
  const projects = await getProjects({ onlyPublished: true });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-14 sm:py-20 space-y-12">
      <ScrollReveal className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--accent)]">
          <span className="w-8 h-px bg-[var(--accent)]" />
          <span>Projets &amp; Études de cas</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.035em] text-[var(--fg)] leading-[1.04]">
          Réalisations web, mobiles{" "}
          <span className="font-normal text-[var(--muted)]">
            et outils de gestion.
          </span>
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          Chaque projet répond à un problème métier précis. Les statuts indiquent
          honnêtement ce qui est en production, terminé ou en cours de
          développement.
        </p>
      </ScrollReveal>

      <ProjectsExplorer projects={projects} />
    </div>
  );
}
