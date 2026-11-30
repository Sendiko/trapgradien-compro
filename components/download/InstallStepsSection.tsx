interface InstallStep {
  number: string;
  title: string;
  description: string;
}

const INSTALL_STEPS: InstallStep[] = [
  {
    number: "01",
    title: "Download and verify the APK",
    description:
      "Save trapgradien-v1.0.0.apk from GitHub Releases and optionally compare its SHA-256 hash against the checksum above.",
  },
  {
    number: "02",
    title: "Approve Android package install",
    description:
      "Open the APK from your downloads folder and grant your browser or file manager permission to install the signed package.",
  },
  {
    number: "03",
    title: "Scan your unit's QR code",
    description:
      "Launch TrapGradien and scan the serial label on a TG-S400 or AG-M120 unit to begin receiving live sensor telemetry.",
  },
];

export function InstallStepsSection() {
  return (
    <section
      id="install-steps"
      className="bg-surface-container-low border-y border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-xl py-20">
        <div className="flex flex-col gap-3 max-w-2xl mb-12">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
            Install in three steps
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Direct sideload installation takes under two minutes on Android 10
            or newer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {INSTALL_STEPS.map((item) => (
            <article
              key={item.number}
              className="bg-surface-container rounded-md border border-outline-variant p-8 flex flex-col gap-4 h-full"
            >
              <span className="font-mono text-mono-lg text-primary tabular-nums">
                {item.number}
              </span>
              <h3 className="font-title text-title-md text-on-surface">
                {item.title}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
