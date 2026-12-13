"use client";

import { useEffect, useRef, useState } from "react";
import { features } from "@/lib/content";
import { useReducedMotion } from "@/lib/useReducedMotion";

const { query, results } = features.search;

export function SearchMock() {
  const ref = useRef<HTMLDivElement>(null);
  const [typed, setTyped] = useState("");
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;

    let interval: number | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();
        let index = 0;
        interval = window.setInterval(() => {
          index += 1;
          setTyped(query.slice(0, index));
          if (index >= query.length && interval) window.clearInterval(interval);
        }, 26);
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (interval) window.clearInterval(interval);
    };
  }, [reduced]);

  const text = reduced ? query : typed;

  return (
    <div className="flex h-full flex-col">
      <div
        ref={ref}
        role="img"
        aria-label={`Illustrative natural language search for "${query}" with three matching log lines.`}
      >
        <div aria-hidden="true">
          <div className="flex items-center gap-2 border border-line bg-ink px-2.5 py-2">
            <svg width="11" height="11" viewBox="0 0 14 14" fill="none" className="shrink-0 text-muted">
              <circle cx="6" cy="6" r="4.2" stroke="currentColor" strokeWidth="1.3" />
              <path
                d="M9.2 9.2L12.4 12.4"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </svg>
            <span className="min-w-0 flex-1 truncate font-mono text-[10.5px] text-fg">
              {text || "\u00a0"}
            </span>
            <span className="h-3 w-[1.5px] bg-signal" />
          </div>

          <div className="mt-2 flex flex-col gap-1">
            <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
              <span>3 matches</span>
              <span>12ms</span>
            </div>
            {results.map((result) => (
              <div
                key={result}
                className="flex items-center gap-2 truncate border border-line/60 bg-ink/50 px-2 py-1.5 font-mono text-[10px] text-muted"
              >
                <span className="h-1 w-1 shrink-0 bg-signal/70" />
                {result}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
