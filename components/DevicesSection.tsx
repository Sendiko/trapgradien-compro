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
  powerRating: string;
  specs: DeviceSpec[];
}

const DEVICES: DeviceItem[] = [
  {
    category: "Stationary unit",
    name: "TrapGradien TG-S400",
    model: "TG-S400",
    description:
      "HEPA H14 room purifier and multi-gas sensor hub built for laboratories, classrooms, and shared offices.",
    imageSrc: "/images/trapgradien-unit.png",
    imageAlt: "TrapGradien TG-S400 stationary IoT air purifier",
    powerRating: "Indoor · Continuous AC",
    specs: [
      { label: "Coverage area", value: "120 m²", tabular: true },
      { label: "Clean air rate", value: "680 m³/h", tabular: true },
      { label: "Connectivity", value: "Wi-Fi 6 · PoE" },
      { label: "Acoustic floor", value: "22 dBA", tabular: true },
    ],
  },
  {
    category: "Mobile unit",
    name: "AirGradien AG-M120",
    model: "AG-M120",
    description:
      "Weather-sealed portable particulate monitor and personal purifier with dual-band GPS for transit and field crews.",
    imageSrc:
      "https://lh3.googleusercontent.com/aida/ALJJyrCNc_Eq955TfhxgCBIflSF04M_4W6uXIcwawES3reNuUsa5wwgfJhMpDNOQHwx0Bzk_I6LZQ7ZN5nsvyMq1uuPJDYCR86XObhB-KaJS6AVeRUKjAoRkDzLNX_dbgpuVg00T5AnjE7nxRc8l2jaj5EeXA1BJi2GFppnSt0OF1UYHbdBYvTBGwH_ZgoDWyKrKHkZZHzSzd-1tJpBiv3z2evOAB8xy1Jmb5f3vqHcS2DxislJ4BOC12ux9-s8LKg",
    imageAlt: "AirGradien AG-M120 portable mobile air quality monitor",
    powerRating: "Portable · IP65 rated",
    specs: [
      { label: "Battery life", value: "18 hrs", tabular: true },
      { label: "Unit weight", value: "640 g", tabular: true },
      { label: "Connectivity", value: "LTE-M · BLE 5.3" },
      { label: "Positioning", value: "Dual-band GPS" },
    ],
  },
];

export function DevicesSection() {
  return (
    <section id="devices" className="max-w-7xl mx-auto px-gutter-xl py-20">
      <div className="flex flex-col gap-3 max-w-2xl mb-12">
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
          Supported IoT hardware
        </h2>
        <p className="font-body text-body-lg text-on-surface-variant text-pretty">
          Stationary indoor purifiers and portable field monitors managed from
          the same Android interface.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        {DEVICES.map((device) => (
          <article
            key={device.model}
            className="bg-surface-container rounded-md border border-outline-variant p-8 flex flex-col justify-between gap-6 h-full"
          >
            <div className="flex flex-col gap-6">
              <div className="rounded overflow-hidden bg-surface-container-low border border-outline-variant">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={device.imageSrc}
                  alt={device.imageAlt}
                  className="w-full h-64 object-cover"
                />
              </div>

              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-mono-sm text-primary block mb-1">
                    {device.category}
                  </span>
                  <h3 className="font-headline text-headline-md text-on-surface">
                    {device.name}
                  </h3>
                </div>
                <span className="font-mono text-mono-md text-on-surface-variant tabular-nums shrink-0 rounded-sm bg-surface-container-low border border-outline-variant px-2 py-1">
                  {device.model}
                </span>
              </div>

              <p className="font-body text-body-md text-on-surface-variant">
                {device.description}
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                {device.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="bg-surface rounded p-3 border border-outline-variant"
                  >
                    <span className="font-label text-label-sm text-on-surface-variant block">
                      {spec.label}
                    </span>
                    <span
                      className={`font-mono text-mono-md text-on-surface mt-1 block${
                        spec.tabular ? " tabular-nums" : ""
                      }`}
                    >
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <footer className="pt-4 border-t border-outline-variant flex items-center justify-between">
              <span className="font-mono text-mono-sm text-on-surface-variant">
                {device.powerRating}
              </span>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:underline"
              >
                Request datasheet
                <span
                  className="material-symbols-outlined text-label-lg"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </a>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
