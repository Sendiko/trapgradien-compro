const ARCHITECTURE_PILLARS = [
  {
    title: "Firmware & app built together",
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
    <section id="about" className="max-w-7xl mx-auto px-gutter-xl py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-12">
        <div className="lg:col-span-5 flex flex-col gap-3">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
            How TrapGradien is built
          </h2>
        </div>
        <div className="lg:col-span-7">
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            TrapGradien is designed for facilities, labs, and field teams that
            need reliable particulate filtration and direct access to raw sensor
            telemetry without locked cloud subscriptions.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {ARCHITECTURE_PILLARS.map((pillar) => (
          <article
            key={pillar.title}
            className="bg-surface-container rounded-md border border-outline-variant p-6 flex flex-col gap-3"
          >
            <h3 className="font-title text-title-md text-on-surface">
              {pillar.title}
            </h3>
            <p className="font-body text-body-md text-on-surface-variant">
              {pillar.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
