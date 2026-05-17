"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Target, Activity } from "lucide-react";

interface StatItem {
  label: string;
  value: string;
  change?: string;
  positive?: boolean;
  icon: React.ElementType;
}

const STATS: StatItem[] = [
  { label: "Signals Today",     value: "24",    change: "+8 vs yesterday", positive: true,  icon: Activity },
  { label: "Win Rate (30d)",    value: "91.4%", change: "+2.1%",           positive: true,  icon: Target },
  { label: "Long Signals",      value: "14",    icon: TrendingUp },
  { label: "Short Signals",     value: "10",    icon: TrendingDown },
];

export function StatsOverview() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {STATS.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: i * 0.07 }}
            className="flex flex-col gap-3 p-4 rounded-xl border border-border bg-bg-elevated"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs text-text-muted font-mono">{stat.label}</span>
              <Icon size={13} className="text-text-muted" />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-xl font-display font-bold text-text-primary">{stat.value}</span>
              {stat.change && (
                <span className={`text-2xs font-mono ${stat.positive ? "text-accent-green" : "text-accent-red"}`}>
                  {stat.change}
                </span>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
