"use client";

import dynamic from "next/dynamic";

// three.js only runs in the browser; keep it out of the server bundle.
const AstronautScene = dynamic(() => import("./astronaut-scene"), { ssr: false });

export function AstronautLoader() {
  return (
    <div className="absolute inset-x-0 bottom-0 top-[26%] z-[1] animate-[fade-in_1.2s_ease-out_both] lg:top-0">
      <AstronautScene />
    </div>
  );
}
