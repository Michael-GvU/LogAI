import { concept, studio } from "@/lib/content";

export function ConceptBar() {
  return (
    <div id="top" className="relative z-20 border-b border-line bg-surface/95">
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-center gap-x-3 gap-y-1 px-5 py-2 text-center sm:px-8">
        <span className="inline-flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
          <span className="font-mono text-[11px] leading-relaxed text-muted">
            {concept.bar}
          </span>
        </span>
        <a
          href={studio.url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-signal underline decoration-signal/40 underline-offset-4 transition-colors hover:text-fg hover:decoration-signal"
        >
          {concept.barLink}
        </a>
      </div>
    </div>
  );
}
