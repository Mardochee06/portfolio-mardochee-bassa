"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Award,
  Briefcase,
  Check,
  Code2,
  Database,
  ExternalLink,
  FolderKanban,
  KeyRound,
  LogOut,
  Mail,
  Trash2,
  User,
} from "lucide-react";
import type {
  ContactMessage,
  EducationCertification,
  Experience,
  Project,
  SiteProfile,
  Skill,
} from "@/db/schema";
import { ProfileManager } from "./profile-manager";
import { ProjectsManager } from "./projects-manager";
import {
  EducationManager,
  ExperiencesManager,
  SkillsManager,
} from "./career-manager";

type TabId =
  | "profile"
  | "projects"
  | "skills"
  | "experiences"
  | "education"
  | "messages"
  | "security";

export function AdminDashboard({
  adminEmail,
  initialProfile,
  initialProjects,
  initialSkills,
  initialExperiences,
  initialEducation,
  initialMessages,
  systemStatus,
}: {
  adminEmail: string;
  initialProfile: SiteProfile;
  initialProjects: Project[];
  initialSkills: Skill[];
  initialExperiences: Experience[];
  initialEducation: EducationCertification[];
  initialMessages: ContactMessage[];
  systemStatus: {
    neonConfigured: boolean;
    blobConfigured: boolean;
    resendConfigured: boolean;
  };
}) {
  const router = useRouter();
  const [tab, setTab] = React.useState<TabId>("projects");
  const [profile, setProfile] = React.useState(initialProfile);
  const [projects, setProjects] = React.useState(initialProjects);
  const [skills, setSkills] = React.useState(initialSkills);
  const [experiences, setExperiences] = React.useState(initialExperiences);
  const [education, setEducation] = React.useState(initialEducation);
  const [messages, setMessages] = React.useState(initialMessages);

  // Security password form
  const [currentPassword, setCurrentPassword] = React.useState("");
  const [newPassword, setNewPassword] = React.useState("");
  const [pwMsg, setPwMsg] = React.useState<string | null>(null);

  const unreadCount = messages.filter((m) => !m.isRead).length;

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const toggleRead = async (msg: ContactMessage) => {
    const res = await fetch("/api/admin/messages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: msg.id, isRead: !msg.isRead }),
    });
    if (res.ok) {
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, isRead: !m.isRead } : m))
      );
    }
  };

  const deleteMessage = async (id: number) => {
    const res = await fetch(`/api/admin/messages?id=${id}`, {
      method: "DELETE",
    });
    if (res.ok) setMessages((prev) => prev.filter((m) => m.id !== id));
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwMsg(null);
    const res = await fetch("/api/auth/password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    const data = await res.json();
    if (!res.ok) {
      setPwMsg(data.error || "Erreur.");
      return;
    }
    setCurrentPassword("");
    setNewPassword("");
    setPwMsg("Mot de passe administrateur mis à jour.");
  };

  const tabs: Array<{
    id: TabId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }> = [
    { id: "projects", label: "Projets", icon: FolderKanban, badge: projects.length },
    { id: "profile", label: "Profil & CV", icon: User },
    { id: "skills", label: "Compétences", icon: Code2, badge: skills.length },
    { id: "experiences", label: "Expériences", icon: Briefcase },
    { id: "education", label: "Formations & Certifs", icon: Award },
    { id: "messages", label: "Messages", icon: Mail, badge: unreadCount },
    { id: "security", label: "Sécurité & État", icon: KeyRound },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      {/* Admin Top Header */}
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] px-1.5 py-0.5 border border-[var(--border-strong)] text-[var(--fg)]">
              MB
            </span>
            <div>
              <div className="text-sm font-semibold text-[var(--fg)]">
                Administration · {profile.displayName}
              </div>
              <div className="text-[11px] font-mono text-[var(--muted)]">
                {adminEmail}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs border border-[var(--border)] bg-[var(--bg)] text-[var(--fg)] hover:border-[var(--border-strong)]"
            >
              <span>Voir le site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs border border-[var(--border)] text-[var(--muted)] hover:text-red-500 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Déconnexion</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Tabs bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {tabs.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium whitespace-nowrap border transition-colors cursor-pointer ${
                  active
                    ? "bg-[var(--fg)] text-[var(--bg)] border-[var(--fg)]"
                    : "bg-[var(--surface)] text-[var(--muted)] border-[var(--border)] hover:text-[var(--fg)]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
                {typeof item.badge === "number" && item.badge > 0 && (
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                      active
                        ? "bg-[var(--bg)]/20 text-[var(--bg)]"
                        : item.id === "messages"
                          ? "bg-[var(--accent)] text-white"
                          : "bg-[var(--bg)] text-[var(--muted)]"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Panel */}
        {tab === "profile" && (
          <ProfileManager initialProfile={profile} onSaved={setProfile} />
        )}
        {tab === "projects" && (
          <ProjectsManager initialProjects={projects} onChange={setProjects} />
        )}
        {tab === "skills" && (
          <SkillsManager initialSkills={skills} onChange={setSkills} />
        )}
        {tab === "experiences" && (
          <ExperiencesManager
            initialExperiences={experiences}
            onChange={setExperiences}
          />
        )}
        {tab === "education" && (
          <EducationManager
            initialItems={education}
            onChange={setEducation}
          />
        )}

        {tab === "messages" && (
          <div className="space-y-4">
            <h2 className="text-base font-semibold text-[var(--fg)]">
              Messages reçus ({messages.length})
            </h2>
            {messages.length === 0 ? (
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-10 text-center text-sm text-[var(--muted)]">
                Aucun message reçu pour le moment.
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`rounded-2xl border p-5 space-y-3 ${
                    msg.isRead
                      ? "border-[var(--border)] bg-[var(--surface)]"
                      : "border-[var(--accent)]/40 bg-[var(--surface)]"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        {!msg.isRead && (
                          <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                        )}
                        <span className="font-semibold text-sm text-[var(--fg)]">
                          {msg.subject}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-[var(--bg)] border border-[var(--border)] text-[var(--muted)]">
                          {msg.projectType}
                        </span>
                      </div>
                      <div className="text-xs text-[var(--muted)] mt-1">
                        De <strong className="text-[var(--fg)]">{msg.name}</strong> (
                        <a
                          href={`mailto:${msg.email}`}
                          className="underline hover:text-[var(--accent)]"
                        >
                          {msg.email}
                        </a>
                        ) · {new Date(msg.createdAt).toLocaleString("fr-FR")}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleRead(msg)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs border border-[var(--border)] hover:border-[var(--border-strong)] cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>{msg.isRead ? "Marquer non lu" : "Marquer lu"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteMessage(msg.id)}
                        aria-label="Supprimer le message"
                        title="Supprimer le message"
                        className="p-2 rounded-lg border border-[var(--border)] text-red-500 hover:bg-red-500/10 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-[var(--fg)]/90 whitespace-pre-wrap leading-relaxed pt-2 border-t border-[var(--border)]">
                    {msg.message}
                  </p>
                </div>
              ))
            )}
          </div>
        )}

        {tab === "security" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Password update */}
            <form
              onSubmit={handlePasswordChange}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4"
            >
              <h2 className="text-base font-semibold text-[var(--fg)]">
                Modifier le mot de passe administrateur
              </h2>
              <input
                type="password"
                required
                placeholder="Mot de passe actuel"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--fg)]"
              />
              <input
                type="password"
                required
                minLength={8}
                placeholder="Nouveau mot de passe (8 caractères min.)"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--fg)]"
              />
              {pwMsg && (
                <div className="text-xs text-[var(--accent)] font-mono">
                  {pwMsg}
                </div>
              )}
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full text-xs font-medium bg-[var(--fg)] text-[var(--bg)] cursor-pointer"
              >
                Mettre à jour le mot de passe
              </button>
            </form>

            {/* Infrastructure Status */}
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-base font-semibold text-[var(--fg)]">
                <Database className="w-4 h-4 text-[var(--accent)]" />
                <span>État des services connectés</span>
              </div>
              <div className="divide-y divide-[var(--border)] text-xs">
                <StatusRow
                  label="Base de données (Neon PostgreSQL)"
                  ok={systemStatus.neonConfigured}
                  okText="Connecté à Neon"
                  fallbackText="Mode local (data/local-store.json)"
                />
                <StatusRow
                  label="Stockage fichiers (Vercel Blob)"
                  ok={systemStatus.blobConfigured}
                  okText="Vercel Blob actif"
                  fallbackText="Mode local (public/uploads)"
                />
                <StatusRow
                  label="E-mails contact (Resend)"
                  ok={systemStatus.resendConfigured}
                  okText="Envoi e-mail actif"
                  fallbackText="Sauvegarde BDD uniquement (ajoutez RESEND_API_KEY)"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function StatusRow({
  label,
  ok,
  okText,
  fallbackText,
}: {
  label: string;
  ok: boolean;
  okText: string;
  fallbackText: string;
}) {
  return (
    <div className="py-3 flex items-center justify-between gap-3">
      <span className="text-[var(--fg)] font-medium">{label}</span>
      <span
        className={`font-mono ${
          ok ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"
        }`}
      >
        {ok ? okText : fallbackText}
      </span>
    </div>
  );
}
