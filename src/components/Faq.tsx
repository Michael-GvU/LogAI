import { faq } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="section-lazy scroll-mt-20 border-t border-line py-16 md:py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1120px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.22em] text-signal">
            {faq.eyebrow}
          </p>
          <h2
            id="faq-title"
            className="mt-4 text-[clamp(1.9rem,4.4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-fg"
          >
            {faq.title}
          </h2>
        </Reveal>

        <Reveal delay={80}>
          <div className="border-t border-line">
            {faq.items.map((item) => (
              <details key={item.question} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[15px] font-medium text-fg transition-colors hover:text-white sm:text-base">
                  {item.question}
                  <span
                    className="relative flex h-4 w-4 shrink-0 items-center justify-center text-muted transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-open:rotate-45"
                    aria-hidden="true"
                  >
                    <span className="absolute h-[1px] w-3.5 bg-current" />
                    <span className="absolute h-3.5 w-[1px] bg-current" />
                  </span>
                </summary>
                <p className="pb-5 pr-8 text-[14.5px] leading-relaxed text-muted">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
