"use client";

import * as React from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { CheckCircle2, MapPin } from "lucide-react";
import type { Experience } from "@/db/schema";

export function ExperienceTimeline({
  experiences,
}: {
  experiences: Experience[];
}) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className="relative pl-6 sm:pl-10 space-y-8">
      {/* Static architectural rail */}
      <div className="absolute left-2 sm:left-3 top-2 bottom-2 w-px bg-[var(--border)]" />
      {/* Dynamic scroll-filling accent line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleY: prefersReduced ? 1 : lineScaleY }}
        className="absolute left-2 sm:left-3 top-2 bottom-2 w-[2px] -ml-[0.5px] bg-[var(--accent)] origin-top"
      />

      {experiences.map((exp, idx) => (
        <motion.div
          key={exp.id}
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          {/* Architectural horizontal tick node (no dot) */}
          <span className="absolute -left-[22px] sm:-left-[34px] top-8 h-[2px] w-4 bg-[var(--accent)]" />

          <div className="border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[var(--border)]">
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-[var(--fg)]">
                  {exp.role}
                </h3>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--accent)] font-medium mt-1">
                  <span>{exp.company}</span>
                  {exp.location && (
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-[var(--muted)]">
                      <MapPin className="w-3 h-3" />
                      {exp.location}
                    </span>
                  )}
                </div>
              </div>
              <span className="inline-flex self-start sm:self-center px-3 py-1 rounded-full text-xs font-mono border border-[var(--border)] bg-[var(--bg)] text-[var(--fg)]">
                {exp.period}
              </span>
            </div>

            <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
              {exp.description}
            </p>

            {exp.highlights.length > 0 && (
              <ul className="space-y-2.5">
                {exp.highlights.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-[var(--fg)]/90 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            {exp.technologies.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-2">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-xs font-mono border border-[var(--border)] bg-[var(--bg)] text-[var(--muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
