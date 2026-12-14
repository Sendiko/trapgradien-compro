"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import type { ReleaseInfo } from "@/lib/github-release";

const DOWNLOAD_NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/#devices", label: "Hardware" },
  { href: "#download", label: "Release" },
  { href: "#install-steps", label: "Install" },
  { href: "#docs", label: "Documentation" },
] as const;

export function DownloadNavbar({ release }: { release: ReleaseInfo }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-200 ease-instrument ${
        solid
          ? "bg-obsidian/94 backdrop-blur-md border-b border-obsidian-border"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-6">
        <Link
          href="/"
          className="inline-flex items-center shrink-0 rounded-sm"
          onClick={() => setMobileOpen(false)}
        >
          <BrandLogo inverted />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-8"
        >
          {DOWNLOAD_NAV_LINKS.map((link) =>
            link.href.startsWith("#") ? (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 ease-instrument whitespace-nowrap ${
                  link.href === "#download"
                    ? "text-ink-light font-semibold"
                    : "text-ink-light-muted hover:text-ink-light"
                }`}
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink-light-muted hover:text-ink-light transition-colors duration-200 ease-instrument whitespace-nowrap"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden lg:flex items-center shrink-0">
          <a
            href={release.downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-emerald-signal text-obsidian px-5 py-2 text-sm font-semibold hover:bg-emerald-signal-hover transition-[background-color,transform] duration-200 ease-instrument whitespace-nowrap"
          >
            Get APK
          </a>
        </div>

        <button
          type="button"
          aria-label={
            mobileOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-ink-light hover:bg-obsidian-raised transition-colors duration-200 ease-instrument"
        >
          {mobileOpen ? (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden bg-obsidian border-t border-obsidian-border px-6 py-5 flex flex-col gap-1"
        >
          {DOWNLOAD_NAV_LINKS.map((link) =>
            link.href.startsWith("#") ? (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-body font-medium text-ink-light-muted hover:text-ink-light transition-colors duration-200 ease-instrument"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 text-body font-medium text-ink-light-muted hover:text-ink-light transition-colors duration-200 ease-instrument"
              >
                {link.label}
              </Link>
            )
          )}
          <div className="pt-4 mt-2 border-t border-obsidian-border">
            <a
              href={release.downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex w-full items-center justify-center rounded-full bg-emerald-signal text-obsidian px-5 py-3 text-sm font-semibold hover:bg-emerald-signal-hover transition-colors duration-200 ease-instrument"
            >
              Get APK
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
