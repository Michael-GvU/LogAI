"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { hero } from "@/lib/content";
import { useReducedMotion } from "@/lib/useReducedMotion";

type Status = "idle" | "broken" | "explained";

const HEALTHY = [8, 6, 9, 7, 5, 8, 6, 7, 6, 5];
const BROKEN = [8, 6, 9, 7, 5, 8, 7, 26, 54, 78];

function buildPath(values: number[]) {
  return values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * 296 + 2;
      const y = 58 - (value / 80) * 46;
      return `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
}

const HEALTHY_PATH = buildPath(HEALTHY);
const BROKEN_PATH = buildPath(BROKEN);

const LEVEL_TONE: Record<string, string> = {
  INFO: "text-muted",
  WARN: "text-warn",
  ERROR: "text-danger",
};

export function HeroDemo() {
  const { demo } = hero;
  const panelRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [autoRan, setAutoRan] = useState(false);
  const reduced = useReducedMotion();

  const mode: Status = reduced ? "explained" : status;
  const broken = mode !== "idle";

  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? false),
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const breakIt = useCallback(() => {
    setAutoRan(true);
    setStatus("broken");
  }, []);

  const reset = useCallback(() => {
    setAutoRan(true);
    setStatus("idle");
  }, []);

  useEffect(() => {
    if (!inView || autoRan || reduced) return;
    const timer = window.setTimeout(breakIt, 3000);
    return () => window.clearTimeout(timer);
  }, [inView, autoRan, reduced, breakIt]);

  useEffect(() => {
    if (status !== "broken") return;
    const timer = window.setTimeout(() => setStatus("explained"), 800);
    return () => window.clearTimeout(timer);
  }, [status]);

  useEffect(() => {
    if (!inView || reduced) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key.toLowerCase() !== "b") return;

      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      event.preventDefault();
      if (broken) reset();
      else breakIt();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [inView, reduced, broken, breakIt, reset]);

  const counters = broken ? demo.broken : demo.healthy;

  return (
    <figure
      ref={panelRef}
      className="panel brackets relative w-full overflow-hidden bg-surface"
      aria-label="Illustrative live log stream with an interactive failure demo"
    >
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <span className="flex items-center gap-1.5">
          <span
            className={`h-1.5 w-1.5 ${broken ? "bg-danger" : "bg-signal"}`}
            aria-hidden="true"
          />
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg">
            {demo.streamLabel}
          </span>
        </span>
        <span className="ml-auto font-mono text-[10px] tabular-nums text-muted">
          {demo.clock}
        </span>
      </div>

      <div className="px-4 pt-4">
        <div className="flex items-start justify-between gap-3">
          <span className="label">{demo.chartLabel}</span>
          <span className="font-mono text-[10px] tabular-nums text-muted">
            {broken ? "78 / min" : "6 / min"}
          </span>
        </div>

        <div className="relative mt-2 h-[62px] w-full" aria-hidden="true">
          <svg viewBox="0 0 300 64" className="h-full w-full" preserveAspectRatio="none">
            {[16, 32, 48].map((y) => (
              <line
                key={y}
                x1="0"
                x2="300"
                y1={y}
                y2={y}
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="1"
              />
            ))}
            <path
              d={`${HEALTHY_PATH} L298 62 L2 62 Z`}
              fill="url(#demo-fade)"
              className={`transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                broken ? "opacity-0" : "opacity-100"
              }`}
            />
            <path
              d={HEALTHY_PATH}
              fill="none"
              stroke="#3DDC97"
              strokeWidth="1.5"
              strokeLinecap="square"
              className={`transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                broken ? "opacity-0" : "opacity-100"
              }`}
            />
            <path
              d={BROKEN_PATH}
              fill="none"
              stroke="#FF5C5C"
              strokeWidth="1.5"
              strokeLinecap="square"
              className={`transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                broken ? "opacity-100" : "opacity-0"
              }`}
            />
            <defs>
              <linearGradient id="demo-fade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#3DDC97" stopOpacity="0.28" />
                <stop offset="1" stopColor="#3DDC97" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="mt-3 grid grid-cols-3 border-y border-line">
          {counters.map((counter) => {
            const isError = counter.level === "ERROR";
            const isWarn = counter.level === "WARN";
            return (
              <div key={counter.level} className="border-l border-line px-3 py-2 first:border-l-0">
                <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                  {counter.level}
                </span>
                <span
                  className={`block font-mono text-lg leading-tight tabular-nums ${
                    broken && isError
                      ? "text-danger"
                      : broken && isWarn
                        ? "text-warn"
                        : "text-fg"
                  }`}
                >
                  {counter.value}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="px-4">
        <div className="flex h-[148px] flex-col gap-px overflow-hidden pt-3" aria-hidden="true">
          {demo.lines.map((line) => (
            <div
              key={line.time}
              className="flex items-baseline gap-2 font-mono text-[10px] leading-[20px]"
            >
              <span className="hidden text-muted/70 sm:inline">{line.time}</span>
              <span className={`w-[34px] shrink-0 text-[9px] uppercase ${LEVEL_TONE[line.level]}`}>
                {line.level}
              </span>
              <span className="truncate text-fg/75">{line.text}</span>
            </div>
          ))}

          {demo.incident.map((line) => (
            <div
              key={line.time}
              className={`flex items-baseline gap-2 font-mono text-[10px] leading-[20px] transition duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                broken ? "translate-x-0 opacity-100" : "translate-x-1.5 opacity-0"
              }`}
            >
              <span className="hidden text-muted/70 sm:inline">{line.time}</span>
              <span className={`w-[34px] shrink-0 text-[9px] uppercase ${LEVEL_TONE[line.level]}`}>
                {line.level}
              </span>
              <span
                className={`truncate ${
                  line.level === "ERROR" ? "text-danger/90" : "text-warn/90"
                }`}
              >
                {line.text}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative mx-4 mt-3 h-[200px] sm:h-[178px]">
        {mode === "explained" ? (
          <div className="reveal-in absolute inset-0 border border-signal/30 bg-signal/[0.06] p-3.5">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-signal" aria-hidden="true" />
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-signal">
                {demo.insight.label}
              </span>
              <span className="ml-auto h-3 w-8 ticks ticks-signal" aria-hidden="true" />
            </div>
            <p className="mt-2 text-[12.5px] leading-snug text-fg">{demo.insight.cause}</p>
            <p className="mt-1.5 text-[12px] leading-snug text-muted">
              {demo.insight.action}
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-signal/80">
              {demo.insight.meta}
            </p>
          </div>
        ) : (
          <div className="absolute inset-0 border border-dashed border-line/70 p-3.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              awaiting signal
            </p>
            <p className="mt-2 max-w-[26ch] text-[12px] leading-snug text-muted">
              The analyser is watching this stream. Break it to see what LogAI says.
            </p>
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line px-4 py-3">
        <button
          type="button"
          onClick={breakIt}
          disabled={broken}
          className={`btn px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] ${
            broken
              ? "cursor-not-allowed border border-line text-muted/60"
              : "bg-danger text-[#1a0404] hover:bg-[#ff7a7a]"
          }`}
        >
          {demo.breakLabel}
        </button>
        <button
          type="button"
          onClick={reset}
          disabled={!broken}
          className={`btn btn-secondary px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] ${
            broken ? "" : "cursor-not-allowed text-muted/50"
          }`}
        >
          {demo.resetLabel}
        </button>
        <span className="ml-auto hidden items-center gap-1.5 sm:flex">
          <span className="label">Key</span>
          <kbd className="border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted">
            {demo.hint}
          </kbd>
        </span>
      </div>

      <div className="flex items-center justify-between border-t border-line px-4 py-1.5">
        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
          {demo.dataNote}
        </span>
        <span className="h-2 w-10 ticks" aria-hidden="true" />
      </div>

      <p className="sr-only" aria-live="polite">
        {mode === "explained"
          ? `${demo.insight.cause} ${demo.insight.action} ${demo.insight.meta}`
          : ""}
      </p>
    </figure>
  );
}
