import Link from "next/link";
import { BrandLogo } from "./BrandLogo";

const NAV_LINKS = [
  { href: "#features", label: "Capabilities" },
  { href: "#how-it-works", label: "Setup" },
  { href: "#devices", label: "Hardware" },
  { href: "#screenshots", label: "App Views" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
] as const;

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-xl py-4 flex items-center justify-between gap-6">
        <a
          href="#"
          className="inline-flex items-center gap-3 shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded"
        >
          <BrandLogo />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-state-change ease-state-change"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/download"
            className="inline-flex items-center justify-center rounded bg-primary text-on-primary px-5 py-2 font-label text-label-lg hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-opacity duration-state-change ease-state-change"
          >
            Download App
          </Link>
        </div>
      </div>
    </header>
  );
}
