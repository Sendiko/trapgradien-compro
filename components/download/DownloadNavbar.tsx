import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";

export function DownloadNavbar() {
  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-xl py-4 flex items-center justify-between gap-6">
        <Link
          href="/"
          className="inline-flex items-center gap-3 shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded"
        >
          <BrandLogo />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          <Link
            href="/"
            className="font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-state-change ease-state-change"
          >
            Home
          </Link>
          <Link
            href="/#features"
            className="font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-state-change ease-state-change"
          >
            Capabilities
          </Link>
          <a href="#download" className="font-label text-label-lg text-primary">
            Download
          </a>
          <a
            href="#docs"
            className="font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-state-change ease-state-change"
          >
            Docs
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="https://github.com/Sendiko/TrapGradienMobile/releases/tag/1.0.0"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded bg-primary text-on-primary px-5 py-2 font-label text-label-lg hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-opacity duration-state-change ease-state-change"
          >
            Get APK
          </a>
        </div>
      </div>
    </header>
  );
}
