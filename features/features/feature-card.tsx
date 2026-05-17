"use client";

import { motion } from "framer-motion";
import { ArrowRight, BrainCircuit, Layers, GitBranch, ShieldAlert, FlaskConical } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Feature } from "./feature-data";

const ICON_MAP: Record<string, LucideIcon> = {
  BrainCircuit,
  Layers,
  GitBranch,
  ShieldAlert,
  FlaskConical,
};

interface FeatureCardProps {
  feature: Feature;
  index: number;
}

export function FeatureCard({ feature, index }: FeatureCardProps) {
  const Icon = ICON_MAP[feature.iconId] ?? BrainCircuit;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="group relative flex flex-col gap-5 p-6 rounded-xl border border-border bg-bg-elevated/50 overflow-hidden transition-all duration-300 hover:border-border-strong hover:bg-bg-elevated cursor-default"
      style={{
        // Glow bleeds in on hover via CSS custom property
        "--card-glow": feature.glowColor,
      } as React.CSSProperties}
    >
      {/* Hover glow layer */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-xl"
        style={{ background: `radial-gradient(ellipse 60% 60% at 30% 0%, ${feature.glowColor}, transparent)` }}
      />

      {/* Top line accent */}
      <div
        className="absolute top-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(to right, transparent, ${feature.accentColor}60, transparent)` }}
      />

      {/* Icon */}
      <div
        className="relative z-10 flex items-center justify-center w-10 h-10 rounded-lg border transition-colors duration-300"
        style={{
          background: `${feature.accentColor}14`,
          borderColor: `${feature.accentColor}28`,
        }}
      >
        <Icon
          size={18}
          style={{ color: feature.accentColor }}
          className="transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col gap-2 flex-1">
        <h3 className="text-sm font-semibold text-text-primary font-display">
          {feature.title}
        </h3>
        <p className="text-xs text-text-secondary leading-relaxed">
          {feature.description}
        </p>
      </div>

      {/* Stats */}
      <div className="relative z-10 flex gap-4 pt-3 border-t border-border">
        {feature.stats.map((stat) => (
          <div key={stat.label} className="flex flex-col gap-0.5">
            <span className="text-sm font-semibold font-display" style={{ color: feature.accentColor }}>
              {stat.value}
            </span>
            <span className="text-2xs font-mono text-text-muted">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* Tags */}
      <div className="relative z-10 flex flex-wrap gap-1.5">
        {feature.tags.map((tag) => (
          <span
            key={tag}
            className="text-2xs font-mono px-2 py-0.5 rounded border"
            style={{
              color: `${feature.accentColor}cc`,
              borderColor: `${feature.accentColor}22`,
              background: `${feature.accentColor}0a`,
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Arrow — appears on hover */}
      <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-1 group-hover:translate-x-0">
        <ArrowRight size={14} style={{ color: feature.accentColor }} />
      </div>
    </motion.div>
  );
}
