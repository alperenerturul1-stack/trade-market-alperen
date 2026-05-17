import type { Metadata } from "next";
import { getContentList } from "@/lib/mdx";
import { ContentGrid } from "@/features/academy";

export const metadata: Metadata = {
  title: "Academy",
  description: "Free and premium education on Smart Money Concepts, multi-timeframe analysis, and professional trading strategies.",
};

export default function AcademyPage() {
  const items = getContentList("education");

  return (
    <div className="min-h-screen bg-bg-base">
      {/* Header */}
      <div className="relative border-b border-border bg-bg-elevated/30 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 70% 100% at 50% 0%, rgba(0,230,118,0.04), transparent)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex flex-col gap-3">
          <span className="text-xs font-mono text-accent-green tracking-[0.15em] uppercase">
            Education Academy
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-semibold text-text-primary tracking-tight">
            Learn to trade like institutions
          </h1>
          <p className="text-sm text-text-secondary max-w-lg leading-relaxed">
            Structured lessons on Smart Money Concepts, multi-timeframe analysis, risk management, and the psychology of consistent profitability.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <ContentGrid items={items} />
      </div>
    </div>
  );
}
