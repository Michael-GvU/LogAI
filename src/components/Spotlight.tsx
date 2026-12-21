"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

type SpotlightProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Paints a soft green spotlight under the cursor inside the hovered card.
 * Pointer devices only; the media query in globals.css hides it on touch.
 */
export function Spotlight({ children, className = "" }: SpotlightProps) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  useEffect(() => {
    const el = ref.current;
    return () => {
      if (frame.current && el) cancelAnimationFrame(frame.current);
    };
  }, []);

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el || frame.current) return;

    const { clientX, clientY } = event;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${clientX - rect.left}px`);
      el.style.setProperty("--my", `${clientY - rect.top}px`);
    });
  };

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      className={`spotlight relative h-full overflow-hidden border border-line bg-surface transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-white/20 ${className}`}
    >
      {children}
    </div>
  );
}
