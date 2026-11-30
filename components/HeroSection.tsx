import Link from "next/link";
import { HeroPhoneMockup } from "./HeroPhoneMockup";

export function HeroSection() {
  return (
    <section className="bg-surface">
      <div className="max-w-7xl mx-auto px-gutter-xl pt-16 pb-20 lg:pt-24 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-6">
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              Control HEPA purifiers and read room air sensors from Android.
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
              TrapGradien pairs with stationary TG-S400 purifiers and portable
              AG-M120 air monitors over Wi-Fi, BLE, or LTE-M. Check PM2.5, VOC,
              and CO₂ per zone, adjust fan curves, and get notified before
              filters wear out.
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <Link
                href="/download"
                className="inline-flex items-center justify-center gap-2 rounded bg-primary text-on-primary px-6 py-3 font-label text-label-lg hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-opacity duration-state-change ease-state-change"
              >
                Download for Android
              </Link>

              <a
                href="#devices"
                className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:underline"
              >
                Inspect hardware specs
                <span
                  className="material-symbols-outlined text-label-lg"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </a>
            </div>
          </div>

          <HeroPhoneMockup />
        </div>
      </div>
    </section>
  );
}
