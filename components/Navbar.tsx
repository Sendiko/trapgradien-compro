"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BrandLogo } from "./BrandLogo";

const NAV_LINKS = [
  { href: "#devices", label: "Hardware" },
  { href: "#features", label: "Capabilities" },
  { href: "#screenshots", label: "App views" },
  { href: "#how-it-works", label: "Setup" },
  { href: "#about", label: "Engineering" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,box-shadow] duration-200 ease-calm ${
        scrolled || mobileOpen
          ? "bg-surface/95 backdrop-blur-md border-b border-border shadow-[0_1px_12px_rgba(17,25,23,0.04)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-6">
        <a
          href="#"
          className="inline-flex items-center shrink-0 rounded-sm"
          onClick={() => setMobileOpen(false)}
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
              className="text-sm font-medium text-ink-muted hover:text-ink transition-colors duration-200 ease-calm whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center shrink-0">
          <Link
            href="/download"
            className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-5 py-2 text-sm font-semibold hover:bg-primary-hover transition-[background-color,transform] duration-200 ease-calm whitespace-nowrap"
          >
            Download app
          </Link>
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-ink hover:bg-surface-subtle transition-colors duration-200 ease-calm"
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
          className="lg:hidden bg-surface border-t border-border px-6 py-5 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 text-body font-medium text-ink-muted hover:text-ink transition-colors duration-200 ease-calm"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-4 mt-2 border-t border-border">
            <Link
              href="/download"
              onClick={() => setMobileOpen(false)}
              className="inline-flex w-full items-center justify-center rounded-full bg-primary text-on-primary px-5 py-3 text-sm font-semibold hover:bg-primary-hover transition-colors duration-200 ease-calm"
            >
              Download app
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
