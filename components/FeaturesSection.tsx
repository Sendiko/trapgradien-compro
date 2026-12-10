import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface FeatureItem {
  title: string;
  description: string;
  spec: string;
  icon: ReactNode;
}

const FEATURES: FeatureItem[] = [
  {
    title: "Live particulate and gas readings",
    description:
      "Read PM2.5, PM10, TVOC, and CO₂ concentrations from every connected sensor board without leaving the main list.",
    spec: "1-second polling over BLE or Wi-Fi",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 12h4l3-7 4 14 3-7h4" />
      </svg>
    ),
  },
  {
    title: "Threshold and filter alerts",
    description:
      "Set custom PM2.5 triggers per room and receive a push notification when a spike starts or HEPA capacity drops below 15%.",
    spec: "Per-zone rules and filter life tracking",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </svg>
    ),
  },
  {
    title: "Room and floor clusters",
    description:
      "Group multiple purifiers into a floor or lab wing to apply shared quiet-hour schedules and synchronized boost overrides.",
    spec: "Batch schedules and shared fan profiles",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    title: "Node search and filtering",
    description:
      "Filter fleets by hardware serial, firmware build, battery percentage, or active warning state to isolate faulty units quickly.",
    spec: "Serial, firmware, battery, and AQI filters",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.5-3.5" />
      </svg>
    ),
  },
  {
    title: "Hardware diagnostics",
    description:
      "Inspect fan RPM, motor wattage, remaining filter hours, and wireless RSSI directly from each unit's telemetry feed.",
    spec: "RPM, wattage, HEPA hours, and RSSI",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3v4M12 17v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M3 12h4M17 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    ),
  },
  {
    title: "Route logging for mobile units",
    description:
      "Track portable AG-M120 monitors along vehicle or field routes and map particulate levels against GPS coordinates.",
    spec: "Dual-band GNSS with LTE-M upload",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z" />
        <circle cx="12" cy="11" r="2.2" />
      </svg>
    ),
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="scroll-mt-16 py-20 lg:py-28 border-t border-hairline bg-stone instrument-grid-light"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <Reveal className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col gap-4">
          <h2 className="font-display text-heading text-ink text-balance">
            What the app monitors and controls
          </h2>
          <p className="text-body text-ink-muted text-pretty">
            Direct sensor readouts, threshold rules, and hardware overrides for
            indoor purification units and portable field monitors.
          </p>
        </Reveal>

        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-12">
          {FEATURES.map((feature, idx) => (
            <Reveal
              key={feature.title}
              as="article"
              delay={(idx % 2) * 100}
              className="border-t border-hairline-strong pt-6 flex flex-col justify-between gap-5"
            >
              <div className="flex flex-col gap-3">
                <span className="text-emerald">{feature.icon}</span>
                <h3 className="font-display text-body font-semibold text-ink">
                  {feature.title}
                </h3>
                <p className="text-body text-ink-muted">
                  {feature.description}
                </p>
              </div>
              <p className="text-sm font-medium text-emerald tabular-nums">
                {feature.spec}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
