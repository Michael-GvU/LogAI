import { hero, concept } from "@/lib/content";
import { Reveal } from "@/components/Reveal";
import { TerminalDemo } from "@/components/TerminalDemo";

export function Hero() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-title">
      <div
        className="pointer-events-none absolute left-1/2 top-[-260px] h-[620px] w-[860px] -translate-x-1/2 opacity-70"
        style={{
          background:
            "radial-gradient(closest-side, rgba(61,220,151,0.13), rgba(61,220,151,0.03) 55%, transparent 100%)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-[1120px] items-center gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-28">
        <Reveal immediate>
          <p className="font-mono text-[11px] tracking-[0.22em] text-signal">
            {hero.eyebrow}
          </p>
          <h1
            id="hero-title"
            className="mt-5 text-[clamp(2.5rem,7vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-fg"
          >
            {hero.title}
          </h1>
          <p className="mt-6 max-w-[34rem] text-base leading-relaxed text-muted sm:text-[17px]">
            {hero.description}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href={hero.primary.href} className="btn btn-primary">
              {hero.primary.label}
            </a>
            <a href={hero.secondary.href} className="btn btn-secondary">
              {hero.secondary.label}
            </a>
          </div>
          <p className="mt-6 font-mono text-[11px] text-muted">
            {concept.heroNote}
          </p>
        </Reveal>

        <Reveal immediate delay={120}>
          <TerminalDemo />
        </Reveal>
      </div>
    </section>
  );
}
