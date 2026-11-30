interface WorkflowStep {
  number: string;
  title: string;
  description: string;
}

const STEPS: WorkflowStep[] = [
  {
    number: "01",
    title: "Pair over QR and BLE",
    description:
      "Scan the serial QR code on a TG-S400 or AG-M120 unit to provision Wi-Fi, PoE, or LTE-M credentials over Bluetooth 5.0.",
  },
  {
    number: "02",
    title: "Assign to a zone",
    description:
      "Place each unit into a room or fleet cluster and inspect live PM2.5, CO₂, airflow, and filter status immediately.",
  },
  {
    number: "03",
    title: "Set alert thresholds",
    description:
      "Define particulate limits and quiet-hour schedules so fans step up automatically when air quality drops.",
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="bg-surface-container-low border-y border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-xl py-20">
        <div className="flex flex-col gap-3 max-w-2xl mb-12">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
            Hardware setup in three steps
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Commission a new purifier or mobile monitor from the Android app
            without a desktop configurator.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {STEPS.map((item) => (
            <div
              key={item.number}
              className="bg-surface-container rounded-md border border-outline-variant p-8 flex flex-col gap-4"
            >
              <span className="font-mono text-mono-lg text-primary tabular-nums">
                {item.number}
              </span>
              <h3 className="font-headline text-headline-md text-on-surface">
                {item.title}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
