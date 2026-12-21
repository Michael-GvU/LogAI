import { finalCta, studio } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

export function FinalCta() {
  return (
    <section
      id="get-started"
      aria-labelledby="get-started-title"
      className="section-lazy scroll-mt-20 border-t border-line py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <Reveal>
          <div className="panel brackets p-6 sm:p-10 md:p-12">
            <div className="flex items-center justify-between gap-4 border-b border-line pb-3">
              <span className="label text-signal">{finalCta.number}</span>
              <span className="h-2 w-12 ticks ticks-signal" aria-hidden="true" />
            </div>

            <div className="mt-8 grid items-end gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2
                  id="get-started-title"
                  className="max-w-[18ch] font-display text-[clamp(2rem,4.8vw,3.5rem)] font-bold leading-[0.98] tracking-[-0.04em] text-fg"
                >
                  {finalCta.title}
                </h2>
                <p className="mt-4 max-w-[42ch] text-[15px] leading-relaxed text-muted">
                  {finalCta.description}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
                <a href={finalCta.primary.href} className="btn btn-primary">
                  {finalCta.primary.label}
                  <span className="arrow" aria-hidden="true">
                    →
                  </span>
                </a>
                <a href={finalCta.secondary.href} className="btn btn-secondary">
                  {finalCta.secondary.label}
                  <span className="arrow" aria-hidden="true">
                    ↘
                  </span>
                </a>
              </div>
            </div>

            <p className="mt-8 border-t border-line pt-4 text-[13.5px] leading-relaxed text-muted">
              {finalCta.note}{" "}
              <a
                href={`mailto:${studio.email}`}
                className="text-fg underline decoration-signal/45 underline-offset-4 transition-colors hover:decoration-signal"
              >
                {studio.email}
              </a>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
