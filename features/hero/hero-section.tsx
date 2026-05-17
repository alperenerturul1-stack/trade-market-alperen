"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play, Shield, Zap, BarChart2 } from "lucide-react";
import Link from "next/link";
import { HeroBackground } from "./hero-background";
import { ChartMockup } from "./chart-mockup";
import { ModeSwitcher, type ChartMode } from "./mode-switcher";

const STATS = [
  { label: "Active Traders", value: "12,400+", icon: BarChart2 },
  { label: "Signal Accuracy", value: "94.2%",  icon: Zap },
  { label: "Uptime",          value: "99.97%", icon: Shield },
];

export function HeroSection() {
  const [mode, setMode] = useState<ChartMode>("trend");

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-bg-base">
      {/* Animated background */}
      <HeroBackground />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── Left: copy ─────────────────────────────────────── */}
          <div className="flex flex-col gap-6 max-w-xl">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium font-mono border border-accent-green/20 bg-accent-green-glow text-accent-green">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-green" />
                </span>
                LIVE SIGNALS ACTIVE · 1,240 ALERTS TODAY
              </span>
            </motion.div>

            {/* Heading */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="flex flex-col gap-2"
            >
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-display font-semibold leading-[1.08] tracking-tight text-text-primary">
                Trade Smarter
                <br />
                <span
                  className="inline-block"
                  style={{
                    background: "linear-gradient(135deg, #00E676 0%, #7000FF 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  With AI Precision
                </span>
              </h1>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base text-text-secondary leading-relaxed"
            >
              Professional-grade signals powered by Smart Money Concepts, multi-timeframe
              confluence, and institutional order flow detection — built for serious traders.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3"
            >
              <Link
                href="/pricing"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent-green text-bg-base text-sm font-semibold transition-all duration-200 hover:bg-accent-green-dim hover:shadow-glow-green"
              >
                Get Started
                <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="#demo"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-text-secondary text-sm font-medium transition-colors duration-200 hover:text-text-primary hover:border-border-strong bg-bg-elevated/50"
              >
                <Play size={13} />
                Watch Demo
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap gap-6 pt-2 border-t border-border"
            >
              {STATS.map(({ label, value, icon: Icon }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55 + i * 0.08 }}
                  className="flex flex-col gap-0.5"
                >
                  <div className="flex items-center gap-1.5">
                    <Icon size={12} className="text-accent-green" />
                    <span className="text-sm font-display font-semibold text-text-primary">
                      {value}
                    </span>
                  </div>
                  <span className="text-xs text-text-muted">{label}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* ── Right: chart ────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="flex flex-col gap-4"
          >
            {/* Chart card */}
            <div className="relative rounded-xl border border-border bg-bg-elevated/60 overflow-hidden shadow-card">
              {/* Corner glow */}
              <div
                className="absolute -top-12 -right-12 w-40 h-40 rounded-full opacity-20 blur-3xl pointer-events-none"
                style={{ backgroundColor: "#00E676" }}
              />

              <div className="p-1">
                <ChartMockup mode={mode} />
              </div>
            </div>

            {/* Mode switcher below chart */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="px-1"
            >
              <ModeSwitcher active={mode} onChange={setMode} />
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
