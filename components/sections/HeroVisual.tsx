"use client";

import dynamic from "next/dynamic";

const HeroCanvas = dynamic(() => import("@/components/sections/HeroCanvas"), {
  ssr: false,
  loading: () => null,
});

export function HeroVisual() {
  return (
    <div className="h-full w-full" aria-hidden="true">
      <HeroCanvas />
    </div>
  );
}