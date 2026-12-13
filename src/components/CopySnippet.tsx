"use client";

import { useEffect, useState } from "react";
import { howItWorks } from "@/lib/content";

type Status = "idle" | "copied" | "error";

export function CopySnippet() {
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = window.setTimeout(() => setStatus("idle"), 2000);
    return () => window.clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(howItWorks.snippet);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  };

  const label =
    status === "copied" ? "Copied" : status === "error" ? "Copy failed" : "Copy";

  return (
    <div className="mt-4">
      <div className="flex items-center justify-between gap-3 rounded-lg border border-line bg-ink px-3 py-2.5">
        <code className="min-w-0 truncate font-mono text-[11.5px] text-fg/85">
          <span className="text-muted">$ </span>
          {howItWorks.snippet}
        </code>
        <button
          type="button"
          onClick={copy}
          className="shrink-0 rounded-md border border-line px-2 py-1 font-mono text-[10px] text-muted transition-colors hover:border-white/20 hover:text-fg"
          aria-label="Copy install command"
        >
          {label}
        </button>
      </div>
      <p
        className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted"
        aria-live="polite"
      >
        {howItWorks.snippetNote}
      </p>
    </div>
  );
}
