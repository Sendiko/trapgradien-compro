import Link from "next/link";
import { HeroPhoneMockup } from "./HeroPhoneMockup";

export function HeroSection() {
  return (
    <section className="hero-atmosphere pt-24 pb-16 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col items-center text-center gap-10 lg:gap-14">
        <div className="flex flex-col items-center gap-6 max-w-4xl">
          <h1 className="text-hero text-ink text-balance">
            Clean air hardware, controlled from Android.
          </h1>

          <p className="text-body text-ink-muted text-pretty max-w-[54ch]">
            Pair stationary HEPA purifiers and portable air sensors over Wi-Fi,
            BLE, or LTE-M to inspect room air quality in real time.
          </p>

          <div className="pt-2">
            <Link
              href="/download"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-primary text-on-primary px-7 py-3.5 text-sm font-semibold hover:bg-primary-hover transition-[background-color,transform] duration-200 ease-calm shadow-[0_8px_24px_-8px_rgba(20,92,70,0.45)]"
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

        <HeroPhoneMockup />
      </div>
    </section>
  );
}
