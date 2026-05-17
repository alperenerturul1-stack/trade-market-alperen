import type { Metadata } from "next";
import { PricingSection } from "@/features/pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Simple, transparent pricing. Start free, upgrade when ready.",
};

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-bg-base pt-6">
      <PricingSection />
    </div>
  );
}
