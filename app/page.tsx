import { DevicesSection } from "@/components/DevicesSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { Navbar } from "@/components/Navbar";
import { ScreenshotsSection } from "@/components/ScreenshotsSection";
import { TeamSection } from "@/components/TeamSection";

export default function Home() {
  return (
    <div
      className="min-h-[1024px] flex flex-col bg-surface text-on-surface"
      data-stitch-vh="min-h-[1024px]===min-h-screen"
    >
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <DevicesSection />
        <ScreenshotsSection />
        <TeamSection />
      </main>
      <Footer />
    </div>
  );
}
