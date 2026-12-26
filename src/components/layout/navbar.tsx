"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Sun, Moon, Menu, X, Download, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Accueil", idx: "01" },
  { href: "/projets", label: "Projets", idx: "02" },
  { href: "/a-propos", label: "À propos", idx: "03" },
  { href: "/parcours", label: "Parcours", idx: "04" },
  { href: "/contact", label: "Contact", idx: "05" },
];

export function Navbar({
  displayName,
  cvUrl,
}: {
  displayName: string;
  cvUrl: string;
}) {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      if (y > 260 && y > lastY + 8) {
        setHidden(true);
      } else if (y < lastY - 6 || y < 120) {
        setHidden(false);
      }
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    setMenuOpen(false);
    setHidden(false);
  }, [pathname]);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <motion.header
      animate={
        prefersReduced
          ? undefined
          : { y: hidden && !menuOpen ? "-100%" : "0%" }
      }
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "sticky top-0 z-50 w-full transition-colors duration-300 border-b",
        scrolled
          ? "bg-[var(--bg)]/92 backdrop-blur-md border-[var(--border)]"
          : "bg-[var(--bg)]/80 backdrop-blur-sm border-[var(--border)]/60"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
        {/* Clean Architectural Wordmark — zero pulsing dot */}
        <Link
          href="/"
          className="group inline-flex items-baseline gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-sm"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] px-1.5 py-0.5 border border-[var(--border-strong)] text-[var(--fg)] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
            MB
          </span>
          <span className="text-sm font-semibold tracking-[-0.02em] text-[var(--fg)]">
            {displayName}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-1"
        >
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative px-3.5 py-2 text-xs font-medium tracking-wide transition-colors",
                  active
                    ? "text-[var(--fg)]"
                    : "text-[var(--muted)] hover:text-[var(--fg)]"
                )}
              >
                <span>{item.label}</span>
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute left-3.5 right-3.5 -bottom-[1px] h-[1.5px] bg-[var(--accent)]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {cvUrl && (
            <a
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>CV · PDF</span>
            </a>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Basculer entre le mode clair et le mode sombre"
            className="h-9 w-9 border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center text-[var(--fg)] hover:border-[var(--border-strong)] transition-all cursor-pointer"
          >
            {mounted ? (
              <motion.span
                key={resolvedTheme}
                initial={prefersReduced ? false : { rotate: -45, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.25 }}
              >
                {resolvedTheme === "dark" ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </motion.span>
            ) : (
              <span className="w-4 h-4" />
            )}
          </button>

          <Link
            href="/contact"
            className="hidden lg:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[var(--fg)] text-[var(--bg)] hover:opacity-90 transition-opacity"
          >
            <span>Démarrer un projet</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            className="md:hidden h-9 w-9 border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center text-[var(--fg)] cursor-pointer"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-t border-[var(--border)] bg-[var(--bg)]"
          >
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center justify-between px-3 py-3 text-sm font-medium border-b border-[var(--border)]/60 transition-colors",
                      active
                        ? "text-[var(--fg)]"
                        : "text-[var(--muted)] hover:text-[var(--fg)]"
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-[11px] text-[var(--accent)]">
                        {item.idx}
                      </span>
                      <span>{item.label}</span>
                    </span>
                    {active && (
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--accent)]">
                        Actif
                      </span>
                    )}
                  </Link>
                );
              })}

              <div className="pt-4 flex flex-col gap-2">
                {cvUrl && (
                  <a
                    href={cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-mono border border-[var(--border)] bg-[var(--surface)] text-[var(--fg)]"
                  >
                    <Download className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>Télécharger mon CV (PDF)</span>
                  </a>
                )}
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium bg-[var(--fg)] text-[var(--bg)]"
                >
                  <span>Démarrer un projet</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
