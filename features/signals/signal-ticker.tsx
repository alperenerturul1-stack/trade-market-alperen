"use client";

import { useRef, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { SIGNALS, formatAgo, type LiveSignal } from "./signal-data";

function SignalChip({ signal }: { signal: LiveSignal }) {
  const isLong = signal.direction === "LONG";
  const strengthOpacity =
    signal.strength === "STRONG" ? "opacity-100" :
    signal.strength === "MEDIUM" ? "opacity-75" : "opacity-50";

  return (
    <div className="flex items-center gap-2.5 px-4 py-0 shrink-0">
      {/* Pair + timeframe */}
      <span className="text-xs font-mono font-medium text-text-primary whitespace-nowrap">
        {signal.pair}
      </span>
      <span className="text-2xs font-mono text-text-muted">·</span>
      <span className="text-2xs font-mono text-text-muted">{signal.timeframe}</span>
      <span className="text-2xs font-mono text-text-muted">·</span>

      {/* Direction badge */}
      <span
        className={cn(
          "text-2xs font-mono font-bold tracking-wider px-1.5 py-0.5 rounded",
          strengthOpacity,
          isLong
            ? "bg-accent-green-glow text-accent-green"
            : "bg-accent-red-glow text-accent-red"
        )}
      >
        {isLong ? "▲" : "▼"} {signal.direction}
      </span>

      {/* Strategy */}
      <span className="text-2xs font-mono text-text-muted whitespace-nowrap hidden sm:inline">
        {signal.strategy}
      </span>
      <span className="text-2xs font-mono text-text-muted">·</span>

      {/* Price */}
      <span className="text-2xs font-mono text-text-secondary whitespace-nowrap">
        {signal.price}
      </span>
      <span className="text-2xs font-mono text-text-muted">·</span>

      {/* Time */}
      <span className="text-2xs font-mono text-text-muted whitespace-nowrap">
        {formatAgo(signal.agoSeconds)}
      </span>

      {/* Separator */}
      <span className="ml-2 text-text-muted/30 font-mono text-xs select-none">|</span>
    </div>
  );
}

export function SignalTicker() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  // Duplicate list for seamless loop
  const doubled = [...SIGNALS, ...SIGNALS];

  // Dynamically compute duration based on content width
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const w = track.scrollWidth / 2; // half because doubled
    // ~80px per second — adjust to taste
    const duration = Math.max(w / 80, 20);
    track.style.setProperty("--ticker-duration", `${duration}s`);
  }, []);

  return (
    <div className="relative w-full overflow-hidden border-y border-border bg-bg-elevated/40 py-2.5">
      {/* Left fade */}
      <div
        className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
        style={{
          background: "linear-gradient(to right, var(--bg-elevated) 0%, transparent 100%)",
        }}
      />

      {/* Live indicator */}
      <div className="absolute left-3 top-1/2 -translate-y-1/2 z-20 flex items-center gap-1.5">
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-75" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent-green" />
        </span>
        <span className="text-2xs font-mono font-medium text-accent-green tracking-wider hidden sm:inline">
          LIVE
        </span>
      </div>

      {/* Scrolling track */}
      <div
        className="flex"
        style={{ paddingLeft: "4rem" }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          ref={trackRef}
          className="flex"
          style={{
            animation: `ticker var(--ticker-duration, 40s) linear infinite`,
            animationPlayState: paused ? "paused" : "running",
          }}
        >
          {doubled.map((signal, i) => (
            <SignalChip key={`${signal.id}-${i}`} signal={signal} />
          ))}
        </div>
      </div>

      {/* Right fade */}
      <div
        className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
        style={{
          background: "linear-gradient(to left, var(--bg-elevated) 0%, transparent 100%)",
        }}
      />
    </div>
  );
}
