"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

type RevealTag = "div" | "article" | "li" | "figure";

interface RevealProps {
  children: ReactNode;
  as?: RevealTag;
  delay?: number;
  className?: string;
}

export function Reveal({
  children,
  as = "div",
  delay = 0,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      const frame = requestAnimationFrame(() => setRevealed(true));
      return () => cancelAnimationFrame(frame);
    }

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      const frame = requestAnimationFrame(() => setRevealed(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -48px 0px",
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const sharedProps = {
    "data-revealed": revealed ? "true" : "false",
    style: delay > 0 ? { transitionDelay: `${delay}ms` } : undefined,
    className: `reveal-element ${className}`.trim(),
  };

  if (as === "article") {
    return (
      <article
        ref={(el) => {
          ref.current = el;
        }}
        {...sharedProps}
      >
        {children}
      </article>
    );
  }

  if (as === "li") {
    return (
      <li
        ref={(el) => {
          ref.current = el;
        }}
        {...sharedProps}
      >
        {children}
      </li>
    );
  }

  if (as === "figure") {
    return (
      <figure
        ref={(el) => {
          ref.current = el;
        }}
        {...sharedProps}
      >
        {children}
      </figure>
    );
  }

  return (
    <div
      ref={(el) => {
        ref.current = el;
      }}
      {...sharedProps}
    >
      {children}
    </div>
  );
}
