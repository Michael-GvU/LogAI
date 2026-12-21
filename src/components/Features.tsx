import { Reveal } from "@/components/Reveal";

function ReportMeta({
  number,
  tag,
  annotation,
}: {
  number: string;
  tag: string;
  annotation: string;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2.5">
      <span className="label text-fg/90">
        {number} <span className="text-muted/50">/</span> {tag}
      </span>
      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
        {annotation}
      </span>
    </div>
  );
}

export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="scroll-mt-20 border-t border-line py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        {/* Section header */}
        <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="label text-signal">02 / CAPABILITIES</p>
            <h2
              id="features-title"
              className="mt-4 font-display text-[clamp(2.1rem,4.6vw,3.4rem)] font-bold leading-[0.98] tracking-[-0.04em] text-fg"
            >
              Five instruments.
              <span className="mt-1 block font-normal text-muted">
                Built for incident clarity.
              </span>
            </h2>
          </div>
          <div className="max-w-[42ch] border-l border-line pl-4">
            <p className="text-[14.5px] leading-relaxed text-muted">
              From live telemetry ingestion to plain-English queries, each capability isolates what changed and why it matters.
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted/80">
              Fig. 02 · Illustrative data only
            </p>
          </div>
        </Reveal>

        {/* Asymmetric 12-column editorial grid */}
        <div className="mt-10 grid gap-4 lg:grid-cols-12">
          {/* Dominant Panel (~58% / 7 cols): 01 Real-time log monitoring + 02 Anomaly detection */}
          <article className="panel brackets min-w-0 p-5 sm:p-6 lg:col-span-7">
            <ReportMeta
              number="01–02"
              tag="Telemetry & Anomaly Report"
              annotation="Stream · Baseline · Deviation"
            />

            <div className="mt-5 grid gap-6 md:grid-cols-2">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-cyan-400">01</span>
                  <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg">
                    Real-time log monitoring
                  </h3>
                </div>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                  Streams structured and unstructured log lines as services emit them, keeping live telemetry and recent events in one readable feed.
                </p>
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-warn">02</span>
                  <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg">
                    Anomaly detection
                  </h3>
                </div>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                  Compares incoming log patterns against recent baseline behaviour, flagging unexpected error spikes in amber and red without manual thresholds.
                </p>
              </div>
            </div>

            {/* Inline SVG Telemetry + Anomaly Waveform */}
            <div className="mt-6 border border-line bg-ink/70 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-cyan-400">
                  Telemetry stream · api-gateway
                </span>
                <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.12em]">
                  <span className="inline-flex items-center gap-1.5 text-signal">
                    <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                    Healthy
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-warn">
                    <span className="h-1.5 w-1.5 rounded-full bg-warn" aria-hidden="true" />
                    Warn
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-danger">
                    <span className="h-1.5 w-1.5 rounded-full bg-danger" aria-hidden="true" />
                    Anomaly
                  </span>
                </div>
              </div>

              <div className="mt-3 h-[84px] w-full" aria-hidden="true">
                <svg
                  viewBox="0 0 520 84"
                  className="h-full w-full"
                  preserveAspectRatio="none"
                >
                  {/* Baseline grid */}
                  {[20, 44, 68].map((y) => (
                    <line
                      key={y}
                      x1="0"
                      x2="520"
                      y1={y}
                      y2={y}
                      stroke="rgba(255,255,255,0.06)"
                      strokeWidth="1"
                    />
                  ))}

                  {/* Healthy baseline band */}
                  <rect
                    x="0"
                    y="46"
                    width="340"
                    height="24"
                    fill="rgba(61, 220, 151, 0.07)"
                  />

                  {/* Cyan telemetry line */}
                  <path
                    d="M4 58 L52 54 L104 60 L156 52 L208 56 L260 50 L312 55 L356 44 L404 28 L452 14 L516 20"
                    fill="none"
                    stroke="#22d3ee"
                    strokeWidth="1.5"
                    strokeLinecap="square"
                  />

                  {/* Healthy segment indicator */}
                  <line
                    x1="4"
                    y1="76"
                    x2="338"
                    y2="76"
                    stroke="#3DDC97"
                    strokeWidth="2"
                  />

                  {/* Amber warning transition */}
                  <line
                    x1="340"
                    y1="76"
                    x2="412"
                    y2="76"
                    stroke="#F5B942"
                    strokeWidth="2"
                  />
                  <circle cx="356" cy="44" r="3" fill="#F5B942" />

                  {/* Red anomaly spike */}
                  <line
                    x1="414"
                    y1="76"
                    x2="516"
                    y2="76"
                    stroke="#FF5C5C"
                    strokeWidth="2"
                  />
                  <circle cx="452" cy="14" r="3.5" fill="#FF5C5C" />
                </svg>
              </div>

              {/* Timeline markers */}
              <div className="mt-1.5 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                <span>T-12m · Baseline</span>
                <span>T-04m · Drift</span>
                <span className="text-danger">T-00s · Spike</span>
              </div>

              {/* Sample log lines */}
              <div className="mt-4 space-y-1 border-t border-line pt-3 font-mono text-[10.5px]">
                <div className="flex min-w-0 items-baseline gap-2.5">
                  <span className="shrink-0 text-cyan-400/80">12:04:18</span>
                  <span className="w-11 shrink-0 text-signal">INFO</span>
                  <span className="min-w-0 truncate text-fg/80">
                    GET /v1/orders 200 · baseline latency
                  </span>
                </div>
                <div className="flex min-w-0 items-baseline gap-2.5 border-l-2 border-warn bg-warn/[0.06] pl-2">
                  <span className="shrink-0 text-cyan-400/80">12:04:26</span>
                  <span className="w-11 shrink-0 text-warn">WARN</span>
                  <span className="min-w-0 truncate text-warn">
                    POST /v1/checkout 504 · upstream timeout
                  </span>
                </div>
                <div className="flex min-w-0 items-baseline gap-2.5 border-l-2 border-danger bg-danger/[0.08] pl-2">
                  <span className="shrink-0 text-cyan-400/80">12:04:29</span>
                  <span className="w-11 shrink-0 text-danger">ERROR</span>
                  <span className="min-w-0 truncate text-danger">
                    certificate expired · billing-api:443
                  </span>
                </div>
              </div>
            </div>
          </article>

          {/* Supporting Panel 1 (~42% / 5 cols): 03 Root-cause investigation */}
          <article className="panel min-w-0 p-5 sm:p-6 lg:col-span-5">
            <ReportMeta
              number="03"
              tag="Fault Isolation"
              annotation="Correlated Trace"
            />

            <div className="mt-5">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] text-danger">03</span>
                <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg">
                  Root-cause investigation
                </h3>
              </div>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                Groups related warnings and errors around an incident window and traces the failing call path to the component where the fault began.
              </p>
            </div>

            {/* Inline SVG Call-Path Trace */}
            <div className="mt-6 border border-line bg-ink/70 p-4">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em]">
                <span className="text-cyan-400">Trace · req_8f2a</span>
                <span className="text-danger">Origin isolated</span>
              </div>

              <div className="mt-4 w-full" aria-hidden="true">
                <svg viewBox="0 0 340 100" className="h-[100px] w-full">
                  {/* Connector lines */}
                  <line
                    x1="44"
                    y1="30"
                    x2="162"
                    y2="30"
                    stroke="#3DDC97"
                    strokeWidth="1.25"
                  />
                  <line
                    x1="178"
                    y1="30"
                    x2="288"
                    y2="30"
                    stroke="#F5B942"
                    strokeWidth="1.25"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1="296"
                    y1="38"
                    x2="296"
                    y2="70"
                    stroke="#FF5C5C"
                    strokeWidth="1.5"
                  />

                  {/* Nodes */}
                  <circle cx="36" cy="30" r="6" fill="#0B0F14" stroke="#3DDC97" strokeWidth="1.5" />
                  <circle cx="170" cy="30" r="6" fill="#0B0F14" stroke="#F5B942" strokeWidth="1.5" />
                  <circle cx="296" cy="30" r="6" fill="#0B0F14" stroke="#FF5C5C" strokeWidth="1.5" />
                  <rect x="256" y="70" width="80" height="22" rx="3" fill="rgba(255,92,92,0.12)" stroke="#FF5C5C" strokeWidth="1" />

                  {/* Node labels */}
                  <text x="36" y="52" textAnchor="middle" fill="#8A96A1" fontSize="9" fontFamily="monospace">
                    gateway
                  </text>
                  <text x="170" y="52" textAnchor="middle" fill="#F5B942" fontSize="9" fontFamily="monospace">
                    checkout
                  </text>
                  <text x="296" y="14" textAnchor="middle" fill="#FF5C5C" fontSize="9" fontFamily="monospace">
                    billing-api
                  </text>
                  <text x="296" y="84" textAnchor="middle" fill="#FF5C5C" fontSize="9" fontFamily="monospace">
                    TLS EXPIRED
                  </text>
                </svg>
              </div>

              <div className="mt-3 border-t border-line pt-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-signal">
                  Likely cause
                </p>
                <p className="mt-1 text-[12.5px] leading-snug text-fg/90">
                  Upstream TLS handshake failed on billing-api:443; downstream checkout timeouts are secondary effects.
                </p>
              </div>
            </div>
          </article>

          {/* Supporting Panel 2 (Full-width asymmetric 5/7 split): 04 Smart alerts + 05 Natural-language log search */}
          <article className="panel min-w-0 p-5 sm:p-6 lg:col-span-12">
            <ReportMeta
              number="04–05"
              tag="Response & Query"
              annotation="Signal Routing · Plain English"
            />

            <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:gap-8">
              {/* 04 Smart alerts (5 cols) */}
              <div className="min-w-0 lg:col-span-5">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-signal">04</span>
                  <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg">
                    Smart alerts
                  </h3>
                </div>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">
                  Sends notifications when a genuine pattern break occurs, bundling the affected stream and likely cause so teams avoid noisy, repetitive pages.
                </p>

                <div className="mt-4 space-y-2 border border-line bg-ink/70 p-3.5 font-mono text-[10.5px]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-signal">
                      <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                      BASELINE WATCHING
                    </span>
                    <span className="text-muted">noise suppressed</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 border-t border-line pt-2">
                    <span className="inline-flex items-center gap-1.5 text-warn">
                      <span className="h-1.5 w-1.5 rounded-full bg-warn" aria-hidden="true" />
                      INCIDENT BUNDLE
                    </span>
                    <span className="truncate text-fg/80">
                      billing-api · 1 summary alert
                    </span>
                  </div>
                </div>
              </div>

              {/* 05 Natural-language log search (7 cols) */}
              <div className="min-w-0 border-t border-line pt-6 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-cyan-400">05</span>
                  <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-fg">
                    Natural-language log search
                  </h3>
                </div>
                <p className="mt-2 max-w-[54ch] text-[13.5px] leading-relaxed text-muted">
                  Ask for logs in plain English. LogAI translates your question into structured filters and returns the matching lines without query syntax.
                </p>

                <div className="mt-4 border border-line bg-ink/70 p-3.5 font-mono text-[10.5px]">
                  <div className="flex flex-wrap items-center gap-2 border-b border-line pb-2.5">
                    <span className="text-cyan-400">query &gt;</span>
                    <span className="text-fg">
                      failed logins from Berlin in the last hour
                    </span>
                  </div>
                  <div className="mt-2.5 space-y-1">
                    <div className="flex min-w-0 items-baseline gap-2.5">
                      <span className="shrink-0 text-cyan-400/80">11:48:02</span>
                      <span className="w-11 shrink-0 text-warn">WARN</span>
                      <span className="min-w-0 truncate text-fg/80">
                        auth-service · failed login · Berlin · invalid token
                      </span>
                    </div>
                    <div className="flex min-w-0 items-baseline gap-2.5">
                      <span className="shrink-0 text-cyan-400/80">11:51:19</span>
                      <span className="w-11 shrink-0 text-warn">WARN</span>
                      <span className="min-w-0 truncate text-fg/80">
                        auth-service · failed login · Berlin · rate limit hit
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
