"use client";

import * as React from "react";
import { Loader2, Plus, Save, Trash2, Upload } from "lucide-react";
import type { SiteProfile } from "@/db/schema";

export function ProfileManager({
  initialProfile,
  onSaved,
}: {
  initialProfile: SiteProfile;
  onSaved: (profile: SiteProfile) => void;
}) {
  const [form, setForm] = React.useState(initialProfile);
  const [saving, setSaving] = React.useState(false);
  const [uploadingField, setUploadingField] = React.useState<string | null>(
    null
  );
  const [feedback, setFeedback] = React.useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  const handleUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    field: "avatarUrl" | "cvUrl",
    folder: "images" | "cv"
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingField(field);
    setFeedback(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", folder);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erreur d'upload.");
      setForm((prev) => ({ ...prev, [field]: data.url }));
      setFeedback({
        type: "ok",
        text: "Fichier téléversé. Pensez à cliquer sur Enregistrer.",
      });
    } catch (err) {
      setFeedback({
        type: "err",
        text: err instanceof Error ? err.message : "Échec de l'upload.",
      });
    } finally {
      setUploadingField(null);
      e.target.value = "";
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName,
          displayName: form.displayName,
          roleTitle: form.roleTitle,
          tagline: form.tagline,
          shortBio: form.shortBio,
          longBio: form.longBio,
          vision: form.vision,
          location: form.location,
          availabilityText: form.availabilityText,
          availableForWork: form.availableForWork,
          avatarUrl: form.avatarUrl,
          cvUrl: form.cvUrl,
          email: form.email,
          phone: form.phone,
          whatsappNumber: form.whatsappNumber,
          githubUrl: form.githubUrl,
          linkedinUrl: form.linkedinUrl,
          externalLinks: form.externalLinks || [],
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erreur de sauvegarde.");
      onSaved(data);
      setFeedback({ type: "ok", text: "Profil mis à jour sur le site." });
    } catch (err) {
      setFeedback({
        type: "err",
        text: err instanceof Error ? err.message : "Erreur serveur.",
      });
    } finally {
      setSaving(false);
    }
  };

  const addExternalLink = () => {
    setForm((prev) => ({
      ...prev,
      externalLinks: [...(prev.externalLinks || []), { label: "", url: "" }],
    }));
  };

  const updateExternalLink = (
    idx: number,
    key: "label" | "url",
    value: string
  ) => {
    setForm((prev) => {
      const copy = [...(prev.externalLinks || [])];
      copy[idx] = { ...copy[idx], [key]: value };
      return { ...prev, externalLinks: copy };
    });
  };

  const removeExternalLink = (idx: number) => {
    setForm((prev) => ({
      ...prev,
      externalLinks: (prev.externalLinks || []).filter((_, i) => i !== idx),
    }));
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {feedback && (
        <div
          className={`rounded-xl border px-4 py-3 text-xs ${
            feedback.type === "ok"
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              : "border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-300"
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* Identité */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4">
        <h2 className="text-base font-semibold text-[var(--fg)]">
          Identité &amp; Présentation
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field
            label="Nom affiché"
            value={form.displayName}
            onChange={(v) => setForm({ ...form, displayName: v })}
          />
          <Field
            label="Nom complet"
            value={form.fullName}
            onChange={(v) => setForm({ ...form, fullName: v })}
          />
          <Field
            label="Titre professionnel"
            value={form.roleTitle}
            onChange={(v) => setForm({ ...form, roleTitle: v })}
          />
          <Field
            label="Localisation"
            value={form.location}
            onChange={(v) => setForm({ ...form, location: v })}
          />
        </div>

        <Field
          label="Accroche principale (Accueil)"
          value={form.tagline}
          onChange={(v) => setForm({ ...form, tagline: v })}
        />

        <TextArea
          label="Présentation courte (Accueil)"
          rows={3}
          value={form.shortBio}
          onChange={(v) => setForm({ ...form, shortBio: v })}
        />

        <TextArea
          label="Biographie détaillée (Page À propos)"
          rows={5}
          value={form.longBio}
          onChange={(v) => setForm({ ...form, longBio: v })}
        />

        <TextArea
          label="Vision du développement"
          rows={2}
          value={form.vision}
          onChange={(v) => setForm({ ...form, vision: v })}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center pt-2">
          <Field
            label="Texte de disponibilité"
            value={form.availabilityText}
            onChange={(v) => setForm({ ...form, availabilityText: v })}
          />
          <label className="inline-flex items-center gap-2.5 text-sm text-[var(--fg)] pt-5 cursor-pointer">
            <input
              type="checkbox"
              checked={form.availableForWork}
              onChange={(e) =>
                setForm({ ...form, availableForWork: e.target.checked })
              }
              className="h-4 w-4 accent-[var(--accent)]"
            />
            <span>Afficher le badge « Disponible »</span>
          </label>
        </div>
      </div>

      {/* Photo & CV PDF */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4">
        <h2 className="text-base font-semibold text-[var(--fg)]">
          Photo de profil &amp; CV PDF
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <Field
              label="URL de la photo"
              value={form.avatarUrl}
              onChange={(v) => setForm({ ...form, avatarUrl: v })}
            />
            <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--border-strong)] cursor-pointer">
              {uploadingField === "avatarUrl" ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Upload className="w-3.5 h-3.5 text-[var(--accent)]" />
              )}
              <span>Importer une nouvelle photo</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={(e) => handleUpload(e, "avatarUrl", "images")}
              />
            </label>
          </div>

          <div className="space-y-2">
            <Field
              label="URL du CV (PDF)"
              value={form.cvUrl}
              onChange={(v) => setForm({ ...form, cvUrl: v })}
            />
            <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--border-strong)] cursor-pointer">
              {uploadingField === "cvUrl" ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Upload className="w-3.5 h-3.5 text-[var(--accent)]" />
              )}
              <span>Importer un nouveau CV PDF</span>
              <input
                type="file"
                accept="application/pdf"
                className="hidden"
                onChange={(e) => handleUpload(e, "cvUrl", "cv")}
              />
            </label>
          </div>
        </div>
      </div>

      {/* Coordonnées & Liens externes */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4">
        <h2 className="text-base font-semibold text-[var(--fg)]">
          Coordonnées &amp; Liens externes
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field
            label="E-mail professionnel"
            value={form.email}
            onChange={(v) => setForm({ ...form, email: v })}
          />
          <Field
            label="Téléphone affiché"
            value={form.phone}
            onChange={(v) => setForm({ ...form, phone: v })}
          />
          <Field
            label="Numéro WhatsApp (sans +, ex: 242053968389)"
            value={form.whatsappNumber}
            onChange={(v) => setForm({ ...form, whatsappNumber: v })}
          />
          <Field
            label="Lien GitHub"
            value={form.githubUrl}
            onChange={(v) => setForm({ ...form, githubUrl: v })}
          />
          <Field
            label="Lien LinkedIn"
            value={form.linkedinUrl}
            onChange={(v) => setForm({ ...form, linkedinUrl: v })}
          />
        </div>

        <div className="pt-3 border-t border-[var(--border)] space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]">
              Autres liens externes
            </span>
            <button
              type="button"
              onClick={addExternalLink}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs border border-[var(--border)] hover:border-[var(--border-strong)] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Ajouter un lien</span>
            </button>
          </div>

          {(form.externalLinks || []).map((link, idx) => (
            <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2">
              <input
                type="text"
                placeholder="Libellé (ex. X / Dribbble)"
                value={link.label}
                onChange={(e) => updateExternalLink(idx, "label", e.target.value)}
                className="sm:col-span-4 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--fg)]"
              />
              <input
                type="url"
                placeholder="https://..."
                value={link.url}
                onChange={(e) => updateExternalLink(idx, "url", e.target.value)}
                className="sm:col-span-7 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs text-[var(--fg)]"
              />
              <button
                type="button"
                onClick={() => removeExternalLink(idx)}
                className="sm:col-span-1 flex items-center justify-center rounded-lg border border-[var(--border)] text-red-500 hover:bg-red-500/10 cursor-pointer"
                aria-label="Supprimer le lien"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium bg-[var(--fg)] text-[var(--bg)] hover:opacity-90 disabled:opacity-60 cursor-pointer"
        >
          {saving ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          <span>Enregistrer les modifications</span>
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]">
        {label}
      </label>
      <input
        type="text"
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
  onChange,
}: {
  label: string;
  value: string;
  rows: number;
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-mono uppercase tracking-wider text-[var(--muted)]">
        {label}
      </label>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none"
      />
    </div>
  );
}
