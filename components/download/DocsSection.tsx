const SYSTEM_REQUIREMENTS = [
  { label: "Operating system", value: "Android 10.0+", tabular: false },
  { label: "Bluetooth", value: "BLE 5.0 or higher", tabular: false },
  { label: "Network", value: "Wi-Fi / LTE-M", tabular: false },
  { label: "Free storage", value: "120 MB", tabular: true },
  { label: "Supported hardware", value: "TG-S400 · AG-M120", tabular: false },
] as const;

const RELEASE_HIGHLIGHTS = [
  "Live air quality readout with 1-second PM2.5, VOC, CO₂, and airflow updates.",
  "Room cluster grouping and serial search across stationary TG-S400 and mobile AG-M120 units.",
  "Custom push alert rules for particulate spikes, HEPA filter wear, and offline sensors.",
  "Dual-band GPS route logging and battery telemetry for mobile field deployments.",
] as const;

export function DocsSection() {
  return (
    <section id="docs" className="max-w-7xl mx-auto px-gutter-xl py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* System Requirements Card */}
        <article className="lg:col-span-5 bg-surface-container rounded-md border border-outline-variant p-8 flex flex-col gap-6 h-full">
          <div>
            <h2 className="font-headline text-headline-md text-on-surface">
              System requirements
            </h2>
            <p className="font-body text-body-md text-on-surface-variant mt-1">
              Minimum device specs for TrapGradien v1.0.0.
            </p>
          </div>

          <div className="flex flex-col divide-y divide-outline-variant">
            {SYSTEM_REQUIREMENTS.map((req) => (
              <div
                key={req.label}
                className="py-3 flex items-center justify-between gap-4"
              >
                <span className="font-label text-label-lg text-on-surface-variant">
                  {req.label}
                </span>
                <span
                  className={`font-mono text-mono-md text-on-surface${
                    req.tabular ? " tabular-nums" : ""
                  }`}
                >
                  {req.value}
                </span>
              </div>
            ))}
          </div>
        </article>

        {/* Release Notes Preview */}
        <article className="lg:col-span-7 bg-surface-container rounded-md border border-outline-variant p-8 flex flex-col justify-between gap-6 h-full">
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="font-headline text-headline-md text-on-surface">
                Release notes · v1.0.0
              </h2>
              <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                2026-11-24 · Initial production build
              </span>
            </div>

            <ul className="flex flex-col gap-4">
              {RELEASE_HIGHLIGHTS.map((highlight) => (
                <li key={highlight} className="flex items-start gap-3">
                  <span
                    className="w-2 h-2 rounded-full bg-primary shrink-0 mt-2"
                    aria-hidden="true"
                  />
                  <span className="font-body text-body-md text-on-surface-variant">
                    {highlight}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-outline-variant flex items-center justify-between">
            <span className="font-mono text-mono-sm text-on-surface-variant">
              Release tag: v1.0.0-stable
            </span>
            <a
              href="https://github.com/Sendiko/TrapGradienMobile/releases/tag/1.0.0"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:underline"
            >
              View full changelog
              <span
                className="material-symbols-outlined text-label-lg"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
