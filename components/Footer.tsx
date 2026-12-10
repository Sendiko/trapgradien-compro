import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { Reveal } from "./Reveal";

export function Footer() {
  return (
    <footer
      id="contact"
      className="bg-obsidian text-ink-light border-t border-obsidian-border"
    >
      <Reveal className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-obsidian-border">
          <div className="md:col-span-5 flex flex-col gap-4">
            <Link href="/" className="inline-flex items-center self-start">
              <BrandLogo size={26} inverted compact />
            </Link>
            <p className="text-sm text-ink-light-muted max-w-[38ch]">
              Air quality monitoring and HEPA purifier control for stationary
              facilities and portable field deployments.
            </p>
            <a
              href="mailto:hello@trapgradien.io"
              className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-signal hover:text-emerald-signal-hover transition-colors duration-200 ease-instrument self-start pt-1"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              hello@trapgradien.io
            </a>
          </div>

          <div className="md:col-span-3 flex flex-col gap-3">
            <h2 className="text-sm font-semibold text-ink-light">Platform</h2>
            <ul className="flex flex-col gap-2.5 text-sm text-ink-light-muted">
              <li>
                <Link
                  href="/#workbench"
                  className="hover:text-ink-light transition-colors duration-200 ease-instrument"
                >
                  Live control
                </Link>
              </li>
              <li>
                <Link
                  href="/#devices"
                  className="hover:text-ink-light transition-colors duration-200 ease-instrument"
                >
                  Supported hardware
                </Link>
              </li>
              <li>
                <Link
                  href="/#features"
                  className="hover:text-ink-light transition-colors duration-200 ease-instrument"
                >
                  Capabilities
                </Link>
              </li>
              <li>
                <Link
                  href="/#screenshots"
                  className="hover:text-ink-light transition-colors duration-200 ease-instrument"
                >
                  App views
                </Link>
              </li>
              <li>
                <Link
                  href="/#how-it-works"
                  className="hover:text-ink-light transition-colors duration-200 ease-instrument"
                >
                  Three-step setup
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 flex flex-col gap-3">
            <h2 className="text-sm font-semibold text-ink-light">
              Android release
            </h2>
            <ul className="flex flex-col gap-2.5 text-sm text-ink-light-muted">
              <li>
                <Link
                  href="/download"
                  className="hover:text-ink-light transition-colors duration-200 ease-instrument"
                >
                  Download APK (v1.0.0)
                </Link>
              </li>
              <li>
                <Link
                  href="/download#install-steps"
                  className="hover:text-ink-light transition-colors duration-200 ease-instrument"
                >
                  Installation steps
                </Link>
              </li>
              <li>
                <Link
                  href="/download#docs"
                  className="hover:text-ink-light transition-colors duration-200 ease-instrument"
                >
                  System requirements and changelog
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/Sendiko/TrapGradienMobile/releases/tag/1.0.0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ink-light transition-colors duration-200 ease-instrument"
                >
                  GitHub Releases
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-ink-light-muted">
            © 2026 TrapGradien Inc. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Sendiko/TrapGradienMobile/releases/tag/1.0.0"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TrapGradien on GitHub"
              className="w-9 h-9 rounded-full bg-obsidian-raised border border-obsidian-border flex items-center justify-center text-ink-light-muted hover:text-ink-light hover:border-emerald-signal transition-colors duration-200 ease-instrument"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
            </a>
            <a
              href="mailto:hello@trapgradien.io"
              aria-label="Email TrapGradien"
              className="w-9 h-9 rounded-full bg-obsidian-raised border border-obsidian-border flex items-center justify-center text-ink-light-muted hover:text-ink-light hover:border-emerald-signal transition-colors duration-200 ease-instrument"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
