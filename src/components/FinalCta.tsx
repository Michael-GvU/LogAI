import { finalCta, studio } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

export function FinalCta() {
  return (
    <section
      id="get-started"
      aria-labelledby="get-started-title"
      className="section-lazy scroll-mt-20 border-t border-line py-16 md:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <Reveal>
          <div className="card px-6 py-12 text-center sm:px-10 md:py-16">
            <h2
              id="get-started-title"
              className="mx-auto max-w-[20ch] text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-fg"
            >
              {finalCta.title}
            </h2>
            <p className="mx-auto mt-4 max-w-[38ch] text-base leading-relaxed text-muted">
              {finalCta.description}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={finalCta.primary.href} className="btn btn-primary">
                {finalCta.primary.label}
              </a>
              <a href={finalCta.secondary.href} className="btn btn-secondary">
                {finalCta.secondary.label}
              </a>
            </div>
            <p className="mx-auto mt-8 max-w-[52ch] text-[13.5px] leading-relaxed text-muted">
              {finalCta.note}{" "}
              <a
                href={`mailto:${studio.email}`}
                className="text-fg underline decoration-white/25 underline-offset-2 transition-colors hover:decoration-signal"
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
