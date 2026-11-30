import { BrandLogo } from "@/components/BrandLogo";

export function DownloadFooter() {
  return (
    <footer className="bg-surface-container border-t border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-xl py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="inline-flex items-center gap-3">
          <BrandLogo
            size={28}
            textClassName="font-title text-title-md text-on-surface"
            textToken="title-md"
          />
        </div>

        <a
          href="mailto:hello@trapgradien.io"
          className="inline-flex items-center gap-2 font-mono text-mono-md text-primary hover:underline"
        >
          <span
            className="material-symbols-outlined text-title-md"
            aria-hidden="true"
          >
            mail
          </span>
          hello@trapgradien.io
        </a>

        <span className="font-label text-label-sm text-on-surface-variant">
          © 2026 TrapGradien Inc. All rights reserved.
        </span>
      </div>
    </footer>
  );
}
