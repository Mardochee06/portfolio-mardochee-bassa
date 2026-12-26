"use client";

import * as React from "react";
import { useInView, useReducedMotion } from "framer-motion";

function AnimatedNumber({
  target,
  suffix = "",
}: {
  target: number;
  suffix?: string;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();
  const [value, setValue] = React.useState(0);

  React.useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    const duration = 900;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target, prefersReduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

export function MetricsStrip({
  projectCount,
  prodCount,
  certCount,
  skillCount,
}: {
  projectCount: number;
  prodCount: number;
  certCount: number;
  skillCount: number;
}) {
  const items = [
    {
      value: projectCount,
      suffix: "",
      label: "Projets présentés",
      sub: "Applications Web & Mobile",
    },
    {
      value: prodCount,
      suffix: "",
      label: "En production",
      sub: "Plateformes actives en ligne",
    },
    {
      value: skillCount,
      suffix: "+",
      label: "Technologies & outils",
      sub: "Stack Full Stack & Cloud",
    },
    {
      value: certCount,
      suffix: "",
      label: "Certifications",
      sub: "Cisco & Agile / Scrum",
    },
  ];

  return (
    <section className="border-b border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[var(--border)]">
          {items.map((item) => (
            <div
              key={item.label}
              className="py-10 sm:py-12 px-2 sm:px-6 first:pl-0 last:pr-0 space-y-1.5"
            >
              <div className="text-4xl sm:text-5xl font-semibold tracking-[-0.04em] text-[var(--fg)]">
                <AnimatedNumber target={item.value} suffix={item.suffix} />
              </div>
              <div className="text-xs sm:text-sm font-medium text-[var(--fg)]">
                {item.label}
              </div>
              <div className="text-[11px] font-mono text-[var(--muted)]">
                {item.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
