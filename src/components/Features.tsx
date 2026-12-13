import { features } from "@/lib/content";
import { Reveal } from "@/components/Reveal";
import { AlertMock, ChartMock, TraceMock } from "@/components/FeatureVisuals";
import { SearchMock } from "@/components/SearchMock";

const VISUALS = {
  chart: ChartMock,
  trace: TraceMock,
  alert: AlertMock,
  search: SearchMock,
} as const;

export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="section-lazy scroll-mt-20 py-16 md:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-[11px] tracking-[0.22em] text-signal">
            {features.eyebrow}
          </p>
          <h2
            id="features-title"
            className="mt-4 text-[clamp(1.9rem,4.4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-fg"
          >
            {features.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {features.description}
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14">
          {features.items.map((item, index) => {
            const Visual = VISUALS[item.visual];
            return (
              <Reveal key={item.title} delay={index * 80} className="min-w-0">
                <article className="card card-hover h-full min-w-0 p-5 sm:p-6">
                  <div className="flex h-[160px] items-center justify-center overflow-hidden rounded-xl border border-line bg-ink/70 p-4">
                    <Visual />
                  </div>
                  <h3 className="mt-5 text-[17px] font-medium tracking-[-0.01em] text-fg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
