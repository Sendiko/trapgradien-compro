"use client";

import { useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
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
    question: "Which hardware units are supported in v1.0.0?",
    answer:
      "Version 1.0.0 supports both the TrapGradien TG-S400 (stationary) and the AirGradien AG-M120 (mobile) with unified cluster and alert controls.",
  },
];

export function FaqSection() {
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
    <section className="bg-surface-container-low border-t border-outline-variant">
      <div className="max-w-4xl mx-auto px-gutter-xl py-20">
        <div className="flex flex-col gap-3 mb-10">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
            Frequently asked questions
          </h2>
        </div>

        <div className="flex flex-col gap-4" id="faq-accordion">
          {FAQ_ITEMS.map((item, index) => {
            const isExpanded = Boolean(openIndices[index]);
            return (
              <div
                key={item.question}
                className="bg-surface-container rounded-md border border-outline-variant overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => toggleItem(index)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-surface transition-colors duration-state-change"
                >
                  <span className="font-title text-title-md text-on-surface">
                    {item.question}
                  </span>
                  <span
                    className="material-symbols-outlined text-headline-md text-primary shrink-0"
                    aria-hidden="true"
                  >
                    {isExpanded ? "expand_less" : "expand_more"}
                  </span>
                </button>
                {isExpanded && (
                  <div className="px-6 pb-5 pt-1">
                    <p className="font-body text-body-md text-on-surface-variant">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
