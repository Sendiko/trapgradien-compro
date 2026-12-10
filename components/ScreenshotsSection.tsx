"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";

interface AppScreenshot {
  title: string;
  description: string;
  src: string;
  alt: string;
}

const SCREENSHOT_GROUPS: ReadonlyArray<{
  id: string;
  label: string;
  items: AppScreenshot[];
}> = [
  {
    id: "monitoring",
    label: "Room telemetry",
    items: [
      {
        title: "Home dashboard",
        description:
          "Summary of assigned clusters, total nodes, active alerts, and quick access to AirGradien and TrapGradien units.",
        src: "/Screenshot%20iPhone%2018%20Pro%2028-11-2026%20at%2021.39.40.png",
        alt: "TrapGradien home dashboard showing clusters, nodes, and active alerts",
      },
      {
        title: "Stationary sensor telemetry",
        description:
          "Purification status from levels 0 to 4 alongside AQI, ISPU, PM2.5, PM10, CO₂, TVOC, ozone, temperature, and humidity.",
        src: "/Screenshot%20iPhone%2018%20Pro%2028-11-2026%20at%2021.40.10.png",
        alt: "Lab. P320 stationary node purification status and sensor telemetry",
      },
      {
        title: "Device controls and trend chart",
        description:
          "Inspect purification history over time, toggle ionizer mode, and adjust the sampling interval between 2s and 60s.",
        src: "/Screenshot%20iPhone%2018%20Pro%2028-11-2026%20at%2021.40.19.png",
        alt: "Purification level over time chart with ionizer and sampling interval controls",
      },
    ],
  },
  {
    id: "fleet",
    label: "Clusters and GPS",
    items: [
      {
        title: "Cluster map and unit list",
        description:
          "Switch between mobile AirGradien fleets and stationary TrapGradien deployments to inspect unit health by cluster.",
        src: "/Screenshot%20iPhone%2018%20Pro%2028-11-2026%20at%2021.39.48.png",
        alt: "AirGradien cluster detail view with map and unit list",
      },
      {
        title: "Mobile telemetry and GPS",
        description:
          "Live particulate, CO₂, VOC, and battery voltage readings paired with latitude, longitude, altitude, and ground speed.",
        src: "/Screenshot%20iPhone%2018%20Pro%2028-11-2026%20at%2021.40.41.png",
        alt: "Mobile unit sensor telemetry with location coordinates, ground speed, and 24h AQI chart",
      },
      {
        title: "Alerts and command queue",
        description:
          "Filter unresolved or resolved alerts across all nodes and inspect queued device commands in one place.",
        src: "/Screenshot%20iPhone%2018%20Pro%2028-11-2026%20at%2021.41.03.png",
        alt: "Alerts screen showing node filters, alert status tabs, and pending command queue",
      },
    ],
  },
];

export function ScreenshotsSection() {
  const [groupIndex, setGroupIndex] = useState(0);
  const currentGroup = SCREENSHOT_GROUPS[groupIndex];

  return (
    <section
      id="screenshots"
      className="scroll-mt-16 py-20 lg:py-28 bg-obsidian text-ink-light instrument-grid-dark"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 lg:mb-20">
          <div className="flex flex-col gap-3 max-w-2xl">
            <h2 className="font-display text-heading text-ink-light text-balance">
              Inside Cloud Gradien
            </h2>
            <p className="text-body text-ink-light-muted text-pretty">
              Real screens from Cloud Gradien v1.0.0 covering cluster oversight,
              live sensor telemetry, hardware controls, and alerts.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="App screenshot collections"
            className="grid grid-cols-2 w-full sm:w-auto sm:inline-grid rounded-full bg-obsidian-raised border border-obsidian-border p-1 gap-1 self-start lg:self-auto"
          >
            {SCREENSHOT_GROUPS.map((group, idx) => {
              const active = idx === groupIndex;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setGroupIndex(idx)}
                  className={`px-3.5 sm:px-5 py-2 rounded-full text-sm font-medium transition-[background-color,color] duration-200 ease-instrument whitespace-nowrap text-center ${
                    active
                      ? "bg-emerald-signal text-obsidian"
                      : "text-ink-light-muted hover:text-ink-light"
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-start">
          {currentGroup.items.map((shot, idx) => (
            <Reveal
              key={shot.src}
              as="figure"
              delay={idx * 100}
              className={`flex flex-col gap-6 ${
                idx === 1 ? "md:-mt-6" : ""
              }`}
            >
              <div className="rounded-2xl bg-obsidian-raised border border-obsidian-border p-6 sm:p-8 flex items-center justify-center">
                <div className="w-full max-w-[244px] rounded-[30px] bg-[#040D0A] p-2 shadow-[0_28px_56px_-18px_rgba(0,0,0,0.65)] transition-transform duration-300 ease-instrument hover:-translate-y-1">
                  <div className="rounded-[22px] overflow-hidden bg-alabaster">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      className="w-full h-auto block"
                    />
                  </div>
                </div>
              </div>
              <figcaption className="flex flex-col gap-2">
                <h3 className="font-display text-body font-semibold text-ink-light">
                  {shot.title}
                </h3>
                <p className="text-body text-ink-light-muted">
                  {shot.description}
                </p>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
