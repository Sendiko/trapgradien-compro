"use client";

import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import type { ReleaseInfo } from "@/lib/github-release";

interface FaqItem {
  question: string;
  answer: string;
}

export function FaqSection({ release }: { release: ReleaseInfo }) {
  const faqItems: FaqItem[] = [
    {
      question: "How do I verify the APK downloaded from GitHub Releases?",
      answer:
        "Every release includes a SHA-256 checksum published alongside the APK asset. Compare the checksum of your downloaded file against the release manifest before installing.",
    },
    {
      question: "When will Google Play and the App Store be available?",
      answer:
        "Both store listings are currently in final review. Direct GitHub Releases builds receive the exact same signed features and security updates ahead of store rollout.",
    },
    {
      question: "Can I monitor units locally without cloud connectivity?",
      answer:
        "Yes. TrapGradien pairs directly over Bluetooth Low Energy (BLE 5.0+) for local telemetry inspection even when Wi-Fi or cellular connectivity is unavailable.",
    },
    {
      question: `Which hardware units are supported in ${release.version}?`,
      answer: `Release ${release.version} supports both the TrapGradien TG-S400 stationary purifier and the AirGradien AG-M120 portable monitor with unified cluster and alert controls.`,
    },
  ];
  const [openIndices, setOpenIndices] = useState<Record<number, boolean>>({
    0: true,
  });

  const toggleItem = (index: number) => {
    setOpenIndices((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <section className="py-20 lg:py-24 bg-stone border-t border-hairline">
      <div className="max-w-4xl mx-auto px-6 lg:px-10">
        <Reveal className="mb-10 flex flex-col gap-3">
          <h2 className="font-display text-heading text-ink text-balance">
            Frequently asked questions
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <div
            className="divide-y divide-hairline border-y border-hairline"
            id="faq-accordion"
          >
            {faqItems.map((item, index) => {
              const isExpanded = Boolean(openIndices[index]);
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => toggleItem(index)}
                    className="w-full py-5 flex items-center justify-between gap-6 text-left text-ink hover:text-emerald transition-colors duration-200 ease-instrument"
                  >
                    <span className="font-display text-body font-semibold">
                      {item.question}
                    </span>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className={`shrink-0 text-emerald transition-transform duration-200 ease-instrument ${
                        isExpanded ? "rotate-180" : "rotate-0"
                      }`}
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                  {isExpanded && (
                    <div className="pb-6 pr-8">
                      <p className="text-body text-ink-muted max-w-[62ch]">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
