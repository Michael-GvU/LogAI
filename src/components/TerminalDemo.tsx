"use client";

import { useEffect, useRef, useState } from "react";
import { concept, hero } from "@/lib/content";

const LEVEL_STYLES: Record<string, string> = {
  INFO: "border-white/10 text-muted",
  SYNC: "border-signal/30 bg-signal/10 text-signal",
  WARN: "border-warn/30 bg-warn/10 text-warn",
};

export function TerminalDemo() {
  const { lines, title, insightLabel, cause, action } = hero.terminal;
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [visible, setVisible] = useState(0);
  const [insight, setInsight] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? false),
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !inView) return;

    const timers: number[] = [];
    const cycle = () => {
      setVisible(0);
      setInsight(false);
      lines.forEach((_, index) => {
        timers.push(
          window.setTimeout(() => setVisible(index + 1), index * 850),
        );
      });
      timers.push(
        window.setTimeout(() => setInsight(true), lines.length * 850 + 600),
      );
      timers.push(window.setTimeout(cycle, 12000));
    };
    cycle();

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [inView, reduced, lines]);

  const visibleCount = reduced ? lines.length : visible;
  const showInsight = reduced ? true : insight;

  return (
    <figure
      ref={ref}
      className="card w-full overflow-hidden"
      aria-label="Illustrative log stream with an AI insight"
    >
      <div className="flex items-center gap-3 border-b border-line bg-surface px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full border border-white/15" />
          <span className="h-2.5 w-2.5 rounded-full border border-white/15" />
          <span className="h-2.5 w-2.5 rounded-full border border-white/15" />
        </div>
        <span className="font-mono text-[11px] text-muted">{title}</span>
        <span className="ml-auto rounded-full border border-line px-2 py-0.5 font-mono text-[10px] text-muted">
          {concept.dataNote}
        </span>
      </div>

      <div className="bg-ink p-4 sm:p-5">
        <div className="flex h-[168px] flex-col gap-2 overflow-hidden sm:h-[176px]">
          {lines.map((line, index) => (
            <div
              key={`${line.time}-${line.text}`}
              className={`flex items-center gap-2 font-mono text-[11px] transition duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:text-xs ${
                index < visibleCount
                  ? "translate-y-0 opacity-100"
                  : "translate-y-1 opacity-0"
              }`}
            >
              <span className="hidden text-muted sm:inline">{line.time}</span>
              <span
                className={`shrink-0 rounded border px-1.5 py-0.5 text-[9px] font-medium tracking-wide ${
                  LEVEL_STYLES[line.level] ?? LEVEL_STYLES.INFO
                }`}
              >
                {line.level}
              </span>
              <span className="truncate text-fg/80">{line.text}</span>
            </div>
          ))}
        </div>

        <div className="relative mt-4 h-[124px] sm:h-[116px]">
          <div
            className={`absolute inset-0 rounded-xl border border-signal/25 bg-signal/[0.06] p-3.5 transition duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] sm:p-4 ${
              showInsight ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
            }`}
          >
            <div className="flex items-center gap-2">
              <span
                className="h-1.5 w-1.5 rounded-full bg-signal"
                aria-hidden="true"
              />
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-signal">
                {insightLabel}
              </span>
            </div>
            <p className="mt-2 text-[12.5px] leading-relaxed text-fg">{cause}</p>
            <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
              {action}
            </p>
          </div>
        </div>
      </div>
    </figure>
  );
}
