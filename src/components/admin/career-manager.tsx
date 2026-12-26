"use client";

import * as React from "react";
import { Loader2, Plus, Save, Trash2, Upload } from "lucide-react";
import type {
  EducationCertification,
  EducationType,
  Experience,
  Skill,
  SkillLevel,
} from "@/db/schema";

const SKILL_CATEGORIES = [
  "Backend",
  "Frontend",
  "Mobile",
  "Bases de données",
  "Déploiement & Cloud",
  "Outils & Support",
];

export function SkillsManager({
  initialSkills,
  onChange,
}: {
  initialSkills: Skill[];
  onChange: (skills: Skill[]) => void;
}) {
  const [list, setList] = React.useState(initialSkills);
  const [name, setName] = React.useState("");
  const [category, setCategory] = React.useState(SKILL_CATEGORIES[0]);
  const [level, setLevel] = React.useState<SkillLevel>("maitrise");
  const [adding, setAdding] = React.useState(false);

  const sync = (next: Skill[]) => {
    setList(next);
    onChange(next);
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setAdding(true);
    try {
      const res = await fetch("/api/admin/skills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          category,
          level,
          sortOrder: list.length + 1,
        }),
      });
      if (res.ok) {
        const created = await res.json();
        sync([...list, created]);
        setName("");
      }
    } finally {
      setAdding(false);
    }
  };

  const toggleLevel = async (skill: Skill) => {
    const nextLevel: SkillLevel =
      skill.level === "maitrise" ? "utilise" : "maitrise";
    const res = await fetch("/api/admin/skills", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...skill, level: nextLevel }),
    });
    if (res.ok) {
      const updated = await res.json();
      sync(list.map((s) => (s.id === skill.id ? updated : s)));
    }
  };

  const remove = async (id: number) => {
    const res = await fetch(`/api/admin/skills?id=${id}`, { method: "DELETE" });
    if (res.ok) sync(list.filter((s) => s.id !== id));
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleAdd}
        className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
      >
        <div className="sm:col-span-4 space-y-1">
          <label className="text-xs font-mono uppercase text-[var(--muted)]">
            Compétence
          </label>
          <input
            type="text"
            required
            placeholder="Ex. Docker, GraphQL..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)]"
          />
        </div>

        <div className="sm:col-span-3 space-y-1">
          <label className="text-xs font-mono uppercase text-[var(--muted)]">
            Catégorie
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm text-[var(--fg)]"
          >
            {SKILL_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-3 space-y-1">
          <label className="text-xs font-mono uppercase text-[var(--muted)]">
            Niveau
          </label>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value as SkillLevel)}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm text-[var(--fg)]"
          >
            <option value="maitrise">Maîtrisée</option>
            <option value="utilise">Utilisée / Découverte</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={adding}
          className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-medium bg-[var(--fg)] text-[var(--bg)] cursor-pointer"
        >
          {adding ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Plus className="w-3.5 h-3.5" />
          )}
          <span>Ajouter</span>
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SKILL_CATEGORIES.map((cat) => {
          const items = list.filter((s) => s.category === cat);
          if (items.length === 0) return null;
          return (
            <div
              key={cat}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3"
            >
              <div className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]">
                {cat}
              </div>
              <div className="divide-y divide-[var(--border)]">
                {items.map((skill) => (
                  <div
                    key={skill.id}
                    className="py-2.5 flex items-center justify-between gap-2 text-sm"
                  >
                    <span className="font-medium text-[var(--fg)]">
                      {skill.name}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleLevel(skill)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-mono border cursor-pointer ${
                          skill.level === "maitrise"
                            ? "border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent)]"
                            : "border-[var(--border)] text-[var(--muted)]"
                        }`}
                      >
                        {skill.level === "maitrise" ? "Maîtrisée" : "Utilisée"}
                      </button>
                      <button
                        type="button"
                        onClick={() => remove(skill.id)}
                        className="p-1 text-red-500 hover:bg-red-500/10 rounded cursor-pointer"
                        aria-label={`Supprimer ${skill.name}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ExperiencesManager({
  initialExperiences,
  onChange,
}: {
  initialExperiences: Experience[];
  onChange: (items: Experience[]) => void;
}) {
  const [list, setList] = React.useState(initialExperiences);
  const [role, setRole] = React.useState("");
  const [company, setCompany] = React.useState("");
  const [period, setPeriod] = React.useState("");
  const [location, setLocation] = React.useState("Brazzaville, Congo");
  const [description, setDescription] = React.useState("");
  const [highlightsText, setHighlightsText] = React.useState("");
  const [techText, setTechText] = React.useState("");
  const [saving, setSaving] = React.useState(false);

  const sync = (next: Experience[]) => {
    setList(next);
    onChange(next);
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/experiences", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          role,
          company,
          period,
          location,
          description,
          highlights: highlightsText
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean),
          technologies: techText
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
          sortOrder: list.length + 1,
        }),
      });
      if (res.ok) {
        const created = await res.json();
        sync([...list, created]);
        setRole("");
        setCompany("");
        setPeriod("");
        setDescription("");
        setHighlightsText("");
        setTechText("");
      }
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id: number) => {
    if (!confirm("Supprimer cette expérience ?")) return;
    const res = await fetch(`/api/admin/experiences?id=${id}`, {
      method: "DELETE",
    });
    if (res.ok) sync(list.filter((e) => e.id !== id));
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleAdd}
        className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4"
      >
        <h3 className="text-sm font-semibold text-[var(--fg)]">
          Ajouter une expérience
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            required
            placeholder="Poste (ex. Développeur Full Stack)"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)]"
          />
          <input
            required
            placeholder="Entreprise / Organisation"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)]"
          />
          <input
            required
            placeholder="Période (ex. 2025 – 2026)"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)]"
          />
          <input
            placeholder="Lieu"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)]"
          />
        </div>
        <textarea
          required
          rows={2}
          placeholder="Description synthétique du rôle"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)]"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <textarea
            rows={3}
            placeholder="Missions / réalisations (une par ligne)"
            value={highlightsText}
            onChange={(e) => setHighlightsText(e.target.value)}
            className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)]"
          />
          <textarea
            rows={3}
            placeholder="Technologies (séparées par des virgules)"
            value={techText}
            onChange={(e) => setTechText(e.target.value)}
            className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)]"
          />
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-medium bg-[var(--fg)] text-[var(--bg)] cursor-pointer"
        >
          {saving ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Save className="w-3.5 h-3.5" />
          )}
          <span>Ajouter l&apos;expérience</span>
        </button>
      </form>

      <div className="space-y-3">
        {list.map((exp) => (
          <div
            key={exp.id}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 flex items-start justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="font-semibold text-sm text-[var(--fg)]">
                {exp.role} —{" "}
                <span className="text-[var(--accent)]">{exp.company}</span>
              </div>
              <div className="text-xs font-mono text-[var(--muted)]">
                {exp.period} · {exp.location}
              </div>
              <p className="text-xs text-[var(--muted)] pt-1">
                {exp.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => remove(exp.id)}
              className="p-2 rounded-lg border border-[var(--border)] text-red-500 hover:bg-red-500/10 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function EducationManager({
  initialItems,
  onChange,
}: {
  initialItems: EducationCertification[];
  onChange: (items: EducationCertification[]) => void;
}) {
  const [list, setList] = React.useState(initialItems);
  const [type, setType] = React.useState<EducationType>("certification");
  const [title, setTitle] = React.useState("");
  const [organization, setOrganization] = React.useState("");
  const [dateLabel, setDateLabel] = React.useState("");
  const [details, setDetails] = React.useState("");
  const [credentialUrl, setCredentialUrl] = React.useState("");
  const [saving, setSaving] = React.useState(false);
  const [uploading, setUploading] = React.useState(false);

  const sync = (next: EducationCertification[]) => {
    setList(next);
    onChange(next);
  };

  const handleUploadDoc = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "documents");
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (res.ok) setCredentialUrl(data.url);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/education", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          title,
          organization,
          dateLabel,
          details,
          credentialUrl,
          sortOrder: list.length + 1,
        }),
      });
      if (res.ok) {
        const created = await res.json();
        sync([...list, created]);
        setTitle("");
        setOrganization("");
        setDateLabel("");
        setDetails("");
        setCredentialUrl("");
      }
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id: number) => {
    if (!confirm("Supprimer cet élément ?")) return;
    const res = await fetch(`/api/admin/education?id=${id}`, {
      method: "DELETE",
    });
    if (res.ok) sync(list.filter((i) => i.id !== id));
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleAdd}
        className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4"
      >
        <h3 className="text-sm font-semibold text-[var(--fg)]">
          Ajouter une formation ou certification
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <select
            value={type}
            onChange={(e) => setType(e.target.value as EducationType)}
            className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-sm text-[var(--fg)]"
          >
            <option value="certification">Certification / Attestation</option>
            <option value="formation">Formation / Diplôme</option>
          </select>
          <input
            required
            placeholder="Intitulé"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)]"
          />
          <input
            required
            placeholder="Organisme"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)]"
          />
          <input
            required
            placeholder="Date / Période"
            value={dateLabel}
            onChange={(e) => setDateLabel(e.target.value)}
            className="rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)]"
          />
        </div>
        <input
          placeholder="Détails (optionnel)"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)]"
        />
        <div className="flex flex-wrap gap-3 items-center">
          <input
            placeholder="Lien justificatif ou PDF (optionnel)"
            value={credentialUrl}
            onChange={(e) => setCredentialUrl(e.target.value)}
            className="flex-1 min-w-[220px] rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)]"
          />
          <label className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-mono border border-[var(--border)] bg-[var(--bg)] cursor-pointer">
            {uploading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Upload className="w-3.5 h-3.5 text-[var(--accent)]" />
            )}
            <span>Importer justificatif</span>
            <input
              type="file"
              accept="application/pdf,image/*"
              className="hidden"
              onChange={handleUploadDoc}
            />
          </label>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-medium bg-[var(--fg)] text-[var(--bg)] cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Ajouter</span>
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {list.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 flex items-start justify-between gap-3"
          >
            <div className="space-y-1">
              <div className="text-[11px] font-mono uppercase text-[var(--accent)]">
                {item.type} · {item.dateLabel}
              </div>
              <div className="font-semibold text-sm text-[var(--fg)]">
                {item.title}
              </div>
              <div className="text-xs text-[var(--muted)]">
                {item.organization}
              </div>
            </div>
            <button
              type="button"
              onClick={() => remove(item.id)}
              className="p-2 rounded-lg border border-[var(--border)] text-red-500 hover:bg-red-500/10 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
