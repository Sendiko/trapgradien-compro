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
      className="scroll-mt-16 py-20 lg:py-28 bg-alabaster border-b border-hairline"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col gap-16 lg:gap-20">
        {/* Architectural Laboratory Deployment Photograph */}
        <Reveal>
          <figure className="flex flex-col gap-4">
            <div className="w-full aspect-[16/9] max-h-[540px] rounded-2xl overflow-hidden bg-stone border border-hairline">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/lab-deployment.jpg"
                alt="TrapGradien TG-S400 stationary purifier and AirGradien portable monitor deployed on a university laboratory workbench"
                className="w-full h-full object-cover block"
              />
            </div>
            <figcaption className="text-sm text-ink-muted">
              Stationary TG-S400 and portable AG-M120 hardware staged together
              on a shared laboratory bench.
            </figcaption>
          </figure>
        </Reveal>

        <div>
          <Reveal className="max-w-2xl mb-12 lg:mb-14 flex flex-col gap-3">
            <h2 className="font-display text-heading text-ink text-balance">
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
                delay={idx * 100}
                className="border-t border-hairline-strong pt-6 flex flex-col gap-3"
              >
                <span className="text-sm font-semibold text-emerald tabular-nums">
                  {item.step}
                </span>
                <h3 className="font-display text-body font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="text-body text-ink-muted">{item.description}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
