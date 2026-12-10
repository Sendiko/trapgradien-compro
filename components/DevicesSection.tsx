import { Reveal } from "./Reveal";

interface DeviceSpec {
  label: string;
  value: string;
  tabular?: boolean;
}

interface DeviceItem {
  category: string;
  name: string;
  model: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  specs: DeviceSpec[];
}

const DEVICES: DeviceItem[] = [
  {
    category: "Stationary indoor unit",
    name: "TrapGradien TG-S400",
    model: "TG-S400",
    description:
      "HEPA H14 room purifier and multi-gas sensor hub built for laboratories, classrooms, and shared offices.",
    imageSrc: "/images/trapgradien-unit.png",
    imageAlt: "TrapGradien TG-S400 stationary IoT air purifier",
    specs: [
      { label: "Coverage area", value: "120 m²", tabular: true },
      { label: "Clean air rate", value: "680 m³/h", tabular: true },
      { label: "Connectivity", value: "Wi-Fi 6 and PoE" },
      { label: "Acoustic floor", value: "22 dBA", tabular: true },
      { label: "Deployment", value: "Indoor continuous AC" },
    ],
  },
  {
    category: "Portable field unit",
    name: "AirGradien AG-M120",
    model: "AG-M120",
    description:
      "Weather-sealed portable particulate monitor and personal purifier with dual-band GPS for transit and field crews.",
    imageSrc: "/images/airgradien-unit.png",
    imageAlt: "AirGradien AG-M120 portable mobile air quality monitor",
    specs: [
      { label: "Battery life", value: "18 hrs", tabular: true },
      { label: "Unit weight", value: "640 g", tabular: true },
      { label: "Connectivity", value: "LTE-M and BLE 5.3" },
      { label: "Positioning", value: "Dual-band GPS" },
      { label: "Enclosure", value: "Portable IP65 rated" },
    ],
  },
];

export function DevicesSection() {
  return (
    <section
      id="devices"
      className="scroll-mt-16 py-20 lg:py-28 bg-alabaster"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal className="max-w-2xl mb-14 lg:mb-20 flex flex-col gap-3">
          <h2 className="font-display text-heading text-ink text-balance">
            Two hardware units, one Android workflow
          </h2>
          <p className="text-body text-ink-muted text-pretty">
            Stationary indoor purifiers and portable field monitors share the
            same pairing flow, telemetry schema, and alert rules.
          </p>
        </Reveal>

        <div className="flex flex-col divide-y divide-hairline border-t border-hairline">
          {DEVICES.map((device, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <Reveal
                key={device.model}
                as="article"
                delay={idx * 120}
                className="py-14 lg:py-20 first:pt-12 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <div
                  className={`lg:col-span-7 ${reversed ? "lg:order-2" : ""}`}
                >
                  <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-stone border border-hairline">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={device.imageSrc}
                      alt={device.imageAlt}
                      className="w-full h-full object-cover block transition-transform duration-500 ease-instrument hover:scale-[1.02]"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-5 flex flex-col gap-7 ${
                    reversed ? "lg:order-1" : ""
                  }`}
                >
                  <div className="flex flex-col gap-2">
                    <p className="text-sm font-medium text-emerald">
                      {device.category}
                    </p>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-body font-semibold text-ink">
                        {device.name}
                      </h3>
                      <span className="text-sm font-medium text-ink-muted tabular-nums">
                        {device.model}
                      </span>
                    </div>
                    <p className="text-body text-ink-muted max-w-[52ch] pt-1">
                      {device.description}
                    </p>
                  </div>

                  <dl className="divide-y divide-hairline border-y border-hairline">
                    {device.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="py-3 flex items-center justify-between gap-4"
                      >
                        <dt className="text-sm text-ink-muted">{spec.label}</dt>
                        <dd
                          className={`text-sm font-semibold text-ink text-right ${
                            spec.tabular ? "tabular-nums" : ""
                          }`}
                        >
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-emerald hover:text-emerald-hover transition-colors duration-200 ease-instrument"
                    >
                      Request hardware datasheet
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
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
