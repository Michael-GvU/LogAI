import { pricing, concept } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

export function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="section-lazy scroll-mt-20 border-t border-line py-16 md:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-[11px] tracking-[0.22em] text-signal">
            {pricing.eyebrow}
          </p>
          <h2
            id="pricing-title"
            className="mt-4 text-[clamp(1.9rem,4.4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-fg"
          >
            {pricing.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {pricing.description}
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3 lg:mt-14">
          {pricing.plans.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 80} className="h-full">
              <article
                className={`card card-hover flex h-full flex-col p-5 sm:p-6 ${
                  plan.featured ? "border-signal/35" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-medium text-fg">{plan.name}</h3>
                  {plan.featured ? (
                    <span className="rounded-full border border-signal/30 bg-signal/10 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-signal">
                      {plan.badge}
                    </span>
                  ) : null}
                </div>

                <p className="mt-5 flex items-baseline gap-1.5">
                  <span className="text-[2rem] font-semibold tracking-[-0.03em] text-fg">
                    {plan.price}
                  </span>
                  <span className="font-mono text-[11px] text-muted">
                    {plan.priceNote}
                  </span>
                </p>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">
                  {plan.description}
                </p>

                <ul className="mt-5 flex flex-col gap-2.5 border-t border-line pb-5 pt-5">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-[14px] text-fg/80"
                    >
                      <span
                        className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-signal"
                        aria-hidden="true"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href={pricing.cta.href}
                  className={`btn mt-auto w-full ${
                    plan.featured ? "btn-primary" : "btn-secondary"
                  }`}
                >
                  {plan.action}
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-5 text-center font-mono text-[11px] text-muted">
          {concept.pricingNote}
        </p>
      </div>
    </section>
  );
}
