import { concept } from "@/lib/content";

export function ChartMock() {
  return (
    <div className="w-full">
      <svg
        viewBox="0 0 320 116"
        className="h-auto w-full"
        role="img"
        aria-label="Illustrative line chart with a spike marked as predicted"
      >
        {[22, 50, 78, 106].map((y) => (
          <line
            key={y}
            x1="6"
            x2="314"
            y1={y}
            y2={y}
            stroke="rgba(255,255,255,0.055)"
            strokeWidth="1"
          />
        ))}
        <path
          d="M8 88 L44 80 L80 84 L116 66 L152 70 L188 54 L224 60"
          fill="none"
          stroke="#3DDC97"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M224 60 L260 38 L294 26"
          fill="none"
          stroke="#F5B942"
          strokeWidth="1.75"
          strokeDasharray="4 4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="224"
          x2="224"
          y1="60"
          y2="26"
          stroke="rgba(245,185,66,0.35)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <circle cx="224" cy="60" r="3.5" fill="#07090B" stroke="#3DDC97" strokeWidth="2" />
        <text x="6" y="112" fill="#8B96A0" fontSize="7.5" fontFamily="monospace">
          now
        </text>
        <text
          x="262"
          y="112"
          fill="#F5B942"
          fontSize="7.5"
          fontFamily="monospace"
        >
          predicted
        </text>
      </svg>
      <p className="mt-1 text-right font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
        {concept.dataNote}
      </p>
    </div>
  );
}

export function TraceMock() {
  return (
    <div className="w-full min-w-0">
      <div className="min-w-0 rounded-lg border border-line bg-ink p-3 font-mono text-[10.5px] leading-[1.85]">
        <p className="truncate text-muted">
          TypeError: cannot read &apos;invoice&apos; of undefined
        </p>
        <p className="truncate pl-3 text-muted">
          at resolveInvoice (billing.ts:84:19)
        </p>
        <p className="-mx-2 truncate rounded border-l-2 border-signal bg-signal/10 px-2 pl-5 text-fg">
          at chargeCustomer (billing.ts:131:7)
        </p>
        <p className="truncate pl-3 text-muted">
          at async /workers/charge.ts:22
        </p>
      </div>
      <p className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-signal/25 bg-signal/10 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-signal">
        <span className="h-1 w-1 rounded-full bg-signal" aria-hidden="true" />
        root cause · billing.ts:131
      </p>
    </div>
  );
}

export function AlertMock() {
  return (
    <div className="w-full rounded-xl border border-line bg-ink p-3.5">
      <div className="flex items-start gap-2.5">
        <span
          className="mt-1 h-2 w-2 shrink-0 rounded-full bg-warn"
          aria-hidden="true"
        />
        <div className="min-w-0">
          <p className="text-[12.5px] leading-snug text-fg">
            Error rate above baseline
          </p>
          <p className="mt-1 font-mono text-[10px] text-muted">
            checkout-api · anomaly
          </p>
        </div>
      </div>
      <div className="mt-3.5 flex items-center justify-between gap-3 border-t border-line pt-3">
        <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
          baseline learned
        </span>
        <span className="flex items-center gap-1.5">
          <span className="font-mono text-[9.5px] text-muted">on</span>
          <span
            className="flex h-4 w-7 items-center rounded-full bg-signal/25 p-0.5"
            aria-hidden="true"
          >
            <span className="ml-auto h-3 w-3 rounded-full bg-signal" />
          </span>
        </span>
      </div>
    </div>
  );
}
