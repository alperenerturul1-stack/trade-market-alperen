"use client";

import { motion } from "framer-motion";
import { CreditCard, ArrowUpRight, CalendarDays, Zap } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { SubscriptionStatus, PlanId } from "@/store/user-store";

interface SubscriptionCardProps {
  planId: PlanId;
  status: SubscriptionStatus;
  periodEnd: string | null;
}

const STATUS_CONFIG: Record<SubscriptionStatus, { label: string; color: string; bg: string }> = {
  active:    { label: "Active",    color: "#00E676", bg: "rgba(0,230,118,0.1)" },
  trialing:  { label: "Trial",     color: "#00B4D8", bg: "rgba(0,180,216,0.1)" },
  past_due:  { label: "Past Due",  color: "#FFB300", bg: "rgba(255,179,0,0.1)" },
  canceled:  { label: "Canceled",  color: "#FF3D00", bg: "rgba(255,61,0,0.1)" },
  none:      { label: "Free",      color: "#8B8FA8", bg: "rgba(139,143,168,0.1)" },
};

const PLAN_NAMES: Record<Exclude<PlanId, null>, string> = {
  starter:  "Starter",
  pro:      "Pro",
  lifetime: "Lifetime",
};

export function SubscriptionCard({ planId, status, periodEnd }: SubscriptionCardProps) {
  const cfg = STATUS_CONFIG[status];
  const planName = planId ? PLAN_NAMES[planId] : "Free";
  const expiry = periodEnd
    ? new Date(periodEnd).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative flex flex-col gap-5 p-5 rounded-xl border border-border bg-bg-elevated overflow-hidden"
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: `radial-gradient(ellipse 70% 60% at 10% -10%, ${cfg.bg}, transparent)` }}
      />

      <div className="relative z-10 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className="flex items-center justify-center w-9 h-9 rounded-lg border"
            style={{ background: cfg.bg, borderColor: `${cfg.color}30` }}
          >
            <CreditCard size={16} style={{ color: cfg.color }} />
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-xs text-text-muted font-mono">Current Plan</span>
            <span className="text-sm font-semibold text-text-primary font-display">{planName}</span>
          </div>
        </div>

        <span
          className="text-2xs font-mono font-bold px-2 py-1 rounded-full"
          style={{ color: cfg.color, background: cfg.bg }}
        >
          {cfg.label}
        </span>
      </div>

      {/* Expiry */}
      {expiry && planId !== "lifetime" && (
        <div className="relative z-10 flex items-center gap-2 text-xs text-text-secondary">
          <CalendarDays size={12} className="text-text-muted" />
          <span>Renews <span className="text-text-primary font-medium">{expiry}</span></span>
        </div>
      )}

      {planId === "lifetime" && (
        <div className="relative z-10 flex items-center gap-2 text-xs text-accent-purple">
          <Zap size={12} />
          <span>Lifetime access — never expires</span>
        </div>
      )}

      {/* Upgrade CTA */}
      {(!planId || planId === "starter") && (
        <Link
          href="/pricing"
          className="relative z-10 flex items-center justify-center gap-1.5 py-2 rounded-lg border border-accent-green/30 text-xs font-semibold text-accent-green bg-accent-green-glow hover:bg-accent-green/10 transition-colors duration-200"
        >
          Upgrade to Pro
          <ArrowUpRight size={12} />
        </Link>
      )}
    </motion.div>
  );
}
