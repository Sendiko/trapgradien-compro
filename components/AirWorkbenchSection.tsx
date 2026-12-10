"use client";

import { useState } from "react";
import { Reveal } from "./Reveal";

type UnitMode = "stationary" | "mobile";
type ScreenTab = "telemetry" | "controls" | "gps";

interface LevelProfile {
  level: number;
  label: string;
  pm25: number;
  co2: number;
  airflow: number;
  noise: number;
  flowDuration: string;
  curveY: ReadonlyArray<number>;
}

const LEVEL_PROFILES: ReadonlyArray<LevelProfile> = [
  {
    level: 0,
    label: "Standby",
    pm25: 46,
    co2: 682,
    airflow: 0,
    noise: 18,
    flowDuration: "0s",
    curveY: [34, 32, 36, 33, 30, 32, 31],
  },
  {
    level: 1,
    label: "Level 1",
    pm25: 22,
    co2: 520,
    airflow: 190,
    noise: 22,
    flowDuration: "3.4s",
    curveY: [38, 46, 54, 62, 68, 72, 75],
  },
  {
    level: 2,
    label: "Level 2",
    pm25: 14,
    co2: 478,
    airflow: 340,
    noise: 27,
    flowDuration: "2.3s",
    curveY: [36, 52, 66, 76, 82, 85, 87],
  },
  {
    level: 3,
    label: "Level 3",
    pm25: 9,
    co2: 446,
    airflow: 510,
    noise: 34,
    flowDuration: "1.5s",
    curveY: [34, 58, 76, 86, 92, 95, 97],
  },
  {
    level: 4,
    label: "Max 4",
    pm25: 5,
    co2: 422,
    airflow: 680,
    noise: 41,
    flowDuration: "0.95s",
    curveY: [32, 66, 86, 96, 102, 105, 107],
  },
];

const APP_SCREENS: Record<
  ScreenTab,
  { label: string; src: string; alt: string; caption: string }
> = {
  telemetry: {
    label: "Telemetry",
    src: "/Screenshot%20iPhone%2018%20Pro%2028-11-2026%20at%2021.40.10.png",
    alt: "TrapGradien app showing Lab. P320 purification status and live sensor telemetry",
    caption:
      "Lab. P320 live readout with AQI, ISPU, PM2.5, PM10, CO₂, TVOC, ozone, temperature, and humidity.",
  },
  controls: {
    label: "Controls",
    src: "/Screenshot%20iPhone%2018%20Pro%2028-11-2026%20at%2021.40.19.png",
    alt: "TrapGradien app showing purification level chart, ionizer toggle, and sampling interval slider",
    caption:
      "Direct hardware toggles for purification state, ionizer mode, and 2s to 60s sampling intervals.",
  },
  gps: {
    label: "Mobile GPS",
    src: "/Screenshot%20iPhone%2018%20Pro%2028-11-2026%20at%2021.40.41.png",
    alt: "TrapGradien app showing AG-M120 mobile sensor readings, GNSS coordinates, and 24-hour AQI history",
    caption:
      "Portable AG-M120 field logging pairing particulate levels with dual-band GNSS coordinates and battery voltage.",
  },
};

const CURVE_X = [24, 92, 160, 228, 296, 364, 432];

function buildSmoothPath(ys: ReadonlyArray<number>): string {
  return ys
    .map((y, idx) => {
      const x = CURVE_X[idx];
      if (idx === 0) return `M ${x} ${y}`;
      const prevX = CURVE_X[idx - 1];
      const prevY = ys[idx - 1];
      const midX = (prevX + x) / 2;
      return `C ${midX} ${prevY}, ${midX} ${y}, ${x} ${y}`;
    })
    .join(" ");
}

export function AirWorkbenchSection() {
  const [unitMode, setUnitMode] = useState<UnitMode>("stationary");
  const [level, setLevel] = useState<number>(2);
  const [ionizerOn, setIonizerOn] = useState<boolean>(true);
  const [screenTab, setScreenTab] = useState<ScreenTab>("telemetry");

  const profile = LEVEL_PROFILES[level];
  const isMobile = unitMode === "mobile";

  const effectivePm25 = isMobile
    ? 43
    : Math.max(3, profile.pm25 - (ionizerOn && level > 0 ? 2 : 0));
  const effectiveCo2 = isMobile ? 641 : profile.co2;
  const effectiveFlow = isMobile ? 48 : profile.airflow;
  const effectiveNoise = isMobile ? 21 : profile.noise;

  const activeCurveY = isMobile
    ? [72, 66, 58, 62, 54, 60, 56]
    : profile.curveY.map((y, i) =>
        ionizerOn && level > 0 && i > 0 ? Math.min(112, y + 4) : y
      );

  const curvePath = buildSmoothPath(activeCurveY);
  const areaPath = `${curvePath} L 432 132 L 24 132 Z`;

  const currentScreen = APP_SCREENS[screenTab];

  const handleModeChange = (nextMode: UnitMode) => {
    setUnitMode(nextMode);
    setScreenTab(nextMode === "mobile" ? "gps" : "telemetry");
  };

  const handleLevelChange = (nextLevel: number) => {
    setLevel(nextLevel);
    if (unitMode === "stationary") {
      setScreenTab("controls");
    }
  };

  const handleIonizerToggle = () => {
    setIonizerOn((prev) => !prev);
    if (unitMode === "stationary") {
      setScreenTab("controls");
    }
  };

  return (
    <section
      id="workbench"
      className="scroll-mt-16 py-16 lg:py-20 bg-stone border-b border-hairline"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl flex flex-col gap-3">
            <h2 className="font-display text-heading text-ink text-balance">
              Test live purification and sensor response
            </h2>
            <p className="text-body text-ink-muted text-pretty">
              Step through stationary purification levels, toggle ionizer output,
              or switch to portable field telemetry to see how hardware controls
              map directly to Cloud Gradien on Android.
            </p>
          </div>

          {/* Connected segmented mode selector */}
          <div
            role="tablist"
            aria-label="Select hardware deployment mode"
            className="inline-grid grid-cols-2 rounded-full bg-stone-deep border border-hairline p-1 gap-1 self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={unitMode === "stationary"}
              onClick={() => handleModeChange("stationary")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-[background-color,color] duration-200 ease-instrument whitespace-nowrap ${
                unitMode === "stationary"
                  ? "bg-obsidian text-ink-light"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              Stationary room
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={unitMode === "mobile"}
              onClick={() => handleModeChange("mobile")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-[background-color,color] duration-200 ease-instrument whitespace-nowrap ${
                unitMode === "mobile"
                  ? "bg-obsidian text-ink-light"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              Portable field
            </button>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="bg-alabaster border border-hairline rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Interactive Instrument Console */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
              {/* Controls Strip */}
              <div className="flex flex-col gap-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-hairline">
                  <div>
                    <h3 className="font-display text-body font-semibold text-ink">
                      {isMobile ? "AirGradien AG-M120 field node" : "TrapGradien TG-S400 in Lab. P320"}
                    </h3>
                    <p className="text-sm text-ink-muted mt-0.5">
                      {isMobile
                        ? "Dual-band GNSS route sampling over LTE-M and BLE 5.3"
                        : "HEPA H14 filtration with configurable 2s to 60s sensor cadence"}
                    </p>
                  </div>

                  {!isMobile && (
                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        id="ionizer-label"
                        className="text-sm font-medium text-ink"
                      >
                        Ionizer mode
                      </span>
                      <button
                        type="button"
                        role="switch"
                        aria-labelledby="ionizer-label"
                        aria-checked={ionizerOn}
                        onClick={handleIonizerToggle}
                        className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors duration-200 ease-instrument ${
                          ionizerOn ? "bg-emerald" : "bg-hairline-strong"
                        }`}
                      >
                        <span
                          className={`inline-block h-5 w-5 rounded-full bg-alabaster transition-transform duration-200 ease-instrument ${
                            ionizerOn ? "translate-x-6" : "translate-x-1"
                          }`}
                        />
                      </button>
                    </div>
                  )}
                </div>

                {/* Purification Level Segmented Track */}
                {!isMobile && (
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-sm font-medium text-ink">
                        Purification level
                      </span>
                      <span className="text-sm font-medium text-emerald tabular-nums">
                        {profile.label} {ionizerOn && level > 0 ? "with ionizer" : ""}
                      </span>
                    </div>
                    <div
                      role="radiogroup"
                      aria-label="Purification level"
                      className="grid grid-cols-5 rounded-xl bg-stone border border-hairline p-1 gap-1"
                    >
                      {LEVEL_PROFILES.map((item) => {
                        const active = item.level === level;
                        return (
                          <button
                            key={item.level}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => handleLevelChange(item.level)}
                            className={`py-2 px-2 rounded-lg text-sm font-medium tabular-nums transition-[background-color,color] duration-200 ease-instrument ${
                              active
                                ? "bg-obsidian text-ink-light"
                                : "text-ink-muted hover:text-ink"
                            }`}
                          >
                            {item.level}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Animated Particulate Attenuation & Airflow Instrument Stage */}
                <div className="rounded-xl bg-obsidian text-ink-light p-5 instrument-grid-dark border border-obsidian-border">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 mb-3">
                    <span className="text-sm font-medium text-ink-light">
                      {isMobile
                        ? "24-hour particulate trace"
                        : "Modeled room PM2.5 clearance"}
                    </span>
                    <span className="text-sm font-medium text-emerald-signal tabular-nums">
                      {isMobile
                        ? "LTE-M uplink active"
                        : level === 0
                          ? "Passive sensing"
                          : `${effectiveFlow} m³/h airflow`}
                    </span>
                  </div>

                  <svg
                    viewBox="0 0 456 134"
                    className="w-full h-auto max-h-[155px] block"
                    role="img"
                    aria-label={
                      isMobile
                        ? "24-hour mobile particulate monitoring trace"
                        : `Simulated PM2.5 clearance curve at purification level ${level}`
                    }
                  >
                    <defs>
                      <linearGradient
                        id="clearanceFill"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#5ED3A0"
                          stopOpacity="0.28"
                        />
                        <stop
                          offset="100%"
                          stopColor="#5ED3A0"
                          stopOpacity="0.01"
                        />
                      </linearGradient>
                    </defs>

                    {/* Horizontal reference lines */}
                    {[32, 64, 96, 128].map((y) => (
                      <line
                        key={y}
                        x1="24"
                        y1={y}
                        x2="432"
                        y2={y}
                        stroke="rgba(164, 183, 175, 0.16)"
                        strokeWidth="1"
                      />
                    ))}

                    {/* Subtle animated airflow streamlines when active */}
                    {!isMobile && level > 0 && (
                      <g
                        style={
                          {
                            "--flow-duration": profile.flowDuration,
                          } as React.CSSProperties
                        }
                      >
                        <line
                          x1="24"
                          y1="20"
                          x2="432"
                          y2="20"
                          stroke="rgba(94, 211, 160, 0.34)"
                          strokeWidth="1.25"
                          className="airflow-line"
                        />
                        <line
                          x1="24"
                          y1="48"
                          x2="432"
                          y2="48"
                          stroke="rgba(94, 211, 160, 0.22)"
                          strokeWidth="1"
                          className="airflow-line"
                        />
                      </g>
                    )}

                    {/* Area under curve */}
                    <path d={areaPath} fill="url(#clearanceFill)" />

                    {/* Main sensor trace */}
                    <path
                      d={curvePath}
                      fill="none"
                      stroke="#5ED3A0"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-[d] duration-300 ease-instrument"
                    />

                    {/* Sample markers */}
                    {activeCurveY.map((y, idx) => (
                      <circle
                        key={CURVE_X[idx]}
                        cx={CURVE_X[idx]}
                        cy={y}
                        r={idx === activeCurveY.length - 1 ? 4.5 : 2.5}
                        fill={
                          idx === activeCurveY.length - 1
                            ? "#5ED3A0"
                            : "#081712"
                        }
                        stroke="#5ED3A0"
                        strokeWidth="2"
                      />
                    ))}
                  </svg>

                  <div className="flex items-center justify-between text-sm text-ink-light-muted pt-3 border-t border-obsidian-border tabular-nums">
                    <span>{isMobile ? "00:00" : "0 min"}</span>
                    <span>{isMobile ? "12:00" : "15 min"}</span>
                    <span>{isMobile ? "24:00" : "30 min"}</span>
                  </div>
                </div>
              </div>

              {/* Four-column Live Numeric Readouts (strictly text-heading + text-sm) */}
              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-hairline">
                <div className="flex flex-col gap-1">
                  <dt className="text-sm text-ink-muted">PM2.5</dt>
                  <dd className="font-display text-heading text-ink tabular-nums">
                    {effectivePm25}
                    <span className="font-sans text-sm font-normal text-ink-muted ml-1">
                      µg/m³
                    </span>
                  </dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="text-sm text-ink-muted">CO₂</dt>
                  <dd className="font-display text-heading text-ink tabular-nums">
                    {effectiveCo2}
                    <span className="font-sans text-sm font-normal text-ink-muted ml-1">
                      ppm
                    </span>
                  </dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="text-sm text-ink-muted">
                    {isMobile ? "Battery" : "Airflow"}
                  </dt>
                  <dd className="font-display text-heading text-ink tabular-nums">
                    {isMobile ? "18" : effectiveFlow}
                    <span className="font-sans text-sm font-normal text-ink-muted ml-1">
                      {isMobile ? "hrs" : "m³/h"}
                    </span>
                  </dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="text-sm text-ink-muted">
                    {isMobile ? "Weight" : "Acoustic"}
                  </dt>
                  <dd className="font-display text-heading text-ink tabular-nums">
                    {isMobile ? "640" : effectiveNoise}
                    <span className="font-sans text-sm font-normal text-ink-muted ml-1">
                      {isMobile ? "g" : "dBA"}
                    </span>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right: Real Cloud Gradien App Screen Synchronized to State */}
            <div className="lg:col-span-5 bg-stone-deep border-t lg:border-t-0 lg:border-l border-hairline p-6 sm:p-8 flex flex-col items-center justify-between gap-5">
              <div
                role="tablist"
                aria-label="Inspect Cloud Gradien Android screen"
                className="inline-grid grid-cols-3 rounded-full bg-alabaster border border-hairline p-1 gap-1 w-full max-w-[320px]"
              >
                {(Object.keys(APP_SCREENS) as ScreenTab[]).map((key) => {
                  const active = screenTab === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setScreenTab(key)}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium transition-[background-color,color] duration-200 ease-instrument whitespace-nowrap ${
                        active
                          ? "bg-obsidian text-ink-light"
                          : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      {APP_SCREENS[key].label}
                    </button>
                  );
                })}
              </div>

              <div className="w-full max-w-[238px] rounded-[32px] bg-obsidian p-2 shadow-[0_28px_56px_-22px_rgba(8,23,18,0.42)]">
                <div className="rounded-[24px] overflow-hidden bg-alabaster">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={currentScreen.src}
                    alt={currentScreen.alt}
                    className="w-full h-auto block"
                  />
                </div>
              </div>

              <p className="text-sm text-ink-muted text-center max-w-[36ch]">
                {currentScreen.caption}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
