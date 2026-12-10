import { AirWorkbenchSection } from "@/components/AirWorkbenchSection";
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
    <div className="min-h-screen flex flex-col bg-stone text-ink">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AirWorkbenchSection />
        <DevicesSection />
        <FeaturesSection />
        <ScreenshotsSection />
        <HowItWorksSection />
        <TeamSection />
      </main>
      <Footer />
    </div>
  );
}
