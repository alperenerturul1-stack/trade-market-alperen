"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { BillingPeriod } from "@/config/plans";

interface BillingToggleProps {
  value: BillingPeriod;
  onChange: (v: BillingPeriod) => void;
}

const OPTIONS: { id: BillingPeriod; label: string; saving?: string }[] = [
  { id: "monthly",  label: "Monthly" },
  { id: "yearly",   label: "Yearly",   saving: "Save 38%" },
  { id: "lifetime", label: "Lifetime", saving: "Best deal" },
];

export function BillingToggle({ value, onChange }: BillingToggleProps) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative flex p-1 rounded-lg bg-bg-elevated border border-border gap-0.5">
        {OPTIONS.map((opt) => {
          const isActive = value === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => onChange(opt.id)}
              className={cn(
                "relative px-4 py-1.5 rounded-md text-sm font-medium transition-colors duration-200 focus-visible:outline-none",
                isActive ? "text-bg-base" : "text-text-secondary hover:text-text-primary"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="billing-pill"
                  className="absolute inset-0 rounded-md bg-accent-green"
                  transition={{ type: "spring", bounce: 0.18, duration: 0.4 }}
                />
              )}
              <span className="relative z-10">{opt.label}</span>
            </button>
          );
        })}
      </div>

      {/* Saving badge */}
      <motion.div
        key={value}
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="h-5"
      >
        {OPTIONS.find((o) => o.id === value)?.saving && (
          <span className="text-xs font-mono text-accent-green bg-accent-green-glow border border-accent-green/20 px-2.5 py-0.5 rounded-full">
            {OPTIONS.find((o) => o.id === value)!.saving}
          </span>
        )}
      </motion.div>
    </div>
  );
}
