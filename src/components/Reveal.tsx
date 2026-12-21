import type { CSSProperties, ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li";
  immediate?: boolean;
};

export function Reveal({
  children,
  className = "",
  delay = 0,
  as = "div",
  immediate = false,
}: RevealProps) {
  const Tag = as;
  const animation = immediate ? "reveal-in" : "reveal";

  return (
    <Tag
      data-reveal={immediate ? undefined : ""}
      className={`${animation} ${className}`}
      style={
        delay
          ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties)
          : undefined
      }
    >
      {children}
    </Tag>
  );
}
