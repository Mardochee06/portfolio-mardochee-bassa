import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center space-y-5">
        <div className="text-xs font-mono uppercase tracking-widest text-[var(--accent)]">
          Erreur 404
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--fg)]">
          Page introuvable
        </h1>
        <p className="text-sm text-[var(--muted)]">
          La page demandée n&apos;existe pas ou a été déplacée.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-medium bg-[var(--fg)] text-[var(--bg)]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Retour à l&apos;accueil</span>
        </Link>
      </div>
    </div>
  );
}
