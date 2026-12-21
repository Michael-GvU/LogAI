import { hero, concept } from "@/lib/content";
import { Reveal } from "@/components/Reveal";
import { IncidentTraceDemo } from "@/components/IncidentTraceDemo";

export function Hero() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-title">
      <div
        className="pointer-events-none absolute -top-[340px] left-1/2 h-[760px] w-[1100px] -translate-x-1/2"
        style={{
          background:
            "radial-gradient(closest-side, rgba(61,220,151,0.16), rgba(61,220,151,0.04) 52%, transparent 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="grid items-center gap-10 pb-14 pt-10 md:gap-12 md:pb-20 md:pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-20">
          <div className="min-w-0 lg:col-span-7">
            <Reveal immediate>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="label text-signal">{hero.eyebrow}</span>
                <span className="hidden h-3 w-6 ticks ticks-signal sm:block" aria-hidden="true" />
                <span className="label hidden sm:block">{concept.dataNote}</span>
              </div>

              <h1
                id="hero-title"
                className="hero-headline mt-6 font-display font-bold leading-[0.94] tracking-[-0.045em] text-fg"
              >
                <span className="block">{hero.titleLead}</span>
                <span className="mt-1 block font-normal tracking-[-0.03em] text-muted">
                  {hero.titleTail}
                </span>
              </h1>
            </Reveal>

            <Reveal immediate delay={90}>
              <p className="mt-6 max-w-[36rem] text-[15.5px] leading-relaxed text-muted sm:mt-7 sm:text-base">
                {hero.description}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center">
                <a href={hero.primary.href} className="btn btn-primary">
                  {hero.primary.label}
                  <span className="arrow" aria-hidden="true">
                    →
                  </span>
                </a>
                <a href={hero.secondary.href} className="btn btn-secondary">
                  {hero.secondary.label}
                  <span className="arrow" aria-hidden="true">
                    ↘
                  </span>
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4">
                <span className="label">{concept.heroNote}</span>
                <span className="label text-muted">Illustrative data</span>
              </div>
            </Reveal>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <Reveal immediate delay={140}>
              <IncidentTraceDemo />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
