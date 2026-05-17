import { HeroSection } from "@/features/hero";
import { SignalTicker } from "@/features/signals";
import { FeaturesSection } from "@/features/features";
import { PricingSection } from "@/features/pricing";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SignalTicker />
      <FeaturesSection />
      <PricingSection />
    </>
  );
}
