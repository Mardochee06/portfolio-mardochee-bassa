import type { Metadata } from "next";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { getSiteProfile } from "@/lib/data";
import { ContactForm } from "@/components/contact/contact-form";
import { formatWhatsAppUrl } from "@/lib/utils";
import { ScrollReveal } from "@/components/motion/primitives";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez Mardochée BASSA pour un projet web, mobile, une digitalisation d'activité ou une collaboration technique.",
};

export default async function ContactPage() {
  const profile = await getSiteProfile();
  const whatsappUrl = formatWhatsAppUrl(
    profile.whatsappNumber,
    "Bonjour Mardochée, je vous écris depuis votre portfolio."
  );

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-12">
      <ScrollReveal className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-widest text-[var(--accent)]">
          <span className="w-6 h-px bg-[var(--accent)]" />
          <span>Contact &amp; Collaboration</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-[var(--fg)]">
          Parlons de votre projet.
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed">
          Besoin d&apos;une application web ou mobile, d&apos;un outil de gestion
          sur mesure ou d&apos;un développeur Full Stack ? Utilisez le formulaire
          ci-dessous ou contactez-moi directement sur WhatsApp.
        </p>
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Direct Channels */}
        <ScrollReveal className="lg:col-span-5 space-y-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-2xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] p-5 transition-colors hover:border-[var(--accent)]"
          >
            <div className="flex items-center gap-3.5">
              <span className="h-10 w-10 rounded-xl bg-[var(--accent)] text-white flex items-center justify-center">
                <MessageCircle className="w-5 h-5" />
              </span>
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-[var(--accent)]">
                  Réponse rapide · WhatsApp
                </div>
                <div className="text-sm font-semibold text-[var(--fg)] mt-0.5">
                  {profile.phone}
                </div>
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[var(--accent)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] divide-y divide-[var(--border)]">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center justify-between p-5 hover:bg-[var(--bg)]/60 transition-colors"
            >
              <div className="flex items-center gap-3.5">
                <Mail className="w-4 h-4 text-[var(--accent)]" />
                <div>
                  <div className="text-xs font-mono text-[var(--muted)]">
                    E-mail professionnel
                  </div>
                  <div className="text-sm font-medium text-[var(--fg)]">
                    {profile.email}
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[var(--muted)]" />
            </a>

            <a
              href={`tel:${profile.phone.replace(/\s+/g, "")}`}
              className="flex items-center justify-between p-5 hover:bg-[var(--bg)]/60 transition-colors"
            >
              <div className="flex items-center gap-3.5">
                <Phone className="w-4 h-4 text-[var(--accent)]" />
                <div>
                  <div className="text-xs font-mono text-[var(--muted)]">
                    Téléphone
                  </div>
                  <div className="text-sm font-medium text-[var(--fg)]">
                    {profile.phone}
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[var(--muted)]" />
            </a>

            {profile.linkedinUrl && (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-5 hover:bg-[var(--bg)]/60 transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <Linkedin className="w-4 h-4 text-[var(--accent)]" />
                  <div>
                    <div className="text-xs font-mono text-[var(--muted)]">
                      LinkedIn
                    </div>
                    <div className="text-sm font-medium text-[var(--fg)]">
                      Mardochée BASSA
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--muted)]" />
              </a>
            )}

            {profile.githubUrl && (
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-5 hover:bg-[var(--bg)]/60 transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <Github className="w-4 h-4 text-[var(--accent)]" />
                  <div>
                    <div className="text-xs font-mono text-[var(--muted)]">
                      GitHub
                    </div>
                    <div className="text-sm font-medium text-[var(--fg)]">
                      github.com/Mardochee06
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[var(--muted)]" />
              </a>
            )}

            <div className="flex items-center gap-3.5 p-5">
              <MapPin className="w-4 h-4 text-[var(--accent)]" />
              <div>
                <div className="text-xs font-mono text-[var(--muted)]">
                  Localisation
                </div>
                <div className="text-sm font-medium text-[var(--fg)]">
                  {profile.location} · Missions locales &amp; à distance
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Form */}
        <ScrollReveal delay={0.1} className="lg:col-span-7">
          <ContactForm />
        </ScrollReveal>
      </div>
    </div>
  );
}
