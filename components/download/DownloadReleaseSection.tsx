const STORE_CHANNELS = [
  {
    platform: "Google Play",
    target: "Android phones & tablets",
    status: "In store review",
  },
  {
    platform: "Apple App Store",
    target: "iOS & iPadOS",
    status: "In store review",
  },
] as const;

export function DownloadReleaseSection() {
  return (
    <section className="max-w-7xl mx-auto px-gutter-xl pb-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {STORE_CHANNELS.map((channel) => (
          <div
            key={channel.platform}
            aria-disabled="true"
            className="bg-surface-container-low rounded-md border border-outline-variant p-5 flex items-center justify-between gap-4"
          >
            <div className="flex flex-col gap-1">
              <span className="font-title text-title-md text-on-surface-variant">
                {channel.platform}
              </span>
              <span className="font-body text-body-md text-on-surface-variant">
                {channel.target}
              </span>
            </div>
            <span className="font-mono text-mono-sm bg-surface-container text-on-surface-variant border border-outline-variant px-3 py-1 rounded-sm shrink-0">
              {channel.status}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
