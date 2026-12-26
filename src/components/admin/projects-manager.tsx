"use client";

import * as React from "react";
import {
  Eye,
  EyeOff,
  Loader2,
  Pencil,
  Plus,
  Save,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import type { Project, ProjectStatus } from "@/db/schema";
import { getProjectStatusMeta } from "@/lib/utils";

interface ProjectDraft {
  id?: number;
  title: string;
  slug: string;
  subtitle: string;
  category: string;
  accentColor: string;
  problem: string;
  objectives: string;
  featuresText: string;
  technologiesText: string;
  status: ProjectStatus;
  featured: boolean;
  published: boolean;
  demoUrl: string;
  githubUrl: string;
  coverImageUrl: string;
  screenshots: Array<{ url: string; caption: string }>;
  year: string;
  clientOrContext: string;
  sortOrder: number;
}

const EMPTY_DRAFT: ProjectDraft = {
  title: "",
  slug: "",
  subtitle: "",
  category: "Web",
  accentColor: "#0D6E5C",
  problem: "",
  objectives: "",
  featuresText: "",
  technologiesText: "",
  status: "en_developpement",
  featured: false,
  published: true,
  demoUrl: "",
  githubUrl: "",
  coverImageUrl: "",
  screenshots: [],
  year: String(new Date().getFullYear()),
  clientOrContext: "",
  sortOrder: 0,
};

function toDraft(p: Project): ProjectDraft {
  return {
    id: p.id,
    title: p.title,
    slug: p.slug,
    subtitle: p.subtitle,
    category: p.category,
    accentColor: p.accentColor,
    problem: p.problem,
    objectives: p.objectives,
    featuresText: (p.features || []).join("\n"),
    technologiesText: (p.technologies || []).join(", "),
    status: p.status,
    featured: p.featured,
    published: p.published,
    demoUrl: p.demoUrl || "",
    githubUrl: p.githubUrl || "",
    coverImageUrl: p.coverImageUrl || "",
    screenshots: p.screenshots || [],
    year: p.year || "2026",
    clientOrContext: p.clientOrContext || "",
    sortOrder: p.sortOrder ?? 0,
  };
}

export function ProjectsManager({
  initialProjects,
  onChange,
}: {
  initialProjects: Project[];
  onChange: (projects: Project[]) => void;
}) {
  const [list, setList] = React.useState<Project[]>(initialProjects);
  const [editing, setEditing] = React.useState<ProjectDraft | null>(null);
  const [saving, setSaving] = React.useState(false);
  const [uploading, setUploading] = React.useState(false);
  const [message, setMessage] = React.useState<string | null>(null);

  const syncList = (next: Project[]) => {
    setList(next);
    onChange(next);
  };

  const handleUploadImage = async (
    e: React.ChangeEvent<HTMLInputElement>,
    target: "cover" | "screenshot"
  ) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "projects");
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erreur d'upload.");

      if (target === "cover") {
        setEditing({ ...editing, coverImageUrl: data.url });
      } else {
        setEditing({
          ...editing,
          screenshots: [...editing.screenshots, { url: data.url, caption: "" }],
        });
      }
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Upload impossible.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setMessage(null);

    const payload = {
      title: editing.title,
      slug: editing.slug,
      subtitle: editing.subtitle,
      category: editing.category,
      accentColor: editing.accentColor,
      problem: editing.problem,
      objectives: editing.objectives,
      features: editing.featuresText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      technologies: editing.technologiesText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      status: editing.status,
      featured: editing.featured,
      published: editing.published,
      demoUrl: editing.demoUrl,
      githubUrl: editing.githubUrl,
      coverImageUrl: editing.coverImageUrl,
      screenshots: editing.screenshots,
      year: editing.year,
      clientOrContext: editing.clientOrContext,
      sortOrder: Number(editing.sortOrder) || 0,
    };

    try {
      const isUpdate = Boolean(editing.id);
      const url = isUpdate
        ? `/api/admin/projects/${editing.id}`
        : "/api/admin/projects";
      const res = await fetch(url, {
        method: isUpdate ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erreur de sauvegarde.");

      if (isUpdate) {
        syncList(list.map((p) => (p.id === data.id ? data : p)));
      } else {
        syncList([...list, data]);
      }
      setEditing(null);
      setMessage("Projet enregistré avec succès.");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Erreur serveur.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Supprimer définitivement ce projet ?")) return;
    const res = await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
    if (res.ok) {
      syncList(list.filter((p) => p.id !== id));
      setMessage("Projet supprimé.");
    }
  };

  const togglePublished = async (p: Project) => {
    const res = await fetch(`/api/admin/projects/${p.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ published: !p.published }),
    });
    if (res.ok) {
      const updated = await res.json();
      syncList(list.map((item) => (item.id === p.id ? updated : item)));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-[var(--fg)]">
            Projets &amp; Captures ({list.length})
          </h2>
          <p className="text-xs text-[var(--muted)]">
            Ajoutez vos liens de démo, dépôts GitHub, statuts et captures d&apos;écran.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            setEditing({ ...EMPTY_DRAFT, sortOrder: list.length + 1 })
          }
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium bg-[var(--fg)] text-[var(--bg)] cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Nouveau projet</span>
        </button>
      </div>

      {message && (
        <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-xs text-[var(--fg)]">
          {message}
        </div>
      )}

      {/* Editor Modal / Inline Card */}
      {editing && (
        <form
          onSubmit={handleSave}
          className="rounded-2xl border border-[var(--accent)]/40 bg-[var(--surface)] p-6 space-y-5"
        >
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
            <h3 className="text-sm font-semibold text-[var(--fg)]">
              {editing.id ? `Modifier : ${editing.title}` : "Créer un projet"}
            </h3>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="p-1.5 rounded-lg hover:bg-[var(--bg)] text-[var(--muted)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="Nom du projet *"
              required
              value={editing.title}
              onChange={(v) => setEditing({ ...editing, title: v })}
            />
            <Input
              label="Slug URL (auto si vide)"
              value={editing.slug}
              onChange={(v) => setEditing({ ...editing, slug: v })}
            />
            <Input
              label="Catégorie (ex. Web, Mobile)"
              value={editing.category}
              onChange={(v) => setEditing({ ...editing, category: v })}
            />
          </div>

          <Input
            label="Sous-titre / Résumé court *"
            required
            value={editing.subtitle}
            onChange={(v) => setEditing({ ...editing, subtitle: v })}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-mono uppercase text-[var(--muted)]">
                Statut
              </label>
              <select
                value={editing.status}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    status: e.target.value as ProjectStatus,
                  })
                }
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm text-[var(--fg)]"
              >
                <option value="en_production">En production</option>
                <option value="termine">Terminé</option>
                <option value="en_developpement">En développement</option>
              </select>
            </div>
            <Input
              label="Année"
              value={editing.year}
              onChange={(v) => setEditing({ ...editing, year: v })}
            />
            <Input
              label="Contexte / Client"
              value={editing.clientOrContext}
              onChange={(v) => setEditing({ ...editing, clientOrContext: v })}
            />
            <div className="space-y-1">
              <label className="text-xs font-mono uppercase text-[var(--muted)]">
                Couleur accent
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={editing.accentColor}
                  onChange={(e) =>
                    setEditing({ ...editing, accentColor: e.target.value })
                  }
                  className="h-10 w-12 rounded border border-[var(--border)] bg-transparent cursor-pointer"
                />
                <input
                  type="text"
                  value={editing.accentColor}
                  onChange={(e) =>
                    setEditing({ ...editing, accentColor: e.target.value })
                  }
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs font-mono text-[var(--fg)]"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TextArea
              label="Problème traité *"
              required
              rows={3}
              value={editing.problem}
              onChange={(v) => setEditing({ ...editing, problem: v })}
            />
            <TextArea
              label="Objectifs *"
              required
              rows={3}
              value={editing.objectives}
              onChange={(v) => setEditing({ ...editing, objectives: v })}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TextArea
              label="Fonctionnalités (une par ligne)"
              rows={4}
              value={editing.featuresText}
              onChange={(v) => setEditing({ ...editing, featuresText: v })}
            />
            <div className="space-y-4">
              <Input
                label="Technologies (séparées par des virgules)"
                value={editing.technologiesText}
                onChange={(v) => setEditing({ ...editing, technologiesText: v })}
              />
              <Input
                label="Lien démo / site en ligne"
                value={editing.demoUrl}
                onChange={(v) => setEditing({ ...editing, demoUrl: v })}
              />
              <Input
                label="Lien dépôt GitHub"
                value={editing.githubUrl}
                onChange={(v) => setEditing({ ...editing, githubUrl: v })}
              />
            </div>
          </div>

          {/* Cover & Screenshots */}
          <div className="pt-3 border-t border-[var(--border)] space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
              <Input
                label="Image de couverture (URL ou upload)"
                value={editing.coverImageUrl}
                onChange={(v) => setEditing({ ...editing, coverImageUrl: v })}
              />
              <div className="flex flex-wrap gap-2">
                <label className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-mono border border-[var(--border)] bg-[var(--bg)] cursor-pointer hover:border-[var(--border-strong)]">
                  {uploading ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Upload className="w-3.5 h-3.5 text-[var(--accent)]" />
                  )}
                  <span>Uploader couverture</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleUploadImage(e, "cover")}
                  />
                </label>

                <label className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-mono border border-[var(--border)] bg-[var(--bg)] cursor-pointer hover:border-[var(--border-strong)]">
                  <Upload className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>Ajouter une capture</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleUploadImage(e, "screenshot")}
                  />
                </label>
              </div>
            </div>

            {editing.screenshots.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {editing.screenshots.map((shot, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg)]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={shot.url}
                      alt=""
                      className="w-16 h-12 rounded object-cover shrink-0"
                    />
                    <input
                      type="text"
                      placeholder="Légende de la capture"
                      value={shot.caption}
                      onChange={(e) => {
                        const next = [...editing.screenshots];
                        next[idx] = { ...next[idx], caption: e.target.value };
                        setEditing({ ...editing, screenshots: next });
                      }}
                      className="flex-1 bg-transparent text-xs text-[var(--fg)] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setEditing({
                          ...editing,
                          screenshots: editing.screenshots.filter(
                            (_, i) => i !== idx
                          ),
                        })
                      }
                      className="text-red-500 p-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Toggles */}
          <div className="flex flex-wrap items-center gap-6 pt-2">
            <label className="inline-flex items-center gap-2 text-xs text-[var(--fg)] cursor-pointer">
              <input
                type="checkbox"
                checked={editing.published}
                onChange={(e) =>
                  setEditing({ ...editing, published: e.target.checked })
                }
                className="accent-[var(--accent)]"
              />
              <span>Publié (visible sur le portfolio)</span>
            </label>
            <label className="inline-flex items-center gap-2 text-xs text-[var(--fg)] cursor-pointer">
              <input
                type="checkbox"
                checked={editing.featured}
                onChange={(e) =>
                  setEditing({ ...editing, featured: e.target.checked })
                }
                className="accent-[var(--accent)]"
              />
              <span>Mis en avant sur l&apos;accueil</span>
            </label>
            <div className="inline-flex items-center gap-2 text-xs text-[var(--muted)]">
              <span>Ordre :</span>
              <input
                type="number"
                value={editing.sortOrder}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    sortOrder: Number(e.target.value) || 0,
                  })
                }
                className="w-16 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2 py-1 text-xs text-[var(--fg)]"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-4 py-2 rounded-full text-xs border border-[var(--border)] text-[var(--muted)] cursor-pointer"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-medium bg-[var(--fg)] text-[var(--bg)] cursor-pointer"
            >
              {saving ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Save className="w-3.5 h-3.5" />
              )}
              <span>Enregistrer</span>
            </button>
          </div>
        </form>
      )}

      {/* Projects List */}
      <div className="grid grid-cols-1 gap-3">
        {list.map((project) => {
          const status = getProjectStatusMeta(project.status);
          return (
            <div
              key={project.id}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: project.accentColor }}
                  />
                  <span className="font-semibold text-sm text-[var(--fg)]">
                    {project.title}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-mono border ${status.badgeClass}`}
                  >
                    {status.label}
                  </span>
                  {project.featured && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[var(--accent)]">
                      <Star className="w-3 h-3 fill-current" />
                      Phare
                    </span>
                  )}
                  {!project.published && (
                    <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-500/15 text-[var(--muted)]">
                      Brouillon
                    </span>
                  )}
                </div>
                <p className="text-xs text-[var(--muted)]">{project.subtitle}</p>
                <div className="text-[11px] font-mono text-[var(--muted)]">
                  {project.demoUrl ? `Démo : ${project.demoUrl}` : "Lien démo non renseigné"}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => togglePublished(project)}
                  title={project.published ? "Masquer" : "Publier"}
                  className="p-2 rounded-lg border border-[var(--border)] hover:border-[var(--border-strong)] text-[var(--muted)] hover:text-[var(--fg)] cursor-pointer"
                >
                  {project.published ? (
                    <Eye className="w-4 h-4" />
                  ) : (
                    <EyeOff className="w-4 h-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(toDraft(project))}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs border border-[var(--border)] hover:border-[var(--border-strong)] text-[var(--fg)] cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Modifier</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(project.id)}
                  className="p-2 rounded-lg border border-[var(--border)] text-red-500 hover:bg-red-500/10 cursor-pointer"
                  aria-label="Supprimer le projet"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Input({
  label,
  value,
  required,
  onChange,
}: {
  label: string;
  value: string;
  required?: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-1">
      <label className="text-xs font-mono uppercase text-[var(--muted)]">
        {label}
      </label>
      <input
        type="text"
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none"
      />
    </div>
  );
}

function TextArea({
  label,
  value,
  rows,
  required,
  onChange,
}: {
  label: string;
  value: string;
  rows: number;
  required?: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-1">
      <label className="text-xs font-mono uppercase text-[var(--muted)]">
        {label}
      </label>
      <textarea
        rows={rows}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none"
      />
    </div>
  );
}
