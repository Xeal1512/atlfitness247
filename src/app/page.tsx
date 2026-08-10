import { HeroSection } from "@/components/HeroSection";
import { StatsBar } from "@/components/StatsBar";
import { FeaturesSection } from "@/components/FeaturesSection";
import { DisciplinesSection } from "@/components/DisciplinesSection";
import { LocationsSection } from "@/components/LocationsSection";
import { PricingSection } from "@/components/PricingSection";
import { ContactSection } from "@/components/ContactSection";
import { FreePassSection } from "@/components/FreePassSection";

export default function Home() {
  return (
    <main className="flex-1 w-full flex flex-col">
      <HeroSection />
      <FreePassSection />
      <StatsBar />
      <FeaturesSection />
      <DisciplinesSection />
      <LocationsSection />
      <PricingSection />
      <ContactSection />
    </main>
  );
}
