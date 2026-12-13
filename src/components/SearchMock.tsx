"use client";

import { useEffect, useRef, useState } from "react";
import { concept } from "@/lib/content";

const QUERY = "failed logins from Germany last Tuesday";

const RESULTS = [
  "09:14 auth · failed login · Berlin",
  "09:12 auth · failed login · Hamburg",
  "09:09 auth · failed login · Munich",
];

export function SearchMock() {
  const ref = useRef<HTMLDivElement>(null);
  const [typed, setTyped] = useState("");
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;

    let timer: number | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();
        let index = 0;
        timer = window.setInterval(() => {
          index += 1;
          setTyped(QUERY.slice(0, index));
          if (index >= QUERY.length) window.clearInterval(timer);
        }, 28);
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timer) window.clearInterval(timer);
    };
  }, [reduced]);

  const text = reduced ? QUERY : typed;

  return (
    <div
      ref={ref}
      className="w-full"
      role="img"
      aria-label={`Illustrative search for "${QUERY}" with three matching results.`}
    >
      <div aria-hidden="true">
        <div className="flex items-center gap-2 rounded-lg border border-line bg-ink px-2.5 py-2">
          <svg
            width="12"
            height="12"
            viewBox="0 0 14 14"
            fill="none"
            className="shrink-0 text-muted"
          >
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

        <div className="mt-2 space-y-1.5">
          {RESULTS.map((result) => (
            <div
              key={result}
              className="flex items-center gap-2 truncate rounded-md border border-line/70 bg-ink/60 px-2 py-1.5 font-mono text-[10px] text-muted"
            >
              <span className="h-1 w-1 shrink-0 rounded-full bg-signal/70" />
              {result}
            </div>
          ))}
        </div>
        <p className="mt-2 text-right font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
          {concept.dataNote}
        </p>
      </div>
    </div>
  );
}
