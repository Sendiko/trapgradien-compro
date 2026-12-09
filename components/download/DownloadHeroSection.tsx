"use client";

import { useState } from "react";

const SHA256_CHECKSUM =
  "8f9c2e41b07d94a6e31c55f802b4d91a7c13a1b9e4f0c2d8a6b3e1f7c4d29a1b";

const RELEASE_META = [
  { label: "Version", value: "v1.0.0", tabular: true },
  { label: "Package size", value: "42.8 MB", tabular: true },
  { label: "Released", value: "Nov 24, 2026", tabular: true },
  { label: "Requirements", value: "Android 10.0+, BLE 5.0+", tabular: false },
  { label: "Supported units", value: "TG-S400 and AG-M120", tabular: false },
] as const;

export function DownloadHeroSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyChecksum = async () => {
    try {
      await navigator.clipboard.writeText(SHA256_CHECKSUM);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="download"
      className="scroll-mt-16 hero-atmosphere pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Direct Release Overview + Single Primary CTA */}
          <div className="lg:col-span-6 flex flex-col items-start gap-6">
            <h1 className="text-[clamp(2.25rem,4.2vw,3.5rem)] leading-[1.08] tracking-[-0.032em] font-bold text-ink text-balance">
              Download TrapGradien for Android
            </h1>

            <p className="text-body text-ink-muted text-pretty max-w-[54ch]">
              Signed APK build (v1.0.0) for pairing and managing TG-S400
              stationary HEPA purifiers and AG-M120 portable air monitors over
              BLE, Wi-Fi, or LTE-M.
            </p>

            <div className="pt-2">
              <a
                href="https://github.com/Sendiko/TrapGradienMobile/releases/tag/1.0.0"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-primary text-on-primary px-7 py-3.5 text-sm font-semibold hover:bg-primary-hover transition-[background-color,transform] duration-200 ease-calm shadow-[0_8px_24px_-8px_rgba(20,92,70,0.45)]"
              >
                <svg
                  width="18"
                  height="18"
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
                Download APK from GitHub Releases
              </a>
            </div>
          </div>

          {/* Right: Structured Release Manifest */}
          <div className="lg:col-span-6">
            <div className="bg-surface rounded-2xl border border-border shadow-[0_20px_50px_-28px_rgba(17,25,23,0.12)] overflow-hidden">
              <div className="px-6 py-4 bg-surface-subtle border-b border-border flex flex-wrap items-center justify-between gap-3">
                <code className="font-mono text-sm font-medium text-ink">
                  trapgradien-v1.0.0.apk
                </code>
                <span className="text-sm font-semibold text-primary">
                  Signed production build
                </span>
              </div>

              <div className="p-6 sm:p-8 flex flex-col gap-6">
                <dl className="divide-y divide-border border-b border-border">
                  {RELEASE_META.map((item) => (
                    <div
                      key={item.label}
                      className="py-3 first:pt-0 flex items-center justify-between gap-4"
                    >
                      <dt className="text-sm text-ink-muted shrink-0">
                        {item.label}
                      </dt>
                      <dd
                        className={`text-sm font-semibold text-ink text-right ${
                          item.tabular ? "tabular-nums" : ""
                        }`}
                      >
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm font-medium text-ink-muted">
                      SHA-256 checksum
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyChecksum}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-hover transition-colors duration-200 ease-calm"
                    >
                      {copied ? (
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M20 6L9 17l-5-5" />
                        </svg>
                      ) : (
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <rect x="9" y="9" width="13" height="13" rx="2" />
                          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                        </svg>
                      )}
                      {copied ? "Copied" : "Copy hash"}
                    </button>
                  </div>
                  <code className="block rounded-xl bg-surface-subtle px-4 py-3 font-mono text-sm text-ink break-all">
                    {SHA256_CHECKSUM}
                  </code>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
