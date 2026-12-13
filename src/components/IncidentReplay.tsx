"use client";

import { useId, useState } from "react";
import { features } from "@/lib/content";

const { frames } = features.replay;

const POINTS = frames
  .map((frame, index) => {
    const x = (index / (frames.length - 1)) * 288 + 6;
    const y = 74 - (frame.value / 100) * 62;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  })
  .join(" ");

function pointAt(index: number) {
  const x = (index / (frames.length - 1)) * 288 + 6;
  const y = 74 - (frames[index].value / 100) * 62;
  return { x, y };
}

const LEVEL_TONE: Record<string, string> = {
  INFO: "text-fg/70",
  WARN: "text-warn",
  ERROR: "text-danger",
};

export function IncidentReplay() {
  const [index, setIndex] = useState(3);
  const sliderId = useId();
  const frame = frames[index];
  const marker = pointAt(index);
  const visible = frames.slice(0, index + 1).slice(-5);

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-baseline justify-between gap-3">
        <span className="label">{features.replay.fieldLabel}</span>
        <span className="font-mono text-[10.5px] tabular-nums text-fg">{frame.time}</span>
      </div>

      <div className="relative mt-3 h-[84px] w-full" aria-hidden="true">
        <svg viewBox="0 0 300 84" className="h-full w-full" preserveAspectRatio="none">
          {[20, 45, 70].map((y) => (
            <line
              key={y}
              x1="0"
              x2="300"
              y1={y}
              y2={y}
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
            />
          ))}
          <polyline
            points={`${POINTS}`}
            fill="none"
            stroke="#3DDC97"
            strokeWidth="1.5"
            strokeLinejoin="round"
            opacity="0.85"
          />
          <polyline
            points={POINTS.split(" ").slice(3, 7).join(" ")}
            fill="none"
            stroke="#F5B942"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <line
            x1={marker.x}
            x2={marker.x}
            y1="6"
            y2="80"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1"
            strokeDasharray="2 3"
          />
          <circle cx={marker.x} cy={marker.y} r="3.5" fill="#05070A" stroke="#3DDC97" strokeWidth="2" />
        </svg>
      </div>

      <div className="mt-3">
        <label htmlFor={sliderId} className="sr-only">
          {features.replay.sliderLabel}
        </label>
        <input
          id={sliderId}
          type="range"
          className="scrubber"
          min={0}
          max={frames.length - 1}
          step={1}
          value={index}
          onChange={(event) => setIndex(Number(event.target.value))}
          aria-valuetext={`${frame.time}, ${frame.value} errors per minute, ${frame.text}`}
        />
        <div className="mt-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
          <span>{frames[0].time}</span>
          <span className="text-fg/70">
            {String(index + 1).padStart(2, "0")} / {String(frames.length).padStart(2, "0")}
          </span>
          <span>{frames[frames.length - 1].time}</span>
        </div>
      </div>

      <div className="mt-3 flex-1 border-t border-line pt-2" aria-hidden="true">
        {visible.map((line) => (
          <div
            key={line.time}
            className="flex items-baseline gap-2 font-mono text-[10px] leading-[19px]"
          >
            <span className="text-muted/70">{line.time}</span>
            <span className={`w-[34px] shrink-0 text-[9px] uppercase ${LEVEL_TONE[line.level]}`}>
              {line.level}
            </span>
            <span className="truncate text-fg/70">{line.text}</span>
          </div>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {`${frame.time}: ${frame.text}. Illustrative data.`}
      </p>
    </div>
  );
}
