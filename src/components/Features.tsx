import { features } from "@/lib/content";
import { Reveal } from "@/components/Reveal";
import { Spotlight } from "@/components/Spotlight";
import { AlertToggle } from "@/components/AlertToggle";
import { TraceStrip } from "@/components/FeatureVisuals";
import { Lazy } from "@/components/Lazy";
import { LazyIncidentReplay, LazySearchMock } from "@/components/LazyPanels";

function CardHead({ code, label }: { code: string; label: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-line pb-2.5">
      <span className="label">
        {code} <span className="text-muted/50">/</span> {label}
      </span>
      <span className="h-2 w-10 ticks" aria-hidden="true" />
    </div>
  );
}

export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="scroll-mt-20 border-t border-line py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <Reveal className="max-w-3xl">
          <p className="label text-signal">{features.number}</p>
          <h2
            id="features-title"
            className="mt-5 font-display text-[clamp(2.1rem,4.6vw,3.4rem)] font-bold leading-[0.98] tracking-[-0.04em] text-fg"
          >
            {features.title}
            <span className="mt-1 block font-normal text-muted">{features.titleTail}</span>
          </h2>
          <p className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-muted">
            {features.description}
          </p>
        </Reveal>

        <div className="mt-10 grid gap-3 sm:gap-4 lg:grid-cols-12">
          <Spotlight className="p-5 lg:col-span-7 lg:row-span-2">
            <div className="flex h-full flex-col">
              <CardHead code="A" label="Replay" />
              <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.02em] text-fg">
                {features.replay.title}
              </h3>
              <p className="mt-2 max-w-[42ch] text-[14px] leading-relaxed text-muted">
                {features.replay.description}
              </p>
              <div className="mt-6">
                <Lazy heightClass="h-[266px]">
                  <LazyIncidentReplay />
                </Lazy>
              </div>
            </div>
          </Spotlight>

          <Spotlight className="p-5 lg:col-span-5">
            <CardHead code="B" label="Alerts" />
            <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.02em] text-fg">
              {features.alert.title}
            </h3>
            <p className="mb-5 mt-2 max-w-[40ch] text-[14px] leading-relaxed text-muted">
              {features.alert.description}
            </p>
            <AlertToggle />
          </Spotlight>

          <Spotlight className="p-5 lg:col-span-5">
            <CardHead code="C" label="Search" />
            <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.02em] text-fg">
              {features.search.title}
            </h3>
            <p className="mb-5 mt-2 max-w-[40ch] text-[14px] leading-relaxed text-muted">
              {features.search.description}
            </p>
            <Lazy heightClass="h-[150px]">
              <LazySearchMock />
            </Lazy>
          </Spotlight>

          <Spotlight className="p-5 lg:col-span-12">
            <CardHead code="D" label="Trace" />
            <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
              <div className="lg:max-w-[34ch]">
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-fg">
                  {features.trace.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">
                  {features.trace.description}
                </p>
              </div>
              <div className="min-w-0 flex-1">
                <TraceStrip />
              </div>
            </div>
          </Spotlight>
        </div>
      </div>
    </section>
  );
}
