"use client";

import { useState } from "react";

interface HeroScreen {
  id: string;
  label: string;
  caption: string;
  src: string;
  alt: string;
}

const HERO_SCREENS: HeroScreen[] = [
  {
    id: "telemetry",
    label: "Telemetry",
    caption:
      "Lab. P320 stationary unit — purification level, AQI, ISPU, PM2.5, PM10, CO₂, TVOC, Ozone, temperature, and humidity.",
    src: "/Screenshot%20iPhone%2018%20Pro%2028-11-2026%20at%2021.40.10.png",
    alt: "TrapGradien app showing Lab. P320 purification status and live sensor telemetry",
  },
  {
    id: "controls",
    label: "Controls",
    caption:
      "Purification level trend chart, ionizer mode switch, and configurable 2s–60s sampling interval.",
    src: "/Screenshot%20iPhone%2018%20Pro%2028-11-2026%20at%2021.40.19.png",
    alt: "TrapGradien app showing purification level over time chart and device controls",
  },
  {
    id: "clusters",
    label: "Clusters",
    caption:
      "Switch between AirGradien mobile fleets and TrapGradien stationary clusters with per-unit health status.",
    src: "/Screenshot%20iPhone%2018%20Pro%2028-11-2026%20at%2021.39.48.png",
    alt: "TrapGradien app showing AirGradien cluster detail map and node list",
  },
];

export function HeroPhoneMockup() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = HERO_SCREENS[activeIndex];

  return (
    <div className="lg:col-span-6 flex flex-col items-center lg:items-end gap-4">
      <div className="w-full max-w-[340px] flex flex-col gap-4">
        {/* Screen Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Preview app screen"
          className="grid grid-cols-3 rounded border border-outline-variant bg-surface-container-low p-1 gap-1"
        >
          {HERO_SCREENS.map((screen, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={screen.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveIndex(idx)}
                className={`px-3 py-2 rounded-sm font-label text-label-sm transition-colors duration-state-change ${
                  active
                    ? "bg-primary text-on-primary"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {screen.label}
              </button>
            );
          })}
        </div>

        {/* Device Frame with Real App Screenshot */}
        <div className="bg-on-surface rounded-xl p-2 shadow-lg">
          <div className="rounded-lg overflow-hidden bg-surface-container border border-outline-variant">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current.src}
              alt={current.alt}
              className="w-full h-auto block"
            />
          </div>
        </div>

        <p className="font-body text-label-sm text-on-surface-variant">
          {current.caption}
        </p>
      </div>
    </div>
  );
}
