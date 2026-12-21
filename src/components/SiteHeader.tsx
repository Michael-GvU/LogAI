"use client";

import { useEffect, useState } from "react";
import { nav } from "@/lib/content";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-sm focus:bg-signal focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
      >
        Skip to content
      </a>

      <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-6 px-5 sm:px-8 md:h-[76px]">
        <a
          href="#top"
          className="group flex shrink-0 items-baseline gap-2"
        >
          <span className="font-display text-[22px] font-bold leading-none tracking-[-0.04em] text-fg">
            logai
          </span>
          <span className="sr-only"> home</span>
          <span
            className="font-mono text-[10px] leading-none text-signal/75 transition-colors group-hover:text-signal"
            aria-hidden="true"
          >
            [ai]
          </span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative font-mono text-[11px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-fg"
            >
              <span
                className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-signal transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                aria-hidden="true"
              />
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={nav.cta.href}
            className="btn btn-primary hidden px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] md:inline-flex"
          >
            {nav.cta.label}
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-line text-fg transition-colors hover:border-white/25 md:hidden"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              {open ? (
                <path
                  d="M3 3l10 10M13 3L3 13"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="square"
                />
              ) : (
                <path
                  d="M2 4h12M2 8h12M2 12h8"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="square"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-menu" className="border-t border-line bg-ink px-5 pb-5 pt-2 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col">
            {nav.links.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between border-b border-line py-3.5"
              >
                <span className="font-display text-lg font-semibold tracking-tight text-fg">
                  {link.label}
                </span>
                <span className="font-mono text-[10px] tracking-[0.16em] text-muted">
                  0{index + 1}
                </span>
              </a>
            ))}
          </nav>
          <a
            href={nav.cta.href}
            onClick={() => setOpen(false)}
            className="btn btn-primary mt-4 w-full"
          >
            {nav.cta.label}
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </a>
        </div>
      ) : null}
    </header>
  );
}
