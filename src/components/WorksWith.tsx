import { worksWith } from "@/lib/content";

export function WorksWith() {
  return (
    <section aria-labelledby="works-with-title" className="border-y border-line bg-surface/50">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-4 px-5 py-6 sm:px-8 md:flex-row md:items-center md:justify-between md:gap-10">
        <h2 id="works-with-title" className="label shrink-0">
          {worksWith.label}
        </h2>
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {worksWith.items.map((item) => (
            <li
              key={item}
              className="font-mono text-[12px] text-fg/70 before:mr-2 before:text-signal/50 before:content-['+']"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
