import { Reveal } from "./Reveal";

interface WorkflowStep {
  step: string;
  title: string;
  description: string;
}

const STEPS: WorkflowStep[] = [
  {
    step: "Step 1",
    title: "Pair over QR and BLE",
    description:
      "Scan the serial QR code on a TG-S400 or AG-M120 unit to provision Wi-Fi, PoE, or LTE-M credentials over Bluetooth 5.0.",
  },
  {
    step: "Step 2",
    title: "Assign to a zone",
    description:
      "Place each unit into a room or fleet cluster and inspect live PM2.5, CO₂, airflow, and filter status immediately.",
  },
  {
    step: "Step 3",
    title: "Set alert thresholds",
    description:
      "Define particulate limits and quiet-hour schedules so fans step up automatically when air quality drops.",
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-16 py-20 lg:py-28 bg-canvas border-b border-border"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal className="max-w-2xl mb-14 lg:mb-16 flex flex-col gap-3">
          <h2 className="text-section text-ink text-balance">
            Commission units in three steps
          </h2>
          <p className="text-body text-ink-muted text-pretty">
            Bring a new purifier or mobile monitor online directly from the
            Android app with no desktop configurator required.
          </p>
        </Reveal>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {STEPS.map((item, idx) => (
            <Reveal
              key={item.step}
              as="li"
              delay={idx * 140}
              className="border-t border-border-strong pt-6 flex flex-col gap-3"
            >
              <span className="text-sm font-semibold text-primary tabular-nums">
                {item.step}
              </span>
              <h3 className="text-body font-semibold text-ink">{item.title}</h3>
              <p className="text-body text-ink-muted">{item.description}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
