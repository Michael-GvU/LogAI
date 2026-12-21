import { pricing, concept } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

export function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="section-lazy scroll-mt-20 border-t border-line py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <Reveal className="max-w-3xl">
          <p className="label text-signal">{pricing.number}</p>
          <h2
            id="pricing-title"
            className="mt-5 font-display text-[clamp(2.1rem,4.6vw,3.4rem)] font-bold leading-[0.98] tracking-[-0.04em] text-fg"
          >
            {pricing.title}
            <span className="mt-1 block font-normal text-muted">{pricing.titleTail}</span>
          </h2>
          <p className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-muted">
            {pricing.description}
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3 lg:mt-12">
          {pricing.plans.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 80} className="h-full">
              <article
                className={`panel brackets flex h-full flex-col p-5 sm:p-6 ${
                  plan.featured ? "border-signal/45" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-3 border-b border-line pb-2.5">
                  <span className="label">
                    0{index + 1} <span className="text-muted/50">/</span> {plan.name}
                  </span>
                  {plan.featured && plan.badge ? (
                    <span className="border border-signal/35 bg-signal/10 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-signal">
                      {plan.badge}
                    </span>
                  ) : (
                    <span className="h-2 w-10 ticks" aria-hidden="true" />
                  )}
                </div>

                <h3 className="sr-only">{plan.name}</h3>

                <p className="mt-6 flex items-baseline gap-2">
                  <span className="font-display text-[2.25rem] font-bold leading-none tracking-[-0.04em] text-fg">
                    {plan.price}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    {plan.priceNote}
                  </span>
                </p>
                <p className="mt-2.5 text-[14px] leading-relaxed text-muted">
                  {plan.description}
                </p>

                <ul className="mt-5 flex flex-col gap-2.5 border-t border-line pb-6 pt-5">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-[14px] text-fg/85"
                    >
                      <span
                        className="mt-[8px] h-1 w-1 shrink-0 bg-signal"
                        aria-hidden="true"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href="#get-started"
                  className={`btn mt-auto w-full ${
                    plan.featured ? "btn-primary" : "btn-secondary"
                  }`}
                >
                  {plan.action}
                  <span className="arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-4">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
            {concept.pricingNote}
          </p>
          <span className="h-2 w-14 ticks" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
