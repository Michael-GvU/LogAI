import { worksWith } from "@/lib/content";

export function WorksWith() {
  return (
    <section
      aria-labelledby="works-with-title"
      className="border-y border-line bg-surface/60"
    >
      <div className="mx-auto flex max-w-[1120px] flex-col items-center gap-5 px-5 py-9 sm:px-8 md:flex-row md:justify-between md:gap-8">
        <h2
          id="works-with-title"
          className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted"
        >
          {worksWith.label}
        </h2>
        <ul className="flex flex-wrap items-center justify-center gap-2">
          {worksWith.items.map((item) => (
            <li
              key={item}
              className="rounded-full border border-line px-3.5 py-1.5 font-mono text-[12px] text-fg/70"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
