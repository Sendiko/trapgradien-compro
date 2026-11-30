import type { Metadata } from "next";
import { DocsSection } from "@/components/download/DocsSection";
import { DownloadFooter } from "@/components/download/DownloadFooter";
import { DownloadHeroSection } from "@/components/download/DownloadHeroSection";
import { DownloadNavbar } from "@/components/download/DownloadNavbar";
import { DownloadReleaseSection } from "@/components/download/DownloadReleaseSection";
import { FaqSection } from "@/components/download/FaqSection";
import { InstallStepsSection } from "@/components/download/InstallStepsSection";

export const metadata: Metadata = {
  title: "Download TrapGradien — Real-Time Air Quality & IoT Telemetry",
  description:
    "Download the verified TrapGradien Android APK (v1.0.0) to monitor your air quality in real time, anywhere.",
};

export default function DownloadPage() {
  return (
    <div
      className="min-h-[1024px] flex flex-col bg-surface text-on-surface"
      data-stitch-vh="min-h-[1024px]===min-h-screen"
    >
      <DownloadNavbar />
      <main className="flex-1">
        <DownloadHeroSection />
        <DownloadReleaseSection />
        <InstallStepsSection />
        <DocsSection />
        <FaqSection />
      </main>
      <DownloadFooter />
    </div>
  );
}
