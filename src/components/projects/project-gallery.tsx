"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

export interface ScreenshotItem {
  url: string;
  caption: string;
}

export function ProjectGallery({
  title,
  screenshots,
}: {
  title: string;
  screenshots: ScreenshotItem[];
}) {
  const [activeIdx, setActiveIdx] = React.useState<number | null>(null);

  React.useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      if (e.key === "ArrowRight")
        setActiveIdx((i) => (i === null ? null : (i + 1) % screenshots.length));
      if (e.key === "ArrowLeft")
        setActiveIdx((i) =>
          i === null ? null : (i - 1 + screenshots.length) % screenshots.length
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIdx, screenshots.length]);

  if (!screenshots || screenshots.length === 0) return null;

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {screenshots.map((shot, idx) => (
          <button
            key={shot.url + idx}
            type="button"
            onClick={() => setActiveIdx(idx)}
            className="group text-left rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden transition-all duration-300 hover:border-[var(--border-strong)] hover:-translate-y-0.5 cursor-pointer"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--surface-muted)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={shot.url}
                alt={shot.caption || `${title} — capture ${idx + 1}`}
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                loading="lazy"
              />
              <span className="absolute bottom-2.5 right-2.5 h-8 w-8 rounded-full bg-black/65 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-3.5 h-3.5" />
              </span>
            </div>
            {shot.caption && (
              <div className="px-4 py-3 text-xs text-[var(--muted)] border-t border-[var(--border)] truncate">
                {shot.caption}
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Capture ${activeIdx + 1} sur ${screenshots.length}`}
          onClick={() => setActiveIdx(null)}
          className="fixed inset-0 z-[100] bg-black/88 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full flex flex-col items-center gap-4"
          >
            <div className="w-full flex items-center justify-between text-xs font-mono text-white/80">
              <span>
                {activeIdx + 1} / {screenshots.length} —{" "}
                {screenshots[activeIdx].caption || title}
              </span>
              <button
                type="button"
                onClick={() => setActiveIdx(null)}
                aria-label="Fermer l'aperçu"
                className="h-9 w-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative w-full flex items-center justify-center">
              {screenshots.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setActiveIdx(
                      (activeIdx - 1 + screenshots.length) % screenshots.length
                    )
                  }
                  aria-label="Capture précédente"
                  className="absolute left-2 sm:-left-12 z-10 h-10 w-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={screenshots[activeIdx].url}
                alt={screenshots[activeIdx].caption || title}
                className="max-h-[78vh] w-auto max-w-full rounded-xl object-contain shadow-2xl border border-white/15"
              />

              {screenshots.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setActiveIdx((activeIdx + 1) % screenshots.length)
                  }
                  aria-label="Capture suivante"
                  className="absolute right-2 sm:-right-12 z-10 h-10 w-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
