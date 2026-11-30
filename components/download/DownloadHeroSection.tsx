"use client";

import { useState } from "react";

const SHA256_CHECKSUM =
  "8f9c2e41b07d94a6e31c55f802b4d91a7c13a1b9e4f0c2d8a6b3e1f7c4d29a1b";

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
    <section id="download" className="bg-surface">
      <div className="max-w-7xl mx-auto px-gutter-xl pt-16 pb-16 lg:pt-24 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Direct explanation + Single main button */}
          <div className="lg:col-span-6 flex flex-col items-start gap-6">
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              Download TrapGradien for Android
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant text-pretty max-w-prose">
              Signed APK build (v1.0.0) for pairing and managing TG-S400
              stationary HEPA purifiers and AG-M120 portable air monitors over
              BLE, Wi-Fi, or LTE-M.
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <a
                href="https://github.com/Sendiko/TrapGradienMobile/releases/tag/1.0.0"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded bg-primary text-on-primary px-6 py-3 font-label text-label-lg hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-opacity duration-state-change ease-state-change"
              >
                <svg
                  width="20"
                  height="20"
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

              <a
                href="#install-steps"
                className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:underline"
              >
                Installation steps
                <span
                  className="material-symbols-outlined text-label-lg"
                  aria-hidden="true"
                >
                  arrow_downward
                </span>
              </a>
            </div>
          </div>

          {/* Right: Verifiable Release Manifest Card (One clear focal point) */}
          <div className="lg:col-span-6">
            <div className="bg-surface-container rounded-md border border-outline-variant overflow-hidden">
              <div className="px-6 py-4 bg-surface-container-low border-b border-outline-variant flex items-center justify-between gap-4">
                <span className="font-mono text-mono-md text-on-surface">
                  trapgradien-v1.0.0.apk
                </span>
                <span className="font-mono text-mono-sm text-primary">
                  Signed production build
                </span>
              </div>

              <div className="p-6 flex flex-col gap-6">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <div className="bg-surface rounded p-3 border border-outline-variant">
                    <span className="font-label text-label-sm text-on-surface-variant block">
                      Version
                    </span>
                    <span className="font-mono text-mono-md text-on-surface tabular-nums mt-1 block">
                      v1.0.0
                    </span>
                  </div>
                  <div className="bg-surface rounded p-3 border border-outline-variant">
                    <span className="font-label text-label-sm text-on-surface-variant block">
                      Package size
                    </span>
                    <span className="font-mono text-mono-md text-on-surface tabular-nums mt-1 block">
                      42.8 MB
                    </span>
                  </div>
                  <div className="col-span-2 sm:col-span-1 bg-surface rounded p-3 border border-outline-variant">
                    <span className="font-label text-label-sm text-on-surface-variant block">
                      Released
                    </span>
                    <span className="font-mono text-mono-md text-on-surface tabular-nums mt-1 block">
                      Nov 24, 2026
                    </span>
                  </div>
                </div>

                {/* Interactive SHA-256 Verification Block */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-label text-label-sm text-on-surface-variant">
                      SHA-256 checksum
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyChecksum}
                      className="inline-flex items-center gap-1 font-mono text-mono-sm text-primary hover:underline"
                    >
                      <span
                        className="material-symbols-outlined text-label-lg"
                        aria-hidden="true"
                      >
                        {copied ? "check" : "content_copy"}
                      </span>
                      {copied ? "Copied" : "Copy hash"}
                    </button>
                  </div>
                  <code className="block bg-surface rounded border border-outline-variant p-3 font-mono text-mono-sm text-on-surface break-all">
                    {SHA256_CHECKSUM}
                  </code>
                </div>

                <div className="pt-4 border-t border-outline-variant flex flex-wrap items-center justify-between gap-4 text-on-surface-variant">
                  <span className="font-mono text-mono-sm">
                    Requires Android 10.0+ · BLE 5.0+
                  </span>
                  <span className="font-mono text-mono-sm">
                    Supports TG-S400 &amp; AG-M120
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
