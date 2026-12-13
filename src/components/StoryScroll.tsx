"use client";

import { useEffect, useRef, useState } from "react";
import { story } from "@/lib/content";
import { CopySnippet } from "@/components/CopySnippet";

const LEVEL_TONE: Record<string, string> = {
  INFO: "text-muted",
  WARN: "text-warn",
  ERROR: "text-danger",
};

export function StoryScroll() {
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const sentinels = Array.from(
      track.querySelectorAll<HTMLElement>("[data-stage]"),
    );
    if (sentinels.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const stage = Number(entry.target.getAttribute("data-stage"));
          if (!Number.isNaN(stage)) setActive(stage);
        }
      },
      { rootMargin: "-38% 0px -38% 0px", threshold: 0.01 },
    );

    sentinels.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const current = story.steps[active] ?? story.steps[0];
  const progress = (active + 1) / story.steps.length;

  return (
    <div ref={trackRef} className="relative">
      {/* Three tall scroll-trigger bands observed by one IntersectionObserver */}
      <div
        className="pointer-events-none relative z-0 flex flex-col"
        aria-hidden="true"
      >
        {story.steps.map((step, index) => (
          <div
            key={step.number}
            data-stage={index}
            className="h-[46vh] min-h-[340px]"
          />
        ))}
      </div>

      {/* Sticky 2-column viewport pinned over the scroll track */}
      <div className="pointer-events-none absolute inset-0 z-10">
        <div className="sticky top-24 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: sticky step HUD */}
          <div className="pointer-events-auto lg:col-span-5">
            <div className="panel brackets p-6">
              {/* Step indicator 01, 02, 03 + progress line */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2" role="tablist" aria-label="How it works stages">
                  {story.steps.map((step, index) => {
                    const isCurrent = index === active;
                    return (
                      <button
                        key={step.number}
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        onClick={() => setActive(index)}
                        className={`border px-2.5 py-1 font-mono text-[10.5px] tracking-[0.16em] transition-colors ${
                          isCurrent
                            ? "border-signal bg-signal/15 text-signal"
                            : "border-line text-muted hover:border-white/25 hover:text-fg"
                        }`}
                      >
                        {step.number}
                      </button>
                    );
                  })}
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  {story.stageLabels[active]}
                </span>
              </div>

              <div className="mt-4 h-[2px] w-full overflow-hidden bg-line" aria-hidden="true">
                <div
                  className="h-full w-full origin-left bg-signal transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ transform: `scaleX(${progress})` }}
                />
              </div>

              <div className="mt-6 min-h-[156px]" aria-live="polite">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-signal">
                  STEP {current.number} / {current.title}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.03em] text-fg">
                  {current.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">
                  {current.description}
                </p>
                <p className="mt-3 font-mono text-[10.5px] text-signal/85">
                  {current.note}
                </p>
              </div>

              <div className="mt-4 border-t border-line pt-2">
                <CopySnippet />
              </div>
            </div>
          </div>

          {/* Right column: single visual cross-fading between the 3 stages */}
          <div className="pointer-events-auto lg:col-span-7">
            <div className="panel brackets relative h-[360px] overflow-hidden bg-surface">
              <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
                <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-fg">
                  <span
                    className={`h-1.5 w-1.5 ${
                      active === 1 ? "bg-warn" : "bg-signal"
                    }`}
                    aria-hidden="true"
                  />
                  STAGE {current.number} · {story.stageLabels[active]}
                </span>
                <span className="h-2 w-10 ticks" aria-hidden="true" />
              </div>

              <div className="relative h-[calc(100%-41px)] p-5">
                {/* Stage 0 & 1: Log stream (Stage 1 highlights the anomaly) */}
                <div
                  className={`absolute inset-5 flex flex-col justify-between transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    active === 2 ? "pointer-events-none opacity-0" : "opacity-100"
                  }`}
                  aria-hidden={active === 2}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    <span>
                      {active === 0 ? "raw stream · api-gateway" : "anomaly scan · baseline active"}
                    </span>
                    <span className={active === 1 ? "text-warn" : "text-signal"}>
                      {active === 0 ? "ingesting" : "1 anomaly flagged"}
                    </span>
                  </div>

                  <div className="my-auto flex flex-col gap-1.5 border border-line bg-ink p-3.5 font-mono text-[11px]">
                    {story.streamLines.map((line, index) => {
                      const isAnomaly = active === 1 && line.level === "WARN";
                      return (
                        <div
                          key={`${line.text}-${index}`}
                          className={`flex items-center gap-3 px-2.5 py-1.5 transition-colors duration-300 ${
                            isAnomaly
                              ? "border-l-2 border-warn bg-warn/10 text-fg"
                              : "border-l-2 border-transparent text-muted"
                          }`}
                        >
                          <span className="text-[10px] text-muted/60">
                            0{index + 1}
                          </span>
                          <span
                            className={`w-[38px] shrink-0 text-[9.5px] uppercase ${
                              isAnomaly ? "text-warn" : LEVEL_TONE[line.level]
                            }`}
                          >
                            {line.level}
                          </span>
                          <span className="min-w-0 flex-1 truncate">{line.text}</span>
                          {isAnomaly ? (
                            <span className="shrink-0 border border-warn/40 bg-warn/15 px-1.5 py-0.5 text-[9px] uppercase tracking-[0.12em] text-warn">
                              pattern break
                            </span>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                    <span>Illustrative stream</span>
                    <span>{active === 0 ? "no schema required" : "baseline: 6 days"}</span>
                  </div>
                </div>

                {/* Stage 2: Root-cause explanation card */}
                <div
                  className={`absolute inset-5 flex flex-col justify-between transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    active === 2 ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                  aria-hidden={active !== 2}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-signal">
                    <span className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 bg-signal" aria-hidden="true" />
                      {story.explain.label}
                    </span>
                    <span className="h-2.5 w-10 ticks ticks-signal" aria-hidden="true" />
                  </div>

                  <div className="my-auto border border-signal/35 bg-signal/[0.06] p-5">
                    <p className="text-[15px] leading-relaxed text-fg">
                      {story.explain.cause}
                    </p>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-signal">
                        Next:{" "}
                      </span>
                      {story.explain.action}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-signal/20 pt-3 font-mono text-[10px] uppercase tracking-[0.12em]">
                      <span className="text-fg/80">{story.explain.evidence}</span>
                      <span className="text-signal">{story.explain.meta}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                    <span>Illustrative diagnosis</span>
                    <span>confidence: likely</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
