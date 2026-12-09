"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";

interface HeroView {
  id: string;
  label: string;
  title: string;
  summary: string;
  src: string;
  alt: string;
  highlights: ReadonlyArray<{ label: string; value: string }>;
}

const HERO_VIEWS: HeroView[] = [
  {
    id: "telemetry",
    label: "Telemetry",
    title: "Live room sensor readout",
    summary:
      "Inspect purification level alongside AQI, ISPU, PM2.5, PM10, CO₂, TVOC, ozone, temperature, and relative humidity for every stationary unit.",
    src: "/Screenshot%20iPhone%2018%20Pro%2028-11-2026%20at%2021.40.10.png",
    alt: "TrapGradien app showing Lab. P320 purification status and live sensor telemetry",
    highlights: [
      { label: "Active unit", value: "Lab. P320 stationary" },
      { label: "Purification scale", value: "Levels 0 to 4 with ionizer" },
      { label: "Polling cadence", value: "1-second live telemetry" },
    ],
  },
  {
    id: "controls",
    label: "Controls",
    title: "Purification trends and direct overrides",
    summary:
      "Review purification history over 24-hour or custom windows, toggle ionizer output, and tune the sensor sampling interval between 2 and 60 seconds.",
    src: "/Screenshot%20iPhone%2018%20Pro%2028-11-2026%20at%2021.40.19.png",
    alt: "TrapGradien app showing purification level over time chart and device controls",
    highlights: [
      { label: "Trend windows", value: "Last 100, 24h, custom range" },
      { label: "Hardware toggles", value: "Purification and ionizer mode" },
      { label: "Sampling interval", value: "Configurable 2s to 60s" },
    ],
  },
  {
    id: "clusters",
    label: "Clusters",
    title: "Fleet and floor cluster visibility",
    summary:
      "Switch between mobile AirGradien units and stationary TrapGradien deployments to inspect online status, location pins, and unit health by group.",
    src: "/Screenshot%20iPhone%2018%20Pro%2028-11-2026%20at%2021.39.48.png",
    alt: "TrapGradien app showing AirGradien cluster detail map and node list",
    highlights: [
      { label: "Deployment groups", value: "Stationary and mobile clusters" },
      { label: "Spatial view", value: "Live cluster map and node list" },
      { label: "Fleet actions", value: "Shared quiet-hour schedules" },
    ],
  },
  {
    id: "mobile-gps",
    label: "Mobile GPS",
    title: "Field particulate logging on the move",
    summary:
      "Track portable AG-M120 monitors across transit or outdoor routes, pairing particulate and gas readings with coordinates, altitude, and battery voltage.",
    src: "/Screenshot%20iPhone%2018%20Pro%2028-11-2026%20at%2021.40.41.png",
    alt: "TrapGradien app showing mobile unit telemetry, GPS coordinates, and 24-hour AQI chart",
    highlights: [
      { label: "Positioning", value: "Dual-band GNSS coordinates" },
      { label: "Mobility metrics", value: "Altitude and ground speed" },
      { label: "Field uplink", value: "LTE-M and BLE 5.3 fallback" },
    ],
  },
];

export function HeroPhoneMockup() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = HERO_VIEWS[activeIndex];

  return (
    <Reveal delay={120} className="w-full max-w-6xl mx-auto">
      <div className="bg-surface rounded-2xl border border-border shadow-[0_24px_64px_-32px_rgba(17,25,23,0.12)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Interactive Screen Selector & Structured Readout */}
        <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8 text-left">
          <div className="flex flex-col gap-6">
            <div
              role="tablist"
              aria-label="Inspect mobile app views"
              className="inline-grid grid-cols-2 sm:grid-cols-4 rounded-xl bg-surface-subtle p-1 gap-1 w-full"
            >
              {HERO_VIEWS.map((view, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={view.id}
                    type="button"
                    role="tab"
                    id={`hero-tab-${view.id}`}
                    aria-selected={active}
                    aria-controls={`hero-panel-${view.id}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-[background-color,color,box-shadow] duration-200 ease-calm whitespace-nowrap ${
                      active
                        ? "bg-surface text-ink shadow-[0_1px_4px_rgba(17,25,23,0.08)]"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {view.label}
                  </button>
                );
              })}
            </div>

            <div
              id={`hero-panel-${current.id}`}
              role="tabpanel"
              aria-labelledby={`hero-tab-${current.id}`}
              className="flex flex-col gap-3 pt-2"
            >
              <h2 className="text-section text-ink text-balance">
                {current.title}
              </h2>
              <p className="text-body text-ink-muted text-pretty max-w-[54ch]">
                {current.summary}
              </p>
            </div>
          </div>

          <dl className="divide-y divide-border border-t border-border">
            {current.highlights.map((item) => (
              <div
                key={item.label}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
              >
                <dt className="text-sm text-ink-muted">{item.label}</dt>
                <dd className="text-sm font-semibold text-ink tabular-nums">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: Real Cloud Gradien App Screen on Architectural Stage */}
        <div className="lg:col-span-6 bg-surface-subtle border-t lg:border-t-0 lg:border-l border-border p-8 sm:p-10 lg:p-12 flex items-center justify-center">
          <div className="w-full max-w-[290px] sm:max-w-[310px] rounded-[36px] bg-[#141D1A] p-2.5 shadow-[0_28px_56px_-20px_rgba(17,25,23,0.34)]">
            <div className="rounded-[27px] overflow-hidden bg-surface">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={current.src}
                alt={current.alt}
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
