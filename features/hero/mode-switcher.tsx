"use client";

import { motion } from "framer-motion";
import { TrendingUp, Zap, Layers } from "lucide-react";
import { cn } from "@/lib/utils";

export type ChartMode = "trend" | "scalping" | "sr";

interface Mode {
  id: ChartMode;
  label: string;
  icon: React.ElementType;
  description: string;
  color: string;
}

const MODES: Mode[] = [
  {
    id: "trend",
    label: "Trend Mode",
    icon: TrendingUp,
    description: "EMA crossover signals",
    color: "#00E676",
  },
  {
    id: "scalping",
    label: "Scalping Mode",
    icon: Zap,
    description: "High-frequency entries",
    color: "#7000FF",
  },
  {
    id: "sr",
    label: "Support / Resistance",
    icon: Layers,
    description: "Key level detection",
    color: "#FF3D00",
  },
];

interface ModeSwitcherProps {
  active: ChartMode;
  onChange: (mode: ChartMode) => void;
}

export function ModeSwitcher({ active, onChange }: ModeSwitcherProps) {
  const activeMode = MODES.find((m) => m.id === active)!;

  return (
    <div className="flex flex-col gap-2 w-full">
      <div className="flex gap-2 flex-wrap">
        {MODES.map((mode) => {
          const Icon = mode.icon;
          const isActive = active === mode.id;

          return (
            <button
              key={mode.id}
              onClick={() => onChange(mode.id)}
              className={cn(
                "relative flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200",
                "border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
                isActive
                  ? "text-bg-base border-transparent"
                  : "text-text-secondary border-border hover:text-text-primary hover:border-border-strong bg-bg-elevated"
              )}
              style={
                isActive
                  ? { backgroundColor: mode.color, borderColor: mode.color }
                  : {}
              }
            >
              {isActive && (
                <motion.span
                  layoutId="mode-glow"
                  className="absolute inset-0 rounded-lg opacity-30 blur-md"
                  style={{ backgroundColor: mode.color }}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                />
              )}
              <Icon size={14} className="relative z-10 shrink-0" />
              <span className="relative z-10 whitespace-nowrap">{mode.label}</span>
            </button>
          );
        })}
      </div>

      <motion.p
        key={active}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="text-xs text-text-muted font-mono pl-1"
        style={{ color: activeMode.color + "99" }}
      >
        ▸ {activeMode.description}
      </motion.p>
    </div>
  );
}
