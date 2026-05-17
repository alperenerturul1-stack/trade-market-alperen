import { FadeIn } from "@/components/motion/fade-in";
import { FeatureCard } from "./feature-card";
import { FEATURES } from "./feature-data";

export function FeaturesSection() {
  return (
    <section className="relative py-20 lg:py-28 bg-bg-base" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <FadeIn className="flex flex-col items-center text-center gap-4 mb-14">
          <span className="text-xs font-mono font-medium text-accent-green tracking-[0.15em] uppercase">
            Platform Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-semibold text-text-primary max-w-xl leading-tight tracking-tight">
            Everything serious traders need
          </h2>
          <p className="text-sm text-text-secondary max-w-md leading-relaxed">
            Five specialized engines working in unison. Each independently powerful,
            destructive when combined.
          </p>
        </FadeIn>

        {/* Cards grid */}
        {/* Large card (first) + 2-col grid for the rest */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((feature, i) => (
            <div
              key={feature.id}
              className={
                // First card spans 2 columns on lg to create a featured layout
                i === 0 ? "lg:col-span-2" : ""
              }
            >
              <FeatureCard feature={feature} index={i} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
