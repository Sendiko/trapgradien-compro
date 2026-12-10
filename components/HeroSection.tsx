import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] w-full bg-obsidian text-ink-light overflow-hidden flex items-end lg:items-center">
      {/* Full-bleed art-directed studio photograph bleeding cleanly to y = 0 */}
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero-atmosphere.jpg"
          alt="TrapGradien TG-S400 matte ceramic air purifier with anodized forest-green metallic ring on a dark basalt bench"
          className="w-full h-full object-cover object-[74%_24%] sm:object-[72%_center] lg:object-right block"
        />
        {/* Clean directional tonal shaping only where text meets the edge on smaller viewports */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/85 to-obsidian/15 lg:bg-gradient-to-r lg:from-obsidian/90 lg:via-obsidian/45 lg:to-transparent"
        />
      </div>

      {/* Foreground architectural typography clearing */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 pt-28 pb-14 sm:pb-20 lg:py-32">
        <div className="max-w-2xl flex flex-col items-start gap-6">
          <h1 className="hero-enter font-display text-hero text-ink-light text-balance">
            Clean air hardware, controlled from Android.
          </h1>

          <p className="hero-enter-delay-1 text-body text-ink-light-muted text-pretty max-w-[46ch]">
            Pair stationary HEPA purifiers and portable particulate sensors over
            Wi-Fi, BLE, or LTE-M to inspect room air in real time.
          </p>

          <div className="hero-enter-delay-2 pt-2">
            <Link
              href="/download"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-emerald-signal text-obsidian px-7 py-3.5 text-sm font-semibold hover:bg-emerald-signal-hover transition-[background-color,transform] duration-200 ease-instrument"
            >
              Download for Android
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
        </div>
      </div>
    </section>
  );
}
