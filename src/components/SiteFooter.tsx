import { footer, studio, concept } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="section-lazy border-t border-line">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-start md:justify-between md:py-12">
        <div>
          <a
            href="#top"
            aria-label="LogAI home"
            className="flex w-fit items-center gap-1 text-lg font-semibold tracking-tight text-fg"
          >
            logai
            <span className="mb-[7px] block h-1.5 w-1.5 rounded-full bg-signal" />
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
                  className="text-[13.5px] text-muted transition-colors hover:text-fg"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 font-mono text-[11px] text-muted">
            <a
              href={studio.url}
              className="transition-colors hover:text-fg"
            >
              {footer.note}
            </a>
          </p>
          <p className="mt-1.5 font-mono text-[10px] text-muted">
            {concept.bar}
          </p>
        </nav>
      </div>
    </footer>
  );
}
