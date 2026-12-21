import { story } from "@/lib/content";
import { Reveal } from "@/components/Reveal";
import { CopySnippet } from "@/components/CopySnippet";
import { Lazy } from "@/components/Lazy";
import { LazyStoryScroll } from "@/components/LazyPanels";

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="scroll-mt-20 border-t border-line py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <Reveal className="max-w-3xl">
          <p className="label text-signal">{story.number}</p>
          <h2
            id="how-it-works-title"
            className="mt-5 font-display text-[clamp(2.1rem,4.6vw,3.4rem)] font-bold leading-[0.98] tracking-[-0.04em] text-fg"
          >
            {story.title}
          </h2>
          <p className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-muted">
            {story.description}
          </p>
        </Reveal>

        {/* Mobile & tablet: three stacked cards, no pinning */}
        <ol className="mt-10 grid gap-4 lg:hidden">
          {story.steps.map((step, index) => (
            <li key={step.number} className="panel brackets flex flex-col p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 border-b border-line pb-2.5">
                <span className="label text-signal">
                  {step.number} <span className="text-muted/50">/</span> {step.title}
                </span>
                <span className="h-2 w-10 ticks" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.02em] text-fg">
                {step.title}
              </h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted">
                {step.description}
              </p>
              <p className="mt-3 font-mono text-[10.5px] text-signal/85">{step.note}</p>

              {index === 0 ? <CopySnippet /> : null}

              {index === 1 ? (
                <div className="mt-4 border border-line bg-ink p-3 font-mono text-[10.5px]">
                  <div className="flex items-center justify-between text-muted">
                    <span>GET /v1/orders 200</span>
                    <span>38ms</span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between border-l-2 border-warn bg-warn/10 px-2 py-1 text-warn">
                    <span>checkout p95 above baseline</span>
                    <span className="text-[9px] uppercase">flagged</span>
                  </div>
                </div>
              ) : null}

              {index === 2 ? (
                <div className="mt-4 border border-signal/30 bg-signal/[0.06] p-3.5">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-signal">
                    {story.explain.label}
                  </p>
                  <p className="mt-1.5 text-[13px] leading-snug text-fg">
                    {story.explain.cause}
                  </p>
                  <p className="mt-2 font-mono text-[10px] text-signal/85">
                    {story.explain.meta}
                  </p>
                </div>
              ) : null}
            </li>
          ))}
        </ol>

        {/* Desktop (1024px+): pinned scroll story */}
        <div className="mt-12 hidden lg:block">
          <Lazy heightClass="h-[138vh] min-h-[1020px]">
            <LazyStoryScroll />
          </Lazy>
        </div>
      </div>
    </section>
  );
}
