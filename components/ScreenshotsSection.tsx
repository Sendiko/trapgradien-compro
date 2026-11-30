"use client";

import { useState } from "react";

interface AppScreenshot {
  title: string;
  description: string;
  src: string;
  alt: string;
}

const APP_SCREENSHOTS: AppScreenshot[] = [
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
      "Purification status (levels 0–4) alongside AQI, ISPU, PM2.5, PM10, CO₂, TVOC, Ozone, temperature, and humidity.",
    src: "/Screenshot%20iPhone%2018%20Pro%2028-11-2026%20at%2021.40.10.png",
    alt: "Lab. P320 stationary node purification status and sensor telemetry",
  },
  {
    title: "Device controls & trend chart",
    description:
      "Inspect purification history over time, toggle ionizer mode, and adjust the sampling interval between 2s and 60s.",
    src: "/Screenshot%20iPhone%2018%20Pro%2028-11-2026%20at%2021.40.19.png",
    alt: "Purification level over time chart with ionizer and sampling interval controls",
  },
  {
    title: "Cluster map & unit list",
    description:
      "Switch between mobile AirGradien fleets and stationary TrapGradien deployments to inspect unit health by cluster.",
    src: "/Screenshot%20iPhone%2018%20Pro%2028-11-2026%20at%2021.39.48.png",
    alt: "AirGradien cluster detail view with map and unit list",
  },
  {
    title: "Mobile telemetry & GPS",
    description:
      "Live particulate, CO₂, VOC, and battery voltage readings paired with latitude, longitude, altitude, and ground speed.",
    src: "/Screenshot%20iPhone%2018%20Pro%2028-11-2026%20at%2021.40.41.png",
    alt: "Mobile unit sensor telemetry with location coordinates, ground speed, and 24h AQI chart",
  },
  {
    title: "Alerts & command queue",
    description:
      "Filter unresolved or resolved alerts across all nodes and check queued device commands in one view.",
    src: "/Screenshot%20iPhone%2018%20Pro%2028-11-2026%20at%2021.41.03.png",
    alt: "Alerts screen showing node filters, alert status tabs, and pending command queue",
  },
];

const PAGE_SIZE = 3;
const TOTAL_PAGES = Math.ceil(APP_SCREENSHOTS.length / PAGE_SIZE);

export function ScreenshotsSection() {
  const [page, setPage] = useState(0);

  const handlePrev = () => {
    setPage((prev) => (prev - 1 + TOTAL_PAGES) % TOTAL_PAGES);
  };

  const handleNext = () => {
    setPage((prev) => (prev + 1) % TOTAL_PAGES);
  };

  const visibleScreenshots = APP_SCREENSHOTS.slice(
    page * PAGE_SIZE,
    page * PAGE_SIZE + PAGE_SIZE
  );

  return (
    <section
      id="screenshots"
      className="bg-surface-container-low border-y border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-xl py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="flex flex-col gap-3 max-w-xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Inside the mobile app
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Real screens from Cloud Gradien v1.0.0 covering cluster overview,
              live sensor telemetry, hardware controls, and alerts.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="carousel-prev"
              type="button"
              aria-label="Previous screenshots"
              onClick={handlePrev}
              className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container text-on-surface border border-outline-variant hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change"
            >
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                arrow_back
              </span>
            </button>
            <span
              id="carousel-counter"
              className="font-mono text-mono-md text-on-surface-variant tabular-nums px-2"
            >
              {`0${page + 1} / 0${TOTAL_PAGES}`}
            </span>
            <button
              id="carousel-next"
              type="button"
              aria-label="Next screenshots"
              onClick={handleNext}
              className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container text-on-surface border border-outline-variant hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change"
            >
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {visibleScreenshots.map((shot) => (
            <div key={shot.src} className="flex flex-col gap-4">
              <div className="bg-on-surface rounded-xl p-2 shadow-sm">
                <div className="rounded-lg overflow-hidden bg-surface-container border border-outline-variant">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    className="w-full h-auto block"
                  />
                </div>
              </div>
              <div>
                <h3 className="font-title text-title-md text-on-surface">
                  {shot.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-variant mt-1">
                  {shot.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
