"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, CreditCard, Bitcoin } from "lucide-react";
import { PLANS } from "@/config/plans";
import { BillingToggle } from "./billing-toggle";
import { PricingCard } from "./pricing-card";
import type { BillingPeriod } from "@/config/plans";

const TRUST_BADGES = [
  { icon: ShieldCheck, text: "30-day money back guarantee" },
  { icon: CreditCard,  text: "Stripe secured checkout" },
  { icon: Bitcoin,     text: "Crypto payments accepted" },
];

export function PricingSection() {
  const [billing, setBilling] = useState<BillingPeriod>("yearly");

  return (
    <section className="relative py-20 lg:py-28 bg-bg-base overflow-hidden" id="pricing">
      {/* Ambient glow */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent 10%, rgba(0,230,118,0.15) 50%, transparent 90%)",
        }}
      />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,230,118,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center text-center gap-4 mb-10"
        >
          <span className="text-xs font-mono font-medium text-accent-green tracking-[0.15em] uppercase">
            Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-semibold text-text-primary max-w-lg leading-tight tracking-tight">
            Simple, transparent pricing
          </h2>
          <p className="text-sm text-text-secondary max-w-sm leading-relaxed">
            No hidden fees. Cancel anytime. All plans include a 7-day free trial.
          </p>
        </motion.div>

        {/* Billing toggle */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex justify-center mb-10"
        >
          <BillingToggle value={billing} onChange={setBilling} />
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 items-center">
          {PLANS.map((plan, i) => (
            <PricingCard key={plan.id} plan={plan} billing={billing} index={i} />
          ))}
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-6 mt-12"
        >
          {TRUST_BADGES.map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2 text-xs text-text-muted">
              <Icon size={13} className="text-text-muted/60" />
              <span>{text}</span>
            </div>
          ))}
        </motion.div>

        {/* FAQ teaser */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-xs text-text-muted mt-6"
        >
          Have questions?{" "}
          <a href="/contact" className="text-accent-green hover:underline underline-offset-2">
            Talk to us
          </a>{" "}
          or read the{" "}
          <a href="/docs/faq" className="text-accent-green hover:underline underline-offset-2">
            FAQ
          </a>
          .
        </motion.p>

      </div>
    </section>
  );
}
