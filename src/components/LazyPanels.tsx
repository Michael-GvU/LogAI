"use client";

import dynamic from "next/dynamic";

export const LazyIncidentReplay = dynamic(
  () => import("@/components/IncidentReplay").then((m) => m.IncidentReplay),
  { ssr: false },
);

export const LazySearchMock = dynamic(
  () => import("@/components/SearchMock").then((m) => m.SearchMock),
  { ssr: false },
);

export const LazyStoryScroll = dynamic(
  () => import("@/components/StoryScroll").then((m) => m.StoryScroll),
  { ssr: false },
);
