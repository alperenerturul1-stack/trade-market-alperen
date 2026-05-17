"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CANDLES, CHART_MODES, type Signal } from "./chart-data";

interface ChartMockupProps {
  mode: string;
}

// SVG coordinate helpers
const W = 560;
const H = 260;
const PAD = { top: 20, right: 16, bottom: 36, left: 40 };
const CHART_W = W - PAD.left - PAD.right;
const CHART_H = H - PAD.top - PAD.bottom;

const CANDLE_COUNT = CANDLES.length;
const SLOT_W = CHART_W / CANDLE_COUNT;
const BODY_W = SLOT_W * 0.55;

// Price range: 33–80 for display
const PRICE_MIN = 32;
const PRICE_MAX = 80;

function py(price: number) {
  return CHART_H - ((price - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * CHART_H;
}

function px(idx: number) {
  return idx * SLOT_W + SLOT_W / 2;
}

const PRICE_LABELS = [40, 50, 60, 70, 80];

function SignalArrow({ signal, delay }: { signal: Signal; delay: number }) {
  const x = PAD.left + px(signal.x);
  const y = PAD.top + py(signal.y);
  const isLong = signal.type === "long";
  const color = isLong ? "#00E676" : "#FF3D00";
  const arrowY = isLong ? y + 14 : y - 14;
  const points = isLong
    ? `${x},${arrowY - 10} ${x - 7},${arrowY + 2} ${x + 7},${arrowY + 2}`
    : `${x},${arrowY + 10} ${x - 7},${arrowY - 2} ${x + 7},${arrowY - 2}`;

  return (
    <motion.g
      key={`${signal.x}-${signal.type}`}
      initial={{ opacity: 0, scale: 0.5, y: isLong ? 8 : -8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.5 }}
      transition={{ duration: 0.35, delay, ease: "backOut" }}
    >
      <polygon points={points} fill={color} opacity={0.95} />
      <motion.circle
        cx={x}
        cy={arrowY + (isLong ? -5 : 5)}
        r={10}
        fill={color}
        opacity={0}
        animate={{ opacity: [0, 0.25, 0] }}
        transition={{ duration: 1.5, delay: delay + 0.3, repeat: Infinity, repeatDelay: 2 }}
      />
      <text
        x={x + 10}
        y={arrowY + (isLong ? -2 : 4)}
        fill={color}
        fontSize="7"
        fontFamily="var(--font-jetbrains-mono)"
        fontWeight="500"
        opacity={0.85}
      >
        {isLong ? "LONG" : "SHORT"}
      </text>
    </motion.g>
  );
}

export function ChartMockup({ mode }: ChartMockupProps) {
  const chartMode = CHART_MODES[mode] ?? CHART_MODES.trend;

  return (
    <div className="relative w-full">
      {/* Top bar */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-border bg-bg-elevated/50 rounded-t-lg">
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-text-primary font-medium">BTC/USDT</span>
          <span className="text-xs font-mono text-text-muted">·</span>
          <span className="text-xs font-mono text-text-muted">5m</span>
          <span className="text-xs font-mono text-accent-green font-semibold">74,821.40</span>
          <span className="text-2xs font-mono text-accent-green">+2.14%</span>
        </div>
        <div className="flex items-center gap-1.5">
          {["MA", "EMA", "VOL"].map((ind) => (
            <span key={ind} className="text-2xs font-mono text-text-muted bg-bg-overlay px-1.5 py-0.5 rounded">
              {ind}
            </span>
          ))}
        </div>
      </div>

      {/* SVG Chart */}
      <div className="relative overflow-hidden rounded-b-lg bg-bg-elevated/30">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          className="block"
          style={{ aspectRatio: `${W}/${H}` }}
        >
          {/* Grid lines */}
          {PRICE_LABELS.map((price) => (
            <g key={price}>
              <line
                x1={PAD.left}
                y1={PAD.top + py(price)}
                x2={W - PAD.right}
                y2={PAD.top + py(price)}
                stroke="rgba(255,255,255,0.04)"
                strokeWidth={1}
              />
              <text
                x={PAD.left - 6}
                y={PAD.top + py(price) + 4}
                textAnchor="end"
                fill="rgba(255,255,255,0.2)"
                fontSize="8"
                fontFamily="var(--font-jetbrains-mono)"
              >
                {price}K
              </text>
            </g>
          ))}

          {/* Zones (S/R mode) */}
          <AnimatePresence>
            {chartMode.zones.map((zone, i) => (
              <motion.g
                key={`zone-${i}-${mode}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <rect
                  x={PAD.left}
                  y={PAD.top + py(zone.y + zone.height)}
                  width={CHART_W}
                  height={Math.abs(py(zone.y) - py(zone.y + zone.height))}
                  fill={zone.color}
                />
                {zone.label && (
                  <text
                    x={PAD.left + 6}
                    y={PAD.top + py(zone.y + zone.height / 2) + 3}
                    fill={zone.color.includes("FF3D00") ? "#FF3D00" : "#00E676"}
                    fontSize="7"
                    fontFamily="var(--font-jetbrains-mono)"
                    opacity={0.5}
                  >
                    {zone.label}
                  </text>
                )}
              </motion.g>
            ))}
          </AnimatePresence>

          {/* Candles */}
          {CANDLES.map((c, i) => {
            const cx = PAD.left + px(i);
            const isBull = c.close >= c.open;
            const color = isBull ? "#00E676" : "#FF3D00";
            const bodyTop = PAD.top + py(Math.max(c.open, c.close));
            const bodyBottom = PAD.top + py(Math.min(c.open, c.close));
            const bodyHeight = Math.max(bodyBottom - bodyTop, 1);

            return (
              <motion.g
                key={i}
                initial={{ opacity: 0, scaleY: 0 }}
                animate={{ opacity: 1, scaleY: 1 }}
                transition={{ duration: 0.4, delay: i * 0.018, ease: "easeOut" }}
                style={{ transformOrigin: `${cx}px ${PAD.top + py(c.low)}px` }}
              >
                {/* Wick */}
                <line
                  x1={cx} y1={PAD.top + py(c.high)}
                  x2={cx} y2={PAD.top + py(c.low)}
                  stroke={color}
                  strokeWidth={0.8}
                  opacity={0.6}
                />
                {/* Body */}
                <rect
                  x={cx - BODY_W / 2}
                  y={bodyTop}
                  width={BODY_W}
                  height={bodyHeight}
                  fill={isBull ? `rgba(0,230,118,${bodyHeight > 4 ? 0.25 : 0.15})` : `rgba(255,61,0,${bodyHeight > 4 ? 0.25 : 0.15})`}
                  stroke={color}
                  strokeWidth={0.8}
                  rx={0.5}
                />
              </motion.g>
            );
          })}

          {/* Volume bars */}
          {CANDLES.map((c, i) => {
            const isBull = c.close >= c.open;
            const barH = (c.volume / 100) * 24;
            const cx = PAD.left + px(i);

            return (
              <motion.rect
                key={`vol-${i}`}
                x={cx - BODY_W / 2}
                y={H - PAD.bottom + 2}
                width={BODY_W}
                height={barH * 0.5}
                fill={isBull ? "rgba(0,230,118,0.15)" : "rgba(255,61,0,0.12)"}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.3, delay: 0.5 + i * 0.015 }}
                style={{ transformOrigin: `${cx}px ${H - PAD.bottom + 2}px` }}
              />
            );
          })}

          {/* Overlay lines (EMA / SR / trend) */}
          <AnimatePresence mode="wait">
            <motion.g
              key={`lines-${mode}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              {chartMode.lines.map((line, i) => {
                const x1 = PAD.left + px(line.x1);
                const x2 = PAD.left + px(line.x2);
                const y1 = PAD.top + py(line.y1);
                const y2 = PAD.top + py(line.y2);
                const totalLen = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);

                return (
                  <motion.line
                    key={i}
                    x1={x1} y1={y1} x2={x2} y2={y2}
                    stroke={line.color}
                    strokeWidth={1.2}
                    strokeDasharray={line.dash ?? "none"}
                    opacity={0.75}
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.75 }}
                    transition={{ duration: 0.8, delay: i * 0.06, ease: "easeInOut" }}
                    style={{ pathLength: 1 }}
                    strokeDashoffset={0}
                  >
                    {line.label && (
                      <title>{line.label}</title>
                    )}
                  </motion.line>
                );
              })}
              {/* Line labels for S/R mode */}
              {chartMode.lines.filter(l => l.label).map((line, i) => (
                <motion.text
                  key={`lbl-${i}`}
                  x={W - PAD.right - 2}
                  y={PAD.top + py(line.y1) - 3}
                  textAnchor="end"
                  fill={line.color}
                  fontSize="7"
                  fontFamily="var(--font-jetbrains-mono)"
                  opacity={0.6}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.6 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  {line.label}
                </motion.text>
              ))}
            </motion.g>
          </AnimatePresence>

          {/* Signals (arrows) */}
          <AnimatePresence mode="wait">
            <motion.g key={`signals-${mode}`}>
              {chartMode.signals.map((signal, i) => (
                <SignalArrow key={i} signal={signal} delay={0.3 + i * 0.12} />
              ))}
            </motion.g>
          </AnimatePresence>

          {/* Latest price line */}
          <motion.line
            x1={PAD.left}
            y1={PAD.top + py(75)}
            x2={W - PAD.right}
            y2={PAD.top + py(75)}
            stroke="rgba(0,230,118,0.3)"
            strokeWidth={0.8}
            strokeDasharray="3 3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          />
          <motion.rect
            x={W - PAD.right}
            y={PAD.top + py(75) - 7}
            width={36}
            height={13}
            fill="#00E676"
            rx={2}
            initial={{ opacity: 0, x: W }}
            animate={{ opacity: 1, x: W - PAD.right }}
            transition={{ delay: 1.3, type: "spring", stiffness: 200 }}
          />
          <motion.text
            x={W - PAD.right + 18}
            y={PAD.top + py(75) + 4}
            textAnchor="middle"
            fill="#090A0F"
            fontSize="7"
            fontWeight="700"
            fontFamily="var(--font-jetbrains-mono)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
          >
            74.8K
          </motion.text>
        </svg>
      </div>
    </div>
  );
}
