"use client";

import { useCallback, useEffect, useReducer } from "react";
import { hero } from "@/lib/content";
import { useReducedMotion } from "@/lib/useReducedMotion";

type TraceState = "healthy" | "detecting" | "incident";

type TraceAction =
  | { type: "SIMULATE"; immediate: boolean }
  | { type: "EXPLAIN" }
  | { type: "RESET" };

function traceReducer(state: TraceState, action: TraceAction): TraceState {
  switch (action.type) {
    case "SIMULATE":
      if (state !== "healthy") return state;
      return action.immediate ? "incident" : "detecting";
    case "EXPLAIN":
      return state === "detecting" ? "incident" : state;
    case "RESET":
      return "healthy";
  }
}

const HEALTHY_SERIES = [8, 6, 9, 7, 5, 8, 6, 7, 6, 5];
const INCIDENT_SERIES = [8, 6, 9, 7, 5, 8, 7, 28, 56, 78];

function buildWavePath(values: number[]) {
  return values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * 296 + 2;
      const y = 54 - (value / 80) * 44;
      return `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
}

const HEALTHY_PATH = buildWavePath(HEALTHY_SERIES);
const INCIDENT_PATH = buildWavePath(INCIDENT_SERIES);

const LEVEL_TONE: Record<string, string> = {
  INFO: "text-muted",
  WARN: "text-warn",
  ERROR: "text-danger",
};

export function IncidentTraceDemo() {
  const { demo } = hero;
  const reduced = useReducedMotion();
  const [state, dispatch] = useReducer(traceReducer, "healthy");

  const isActive = state !== "healthy";
  const isIncident = state === "incident";

  const simulate = useCallback(() => {
    dispatch({ type: "SIMULATE", immediate: reduced });
  }, [reduced]);

  const reset = useCallback(() => {
    dispatch({ type: "RESET" });
  }, []);

  useEffect(() => {
    if (state !== "detecting") return;
    const timer = window.setTimeout(() => {
      dispatch({ type: "EXPLAIN" });
    }, 650);
    return () => window.clearTimeout(timer);
  }, [state]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      const key = event.key.toLowerCase();
      if (key === "s") {
        event.preventDefault();
        if (isActive) reset();
        else simulate();
      } else if (key === "escape" && isActive) {
        event.preventDefault();
        reset();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isActive, reset, simulate]);

  const counters = isActive ? demo.broken : demo.healthy;
  const statusLabel =
    state === "healthy"
      ? "Healthy"
      : state === "detecting"
        ? "Anomaly"
        : "Incident";

  return (
    <figure
      className="panel brackets relative w-full min-w-0 overflow-hidden bg-surface"
      aria-label="Incident trace terminal demonstration with illustrative data"
    >
      {/* Terminal header */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-line px-4 py-2.5">
        <span className="flex items-center gap-2">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isActive ? "bg-danger" : "bg-signal"
            }`}
            aria-hidden="true"
          />
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg">
            {demo.streamLabel}
          </span>
        </span>
        <span
          className={`rounded-sm border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] ${
            isActive
              ? "border-danger/40 bg-danger/10 text-danger"
              : "border-signal/35 bg-signal/10 text-signal"
          }`}
        >
          {statusLabel}
        </span>
        <span className="ml-auto font-mono text-[10px] tabular-nums text-muted">
          {demo.clock}
        </span>
      </div>

      {/* SVG error-rate waveform */}
      <div className="px-4 pt-3.5">
        <div className="flex items-baseline justify-between gap-2">
          <span className="label">{demo.chartLabel}</span>
          <span
            className={`font-mono text-[10.5px] tabular-nums ${
              isActive ? "text-danger" : "text-signal"
            }`}
          >
            {isActive ? "78 / min" : "6 / min"}
          </span>
        </div>

        <div className="relative mt-2 h-[56px] w-full" aria-hidden="true">
          <svg
            viewBox="0 0 300 58"
            className="h-full w-full"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="trace-healthy-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#3DDC97" stopOpacity="0.24" />
                <stop offset="1" stopColor="#3DDC97" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="trace-incident-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#FF5C5C" stopOpacity="0.26" />
                <stop offset="1" stopColor="#FF5C5C" stopOpacity="0" />
              </linearGradient>
            </defs>

            {[14, 28, 42].map((y) => (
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

            {/* Baseline waveform */}
            <path
              d={`${HEALTHY_PATH} L298 56 L2 56 Z`}
              fill="url(#trace-healthy-fill)"
              className={`transition-opacity duration-300 ${
                isActive ? "opacity-0" : "opacity-100"
              }`}
            />
            <path
              d={HEALTHY_PATH}
              fill="none"
              stroke="#3DDC97"
              strokeWidth="1.25"
              strokeLinecap="square"
              className={`transition-opacity duration-300 ${
                isActive ? "opacity-0" : "opacity-100"
              }`}
            />

            {/* Incident spike waveform */}
            <path
              d={`${INCIDENT_PATH} L298 56 L2 56 Z`}
              fill="url(#trace-incident-fill)"
              className={`transition-opacity duration-300 ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            />
            <path
              d={INCIDENT_PATH}
              fill="none"
              stroke="#FF5C5C"
              strokeWidth="1.35"
              strokeLinecap="square"
              className={`transition-opacity duration-300 ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            />
            {isActive ? (
              <circle cx="298" cy="11.1" r="2.5" fill="#FF5C5C" />
            ) : null}
          </svg>
        </div>

        {/* INFO / WARN / ERROR counters */}
        <div className="mt-2.5 grid grid-cols-3 border-y border-line">
          {counters.map((counter) => {
            const isError = counter.level === "ERROR";
            const isWarn = counter.level === "WARN";
            return (
              <div
                key={counter.level}
                className="border-l border-line px-2.5 py-2 first:border-l-0 sm:px-3"
              >
                <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                  {counter.level}
                </span>
                <span
                  className={`block font-mono text-base leading-tight tabular-nums sm:text-lg ${
                    isActive && isError
                      ? "text-danger"
                      : isActive && isWarn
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

      {/* Incoming sample log lines */}
      <div className="px-4 pt-3">
        <div className="flex flex-col gap-1" aria-label="Sample log stream">
          {demo.lines.map((line) => (
            <div
              key={line.time}
              className={`flex min-w-0 items-baseline gap-2 px-1.5 py-0.5 font-mono text-[10px] leading-[18px] transition-opacity duration-300 ${
                isActive ? "opacity-45" : "opacity-100"
              }`}
            >
              <span className="hidden shrink-0 text-muted/70 sm:inline">
                {line.time}
              </span>
              <span
                className={`w-[36px] shrink-0 text-[9px] uppercase ${LEVEL_TONE[line.level]}`}
              >
                {line.level}
              </span>
              <span className="min-w-0 truncate text-fg/80">{line.text}</span>
            </div>
          ))}

          {isActive
            ? demo.incident.map((line) => {
                const isErr = line.level === "ERROR";
                return (
                  <div
                    key={line.time}
                    className={`flex min-w-0 items-baseline gap-2 border-l-2 px-1.5 py-0.5 font-mono text-[10px] leading-[18px] ${
                      isErr
                        ? "border-danger bg-danger/[0.08]"
                        : "border-warn bg-warn/[0.08]"
                    }`}
                  >
                    <span className="hidden shrink-0 text-muted/80 sm:inline">
                      {line.time}
                    </span>
                    <span
                      className={`w-[36px] shrink-0 text-[9px] font-medium uppercase ${LEVEL_TONE[line.level]}`}
                    >
                      {line.level}
                    </span>
                    <span
                      className={`min-w-0 truncate ${
                        isErr ? "text-danger" : "text-warn"
                      }`}
                    >
                      {line.text}
                    </span>
                  </div>
                );
              })
            : null}
        </div>
      </div>

      {/* Explanatory LogAI insight panel */}
      <div className="mx-4 mt-3">
        {isIncident ? (
          <div className="border border-signal/35 bg-signal/[0.06] p-3">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-signal">
                LogAI insight
              </span>
              <span className="ml-auto h-2.5 w-8 ticks ticks-signal" aria-hidden="true" />
            </div>
            <p className="mt-1.5 text-[12px] leading-snug text-fg">
              {demo.insight.cause}
            </p>
            <p className="mt-1 text-[11.5px] leading-snug text-muted">
              {demo.insight.action}
            </p>
            <p className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-signal/85">
              {demo.insight.meta}
            </p>
          </div>
        ) : state === "detecting" ? (
          <div className="border border-danger/35 bg-danger/[0.05] p-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-danger">
              Anomaly detected
            </p>
            <p className="mt-1.5 text-[12px] leading-snug text-muted">
              Correlating 63 errors in api-gateway to isolate root cause...
            </p>
          </div>
        ) : (
          <div className="border border-dashed border-line/80 p-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              LogAI insight · standby
            </p>
            <p className="mt-1.5 text-[12px] leading-snug text-muted">
              Stream is healthy. Select &ldquo;Simulate incident&rdquo; to trigger an anomaly and inspect the root cause.
            </p>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line px-4 py-3">
        <button
          type="button"
          onClick={simulate}
          disabled={isActive}
          className={`btn px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] ${
            isActive
              ? "cursor-not-allowed border border-line text-muted/50"
              : "bg-danger text-[#1a0404] hover:bg-[#ff7a7a]"
          }`}
        >
          Simulate incident
        </button>
        <button
          type="button"
          onClick={reset}
          disabled={!isActive}
          className={`btn btn-secondary px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] ${
            isActive ? "" : "cursor-not-allowed text-muted/45"
          }`}
        >
          Reset
        </button>
        <span className="ml-auto hidden items-center gap-1.5 sm:flex">
          <span className="label">Key</span>
          <kbd className="rounded-sm border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted">
            S
          </kbd>
        </span>
      </div>

      {/* Illustrative data footer */}
      <div className="flex items-center justify-between border-t border-line px-4 py-1.5">
        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
          Illustrative data
        </span>
        <span className="h-2 w-10 ticks" aria-hidden="true" />
      </div>

      <p className="sr-only" aria-live="polite">
        {state === "detecting"
          ? "Anomaly detected in api-gateway stream. Correlating errors."
          : state === "incident"
            ? `${demo.insight.cause} ${demo.insight.action} ${demo.insight.meta}`
            : ""}
      </p>
    </figure>
  );
}
