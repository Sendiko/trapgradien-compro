import Link from "next/link";
import { Reveal } from "./Reveal";

const ARCHITECTURE_PILLARS = [
  {
    title: "Firmware and app built together",
    description:
      "The same engineering team maintains the sensor board firmware and the Android client, so protocol changes and calibration updates ship in lockstep.",
  },
  {
    title: "Local-first BLE fallback",
    description:
      "Inspect live readings and change fan speeds directly over Bluetooth 5.0 even when a room has no Wi-Fi or cloud uplink.",
  },
  {
    title: "Verifiable signed releases",
    description:
      "Every Android APK build is published with a SHA-256 checksum on GitHub Releases so IT and facilities teams can audit packages before deployment.",
  },
] as const;

export function TeamSection() {
  return (
    <section id="about" className="scroll-mt-16 py-20 lg:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col gap-16 lg:gap-20">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <h2 className="text-section text-ink text-balance">
              Built for facilities without cloud lock-in
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-body text-ink-muted text-pretty max-w-[60ch]">
              TrapGradien is engineered for laboratories, classrooms, and field
              teams that need reliable particulate filtration and direct access
              to raw sensor telemetry without recurring cloud subscriptions.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {ARCHITECTURE_PILLARS.map((pillar, idx) => (
            <Reveal
              key={pillar.title}
              as="article"
              delay={idx * 140}
              className="border-t border-border pt-6 flex flex-col gap-3"
            >
              <h3 className="text-body font-semibold text-ink">
                {pillar.title}
              </h3>
              <p className="text-body text-ink-muted">{pillar.description}</p>
            </Reveal>
          ))}
        </div>

        <Reveal
          delay={100}
          className="rounded-2xl bg-surface-subtle border border-border px-8 py-10 sm:px-12 sm:py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          <div className="flex flex-col gap-2 max-w-xl">
            <h2 className="text-section text-ink text-balance">
              Deploy TrapGradien on Android
            </h2>
            <p className="text-body text-ink-muted text-pretty">
              Download the signed v1.0.0 APK directly from GitHub Releases with
              SHA-256 verification and installation documentation.
            </p>
          </div>
          <div className="shrink-0">
            <Link
              href="/download"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-primary text-on-primary px-7 py-3.5 text-sm font-semibold hover:bg-primary-hover transition-[background-color,transform] duration-200 ease-calm"
            >
              Go to Android release
              <svg
                width="16"
                height="16"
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
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
