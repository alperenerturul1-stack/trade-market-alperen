"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Check, X, ArrowRight, Loader2 } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { Plan, BillingPeriod } from "@/config/plans";

interface PricingCardProps {
  plan: Plan;
  billing: BillingPeriod;
  index: number;
}

function PriceDisplay({ plan, billing }: { plan: Plan; billing: BillingPeriod }) {
  const isLifetimePlan = plan.id === "lifetime";
  // Lifetime plan always shows lifetime price regardless of toggle
  const effectiveBilling = isLifetimePlan ? "lifetime" : billing === "lifetime" ? "monthly" : billing;
  const price = plan.price[effectiveBilling];
  const note  = plan.priceNote[effectiveBilling];

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-end gap-1.5">
        <AnimatePresence mode="wait">
          <motion.span
            key={`${plan.id}-${effectiveBilling}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="text-4xl font-display font-bold text-text-primary leading-none"
          >
            {price !== null ? `$${price}` : "—"}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="text-xs text-text-muted font-mono">{note}</span>
    </div>
  );
}

export function PricingCard({ plan, billing, index }: PricingCardProps) {
  const [loading, setLoading] = useState(false);

  async function handleCheckout() {
    setLoading(true);
    // Stripe checkout placeholder — replace with real Server Action / API call
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    // router.push(checkoutUrl) — wired after Stripe integration
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={cn(
        "relative flex flex-col rounded-2xl border overflow-hidden transition-all duration-300",
        plan.featured
          ? "border-accent-green/40 bg-bg-elevated scale-[1.02] shadow-glow-green"
          : "border-border bg-bg-elevated/50 hover:border-border-strong hover:bg-bg-elevated"
      )}
    >
      {/* Featured top glow band */}
      {plan.featured && (
        <div
          className="absolute top-0 inset-x-0 h-px"
          style={{
            background: `linear-gradient(to right, transparent, ${plan.accentColor}, transparent)`,
          }}
        />
      )}

      {/* Background radial */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: plan.featured
            ? `radial-gradient(ellipse 70% 40% at 50% -10%, ${plan.glowColor}, transparent)`
            : `radial-gradient(ellipse 60% 30% at 50% -5%, ${plan.glowColor}, transparent)`,
        }}
      />

      <div className="relative z-10 flex flex-col gap-6 p-6 lg:p-7 flex-1">

        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <span className="text-sm font-semibold font-display text-text-primary">
              {plan.name}
            </span>
            <p className="text-xs text-text-muted leading-relaxed">{plan.description}</p>
          </div>

          {plan.badge && (
            <span
              className="shrink-0 text-2xs font-mono font-bold px-2 py-1 rounded-full border whitespace-nowrap"
              style={{
                color: plan.accentColor,
                borderColor: `${plan.accentColor}35`,
                background: `${plan.accentColor}12`,
              }}
            >
              {plan.badge}
            </span>
          )}
        </div>

        {/* Price */}
        <PriceDisplay plan={plan} billing={billing} />

        {/* CTA */}
        <button
          onClick={handleCheckout}
          disabled={loading}
          className={cn(
            "group relative flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed",
            plan.featured
              ? "bg-accent-green text-bg-base hover:bg-accent-green-dim focus-visible:ring-accent-green"
              : "border border-border-strong text-text-primary hover:bg-bg-overlay hover:border-border-strong focus-visible:ring-white/30"
          )}
          style={
            !plan.featured
              ? { borderColor: `${plan.accentColor}30`, color: plan.accentColor }
              : {}
          }
        >
          {loading ? (
            <Loader2 size={15} className="animate-spin" />
          ) : (
            <>
              {plan.cta}
              <ArrowRight
                size={14}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </>
          )}
        </button>

        {/* Divider */}
        <div className="border-t border-border" />

        {/* Feature list */}
        <ul className="flex flex-col gap-2.5 flex-1">
          {plan.features.map((feature) => (
            <li
              key={feature.text}
              className={cn(
                "flex items-start gap-2.5 text-xs",
                feature.included ? "text-text-secondary" : "text-text-muted opacity-50"
              )}
            >
              <span className="mt-0.5 shrink-0">
                {feature.included ? (
                  <Check
                    size={13}
                    style={{ color: feature.highlight ? plan.accentColor : "#00E676" }}
                  />
                ) : (
                  <X size={13} className="text-text-muted" />
                )}
              </span>
              <span className={cn(feature.highlight && feature.included && "font-medium text-text-primary")}>
                {feature.text}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
