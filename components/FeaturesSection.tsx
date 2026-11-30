interface FeatureItem {
  index: string;
  title: string;
  description: string;
  spec: string;
}

const FEATURES: FeatureItem[] = [
  {
    index: "01",
    title: "Live particulate & gas readings",
    description:
      "Read PM2.5, PM10, TVOC, and CO₂ concentrations from every connected sensor board without leaving the main list.",
    spec: "1-second polling · Local BLE or Wi-Fi",
  },
  {
    index: "02",
    title: "Threshold & filter alerts",
    description:
      "Set custom PM2.5 triggers per room and receive a push notification when a spike starts or HEPA capacity drops below 15%.",
    spec: "Per-zone rules · Filter life tracking",
  },
  {
    index: "03",
    title: "Room & floor clusters",
    description:
      "Group multiple purifiers into a floor or lab wing to apply shared quiet-hour schedules and synchronized boost overrides.",
    spec: "Batch schedules · Shared fan profiles",
  },
  {
    index: "04",
    title: "Node search & filtering",
    description:
      "Filter fleets by hardware serial, firmware build, battery percentage, or active warning state to isolate faulty units.",
    spec: "Serial, firmware, battery & AQI filters",
  },
  {
    index: "05",
    title: "Hardware diagnostics",
    description:
      "Inspect fan RPM, motor wattage, remaining filter hours, and wireless RSSI directly from each unit's telemetry feed.",
    spec: "RPM, wattage, HEPA hours & RSSI",
  },
  {
    index: "06",
    title: "Route logging for mobile units",
    description:
      "Track portable AG-M120 monitors along vehicle or field routes and map particulate levels against GPS coordinates.",
    spec: "Dual-band GNSS · LTE-M upload",
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="max-w-7xl mx-auto px-gutter-xl py-20 border-t border-outline-variant"
    >
      <div className="flex flex-col gap-3 max-w-2xl mb-12">
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
          What the app monitors and controls
        </h2>
        <p className="font-body text-body-lg text-on-surface-variant text-pretty">
          Direct sensor readouts and hardware controls for indoor purification
          units and portable field monitors.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {FEATURES.map((feature) => (
          <article
            key={feature.index}
            className="bg-surface-container rounded-md border border-outline-variant p-6 flex flex-col justify-between gap-6 h-full"
          >
            <div className="flex flex-col gap-3">
              <span className="font-mono text-mono-sm text-primary tabular-nums">
                {feature.index}
              </span>
              <h3 className="font-title text-title-md text-on-surface">
                {feature.title}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {feature.description}
              </p>
            </div>
            <div className="pt-4 border-t border-outline-variant">
              <span className="font-mono text-mono-sm text-on-surface-variant">
                {feature.spec}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
