"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

type LazyProps = {
  /** Tailwind height classes that reserve the exact space before mount. */
  heightClass: string;
  children: ReactNode;
  className?: string;
};

/**
 * Reserves the exact height of a below-the-fold interactive block and mounts it
 * only when it approaches the viewport, so hydration stays out of the first paint.
 */
export function Lazy({ heightClass, children, className = "" }: LazyProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        setShow(true);
        observer.disconnect();
      },
      { rootMargin: "400px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`relative w-full ${heightClass} ${className}`}>
      {show ? (
        children
      ) : (
        <div className="absolute inset-0 border border-line/60 bg-ink/40" aria-hidden="true">
          <span className="absolute left-2 top-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted/60">
            loading panel
          </span>
        </div>
      )}
    </div>
  );
}
