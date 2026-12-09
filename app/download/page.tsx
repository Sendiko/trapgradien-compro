import type { Metadata } from "next";
import { DocsSection } from "@/components/download/DocsSection";
import { DownloadFooter } from "@/components/download/DownloadFooter";
import { DownloadHeroSection } from "@/components/download/DownloadHeroSection";
import { DownloadNavbar } from "@/components/download/DownloadNavbar";
import { DownloadReleaseSection } from "@/components/download/DownloadReleaseSection";
import { FaqSection } from "@/components/download/FaqSection";
import { InstallStepsSection } from "@/components/download/InstallStepsSection";

export const metadata: Metadata = {
  title: "Download TrapGradien: Android APK and Release Notes",
  description:
    "Download the verified TrapGradien Android APK (v1.0.0) to monitor your air quality in real time, anywhere.",
};

export default function DownloadPage() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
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
