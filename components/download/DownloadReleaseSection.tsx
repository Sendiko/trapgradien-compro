import { Reveal } from "@/components/Reveal";

const STORE_CHANNELS = [
  {
    platform: "Google Play",
    target: "Android phones and tablets",
    status: "In store review",
  },
  {
    platform: "Apple App Store",
    target: "iOS and iPadOS",
    status: "In store review",
  },
] as const;

export function DownloadReleaseSection() {
  return (
    <section className="py-12 border-b border-hairline bg-alabaster">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {STORE_CHANNELS.map((channel, idx) => (
            <Reveal
              key={channel.platform}
              delay={idx * 100}
              className="flex items-baseline justify-between gap-6 border-b border-hairline pb-5 md:border-b-0 md:pb-0"
            >
              <div className="flex flex-col gap-1">
                <h2 className="font-display text-body font-semibold text-ink">
                  {channel.platform}
                </h2>
                <p className="text-sm text-ink-muted">{channel.target}</p>
              </div>
              <span className="text-sm font-medium text-emerald shrink-0">
                {channel.status}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
