"use client";

import { useState } from "react";
import { features } from "@/lib/content";

export function AlertToggle() {
  const [on, setOn] = useState(true);
  const { alert } = features;

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="flex items-start gap-2.5 border border-line/80 bg-ink/50 p-3">
        <span
          className={`mt-1 h-1.5 w-1.5 shrink-0 ${on ? "bg-warn" : "bg-muted/50"}`}
          aria-hidden="true"
        />
        <div className="min-w-0">
          <p className={`text-[12.5px] leading-snug ${on ? "text-fg" : "text-muted"}`}>
            {alert.event}
          </p>
          <p className="mt-1 font-mono text-[10px] text-muted">{alert.source}</p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-line pt-3">
        <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
          {on ? alert.stateOn : alert.stateOff}
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label={alert.toggleLabel}
          onClick={() => setOn((value) => !value)}
          className="group flex items-center gap-2"
        >
          <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-fg/70">
            {on ? "on" : "off"}
          </span>
          <span
            className={`relative flex h-[18px] w-[34px] items-center border p-[2px] transition-colors duration-300 ${
              on ? "border-signal/50 bg-signal/20" : "border-line bg-ink"
            }`}
          >
            <span
              className={`h-[10px] w-[10px] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                on ? "translate-x-[14px] bg-signal" : "translate-x-0 bg-muted"
              }`}
            />
          </span>
        </button>
      </div>
    </div>
  );
}
