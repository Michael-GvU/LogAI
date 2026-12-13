import { howItWorks } from "@/lib/content";
import { Reveal } from "@/components/Reveal";
import { CopySnippet } from "@/components/CopySnippet";

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="section-lazy scroll-mt-20 border-t border-line py-16 md:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-[11px] tracking-[0.22em] text-signal">
            {howItWorks.eyebrow}
          </p>
          <h2
            id="how-it-works-title"
            className="mt-4 text-[clamp(1.9rem,4.4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-fg"
          >
            {howItWorks.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {howItWorks.description}
          </p>
        </Reveal>

        <ol className="mt-10 grid gap-4 md:grid-cols-3 lg:mt-14">
          {howItWorks.steps.map((step, index) => (
            <Reveal
              as="li"
              key={step.number}
              delay={index * 80}
              className="card card-hover flex h-full flex-col p-5 sm:p-6"
            >
              <span className="font-mono text-[11px] tracking-[0.18em] text-signal">
                {step.number}
              </span>
              <h3 className="mt-4 text-[17px] font-medium tracking-[-0.01em] text-fg">
                {step.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">
                {step.description}
              </p>
              {index === 0 ? (
                <div className="mt-auto">
                  <CopySnippet />
                </div>
              ) : null}
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
