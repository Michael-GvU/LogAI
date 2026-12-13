import { concept, studio } from "@/lib/content";

export function ConceptBar() {
  return (
    <div id="top" className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-center gap-x-2 gap-y-1 px-5 py-2 text-center sm:px-8">
        <p className="font-mono text-[11px] leading-relaxed text-muted">
          {concept.bar}
        </p>
        <a
          href={studio.url}
          className="font-mono text-[11px] text-signal underline decoration-signal/40 underline-offset-2 transition-colors hover:decoration-signal"
        >
          {concept.barLink}
        </a>
      </div>
    </div>
  );
}
