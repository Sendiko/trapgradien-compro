import { Reveal } from "@/components/Reveal";
import type { ReleaseInfo } from "@/lib/github-release";

interface InstallStep {
  step: string;
  title: string;
  description: string;
}

export function InstallStepsSection({ release }: { release: ReleaseInfo }) {
  const installSteps: InstallStep[] = [
    {
      step: "Step 1",
      title: "Download and verify the APK",
      description: `Save ${release.apkName} from GitHub Releases and optionally compare its SHA-256 hash against the checksum above.`,
    },
    {
      step: "Step 2",
      title: "Approve Android package install",
      description:
        "Open the APK from your downloads folder and grant your browser or file manager permission to install the signed package.",
    },
    {
      step: "Step 3",
      title: "Scan your unit's QR code",
      description:
        "Launch TrapGradien and scan the serial label on a TG-S400 or AG-M120 unit to begin receiving live sensor telemetry.",
    },
  ];
  return (
    <section
      id="install-steps"
      className="scroll-mt-16 py-20 lg:py-24 bg-stone border-b border-hairline"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal className="max-w-2xl mb-14 flex flex-col gap-3">
          <h2 className="font-display text-heading text-ink text-balance">
            Install in three steps
          </h2>
          <p className="text-body text-ink-muted text-pretty">
            Direct sideload installation takes under two minutes on Android 10
            or newer.
          </p>
        </Reveal>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {installSteps.map((item, idx) => (
            <Reveal
              key={item.step}
              as="li"
              delay={idx * 100}
              className="border-t border-hairline-strong pt-6 flex flex-col gap-3"
            >
              <span className="text-sm font-semibold text-emerald tabular-nums">
                {item.step}
              </span>
              <h3 className="font-display text-body font-semibold text-ink">
                {item.title}
              </h3>
              <p className="text-body text-ink-muted">{item.description}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
