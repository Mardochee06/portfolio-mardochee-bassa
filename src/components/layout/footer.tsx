import Link from "next/link";
import { ArrowUpRight, Lock, Mail, MessageCircle } from "lucide-react";
import type { SiteProfile } from "@/db/schema";
import { formatWhatsAppUrl } from "@/lib/utils";

export function Footer({ profile }: { profile: SiteProfile }) {
  const year = new Date().getFullYear();
  const whatsappUrl = formatWhatsAppUrl(
    profile.whatsappNumber,
    "Bonjour Mardochée, je vous contacte depuis votre portfolio concernant un projet."
  );

  return (
    <footer className="mt-24 border-t border-[var(--border)]">
      {/* High-Contrast Architectural Closing Band */}
      <div
        className="relative overflow-hidden border-b border-white/10"
        style={{
          backgroundColor: "var(--surface-inverse)",
          color: "var(--fg-inverse)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[460px] h-[360px] opacity-30"
          style={{
            background:
              "radial-gradient(circle at center, rgba(46,196,146,0.28), transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-16 sm:py-24 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div className="space-y-4 max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2ec492]">
              Disponible pour de nouveaux projets
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.035em] leading-[1.04]">
              Un projet web, mobile ou de digitalisation ?{" "}
              <span className="font-normal text-white/60">Parlons-en.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-xs sm:text-sm font-medium bg-white text-[#0c0d0f] hover:bg-white/90 transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Démarrer un échange</span>
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-xs sm:text-sm font-medium border border-white/20 text-white hover:border-[#34d399] hover:text-[#34d399] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp direct</span>
            </a>
          </div>
        </div>
      </div>

      {/* Structured Architectural Footer */}
      <div className="bg-[var(--bg)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-12">
          <div className="pb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
            <div className="space-y-3 lg:col-span-2">
              <div className="inline-flex items-baseline gap-2.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] px-1.5 py-0.5 border border-[var(--border-strong)] text-[var(--fg)]">
                  MB
                </span>
                <span className="font-semibold tracking-tight text-[var(--fg)]">
                  {profile.fullName}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--muted)] max-w-md">
                {profile.roleTitle} · {profile.location}. Conception,
                développement et maintenance d&apos;applications web et mobiles
                sur mesure.
              </p>
            </div>

            <div className="space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
                Navigation
              </div>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href="/"
                    className="text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
                  >
                    Accueil
                  </Link>
                </li>
                <li>
                  <Link
                    href="/projets"
                    className="text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
                  >
                    Projets &amp; études de cas
                  </Link>
                </li>
                <li>
                  <Link
                    href="/a-propos"
                    className="text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
                  >
                    À propos &amp; compétences
                  </Link>
                </li>
                <li>
                  <Link
                    href="/parcours"
                    className="text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
                  >
                    Expériences &amp; certifications
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
                Réseaux &amp; liens
              </div>
              <ul className="space-y-2 text-xs">
                {profile.githubUrl && (
                  <li>
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </li>
                )}
                {profile.linkedinUrl && (
                  <li>
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </li>
                )}
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
                  >
                    {profile.email}
                  </a>
                </li>
                {profile.externalLinks?.map((link, idx) => (
                  <li key={idx}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--muted)]">
            <p>
              © {year} {profile.displayName}. Tous droits réservés.
            </p>
            <div className="flex items-center gap-5">
              <span className="font-mono">{profile.location}</span>
              <Link
                href="/admin"
                className="inline-flex items-center gap-1 text-[var(--muted)] hover:text-[var(--fg)] transition-colors"
                title="Espace d'administration"
              >
                <Lock className="w-3 h-3" />
                <span>Admin</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
