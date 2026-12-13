import { features } from "@/lib/content";

export function TraceStrip() {
  const { trace } = features;

  return (
    <div className="w-full min-w-0">
      <div className="min-w-0 border border-line bg-ink p-3 font-mono text-[10.5px] leading-[1.9]">
        {trace.code.map((line, index) => {
          const highlighted = index === trace.highlight;
          return (
            <p
              key={line}
              className={
                highlighted
                  ? "-mx-1 border-l-2 border-signal bg-signal/10 px-2 text-fg"
                  : "truncate pl-3 text-muted"
              }
            >
              <span className="mr-2 hidden text-[9px] text-muted/50 sm:inline">
                {String(index + 1).padStart(2, "0")}
              </span>
              {line}
            </p>
          );
        })}
      </div>
      <div className="mt-2.5 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 border border-signal/30 bg-signal/10 px-2 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-signal">
          <span className="h-1 w-1 bg-signal" aria-hidden="true" />
          {trace.note}
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
          illustrative trace
        </span>
      </div>
    </div>
  );
}
