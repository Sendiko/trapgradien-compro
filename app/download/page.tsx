import type { Metadata } from "next";
import { DocsSection } from "@/components/download/DocsSection";
import { DownloadFooter } from "@/components/download/DownloadFooter";
import { DownloadHeroSection } from "@/components/download/DownloadHeroSection";
import { DownloadNavbar } from "@/components/download/DownloadNavbar";
import { DownloadReleaseSection } from "@/components/download/DownloadReleaseSection";
import { FaqSection } from "@/components/download/FaqSection";
import { InstallStepsSection } from "@/components/download/InstallStepsSection";
import { getLatestRelease } from "@/lib/github-release";

export async function generateMetadata(): Promise<Metadata> {
  const release = await getLatestRelease();
  return {
    title: "Download TrapGradien: Android APK and Release Notes",
    description: `Download the verified TrapGradien Android APK (${release.version}) to monitor your air quality in real time, anywhere.`,
  };
}

export default async function DownloadPage() {
  const release = await getLatestRelease();

  return (
    <div className="min-h-screen flex flex-col bg-stone text-ink">
      <DownloadNavbar release={release} />
      <main className="flex-1">
        <DownloadHeroSection release={release} />
        <DownloadReleaseSection />
        <InstallStepsSection release={release} />
        <DocsSection release={release} />
        <FaqSection release={release} />
      </main>
      <DownloadFooter />
    </div>
  );
}
