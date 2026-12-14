import { Reveal } from "@/components/Reveal";
import type { ReleaseInfo } from "@/lib/github-release";

const SYSTEM_REQUIREMENTS = [
  { label: "Operating system", value: "Android 10.0+", tabular: false },
  { label: "Bluetooth", value: "BLE 5.0 or higher", tabular: false },
  { label: "Network", value: "Wi-Fi or LTE-M", tabular: false },
  { label: "Free storage", value: "120 MB", tabular: true },
  { label: "Supported hardware", value: "TG-S400 and AG-M120", tabular: false },
] as const;

const RELEASE_HIGHLIGHTS = [
  "Live air quality readout with 1-second PM2.5, VOC, CO₂, and airflow updates.",
  "Room cluster grouping and serial search across stationary TG-S400 and mobile AG-M120 units.",
  "Custom push alert rules for particulate spikes, HEPA filter wear, and offline sensors.",
  "Dual-band GPS route logging and battery telemetry for mobile field deployments.",
] as const;

export function DocsSection({ release }: { release: ReleaseInfo }) {
  return (
    <section id="docs" className="scroll-mt-16 py-20 lg:py-24 bg-alabaster">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
        <Reveal className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-display text-heading text-ink">
              System requirements
            </h2>
            <p className="text-body text-ink-muted">
              Minimum Android specifications for TrapGradien {release.version}.
            </p>
          </div>

          <dl className="divide-y divide-hairline border-y border-hairline">
            {SYSTEM_REQUIREMENTS.map((req) => (
              <div
                key={req.label}
                className="py-3.5 flex items-center justify-between gap-4"
              >
                <dt className="text-sm text-ink-muted shrink-0">{req.label}</dt>
                <dd
                  className={`text-sm font-semibold text-ink text-right ${
                    req.tabular ? "tabular-nums" : ""
                  }`}
                >
                  {req.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-display text-heading text-ink">
              Release notes for {release.version}
            </h2>
            <p className="text-body text-ink-muted">
              {release.body
                ? `Released ${release.publishedAt} (${release.tag}) — ${release.body}`
                : `Released ${release.publishedAt} under tag ${release.tag} with full telemetry and device control parity for both hardware lines.`}
            </p>
          </div>

          <ul className="divide-y divide-hairline border-y border-hairline">
            {RELEASE_HIGHLIGHTS.map((highlight) => (
              <li
                key={highlight}
                className="py-4 flex items-start gap-3 text-body text-ink-muted"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full bg-emerald shrink-0 mt-2.5"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          <div>
            <a
              href={release.releaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-emerald hover:text-emerald-hover transition-colors duration-200 ease-instrument"
            >
              View full changelog on GitHub
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
