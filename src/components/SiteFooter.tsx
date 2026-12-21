import { footer, studio, concept } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="section-lazy border-t border-line bg-surface/40">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-start md:justify-between md:py-12">
        <div>
          <a
            href="#top"
            className="group flex w-fit items-baseline gap-2"
          >
            <span className="font-display text-[22px] font-bold leading-none tracking-[-0.04em] text-fg">
              logai
            </span>
            <span className="sr-only"> home</span>
            <span
              className="font-mono text-[10px] leading-none text-signal/70 transition-colors group-hover:text-signal"
              aria-hidden="true"
            >
              [ai]
            </span>
          </a>
          <p className="mt-3 max-w-[32ch] text-[13.5px] leading-relaxed text-muted">
            {footer.tagline}
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {footer.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-fg"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 font-mono text-[11px] text-muted">
            <a
              href={studio.url}
              className="text-signal/90 underline decoration-signal/35 underline-offset-4 transition-colors hover:decoration-signal"
            >
              {footer.note}
            </a>
          </p>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            {concept.bar}
          </p>
        </nav>
      </div>
    </footer>
  );
}
