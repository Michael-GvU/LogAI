import { faq } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="section-lazy scroll-mt-20 border-t border-line py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-[1180px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <p className="label text-signal">{faq.number}</p>
          <h2
            id="faq-title"
            className="mt-5 font-display text-[clamp(2.1rem,4.6vw,3.4rem)] font-bold leading-[0.98] tracking-[-0.04em] text-fg"
          >
            {faq.title}
          </h2>
        </Reveal>

        <Reveal delay={80}>
          <div className="border-t border-line">
            {faq.items.map((item, index) => (
              <details key={item.question} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[15px] font-medium text-fg transition-colors hover:text-signal sm:text-base">
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-[10.5px] tracking-[0.16em] text-muted">
                      0{index + 1}
                    </span>
                    <span>{item.question}</span>
                  </span>
                  <span
                    className="relative flex h-4 w-4 shrink-0 items-center justify-center text-muted transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-open:rotate-45 group-open:text-signal"
                    aria-hidden="true"
                  >
                    <span className="absolute h-[1px] w-3.5 bg-current" />
                    <span className="absolute h-3.5 w-[1px] bg-current" />
                  </span>
                </summary>
                <p className="pb-5 pl-8 pr-8 text-[14.5px] leading-relaxed text-muted">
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
