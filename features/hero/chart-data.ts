export interface Candle {
  x: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface Signal {
  x: number;
  y: number;
  type: "long" | "short";
}

export interface Line {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  dash?: string;
  label?: string;
}

export interface Zone {
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  label?: string;
}

export interface ChartMode {
  signals: Signal[];
  lines: Line[];
  zones: Zone[];
}

// 28 candles, normalized to 0-100 price range
export const CANDLES: Candle[] = [
  { x: 0,  open: 42, high: 46, low: 40, close: 45, volume: 60 },
  { x: 1,  open: 45, high: 48, low: 43, close: 44, volume: 45 },
  { x: 2,  open: 44, high: 45, low: 39, close: 40, volume: 72 },
  { x: 3,  open: 40, high: 42, low: 36, close: 37, volume: 80 },
  { x: 4,  open: 37, high: 40, low: 35, close: 39, volume: 55 },
  { x: 5,  open: 39, high: 43, low: 38, close: 42, volume: 50 },
  { x: 6,  open: 42, high: 47, low: 41, close: 46, volume: 65 },
  { x: 7,  open: 46, high: 50, low: 45, close: 49, volume: 70 },
  { x: 8,  open: 49, high: 53, low: 47, close: 51, volume: 58 },
  { x: 9,  open: 51, high: 54, low: 49, close: 50, volume: 42 },
  { x: 10, open: 50, high: 52, low: 46, close: 47, volume: 55 },
  { x: 11, open: 47, high: 49, low: 44, close: 48, volume: 60 },
  { x: 12, open: 48, high: 55, low: 47, close: 54, volume: 85 },
  { x: 13, open: 54, high: 58, low: 53, close: 57, volume: 75 },
  { x: 14, open: 57, high: 61, low: 56, close: 60, volume: 68 },
  { x: 15, open: 60, high: 64, low: 59, close: 62, volume: 60 },
  { x: 16, open: 62, high: 65, low: 58, close: 59, volume: 78 },
  { x: 17, open: 59, high: 61, low: 55, close: 56, volume: 82 },
  { x: 18, open: 56, high: 59, low: 54, close: 58, volume: 65 },
  { x: 19, open: 58, high: 63, low: 57, close: 62, volume: 70 },
  { x: 20, open: 62, high: 67, low: 61, close: 66, volume: 75 },
  { x: 21, open: 66, high: 70, low: 65, close: 69, volume: 80 },
  { x: 22, open: 69, high: 73, low: 68, close: 71, volume: 72 },
  { x: 23, open: 71, high: 75, low: 70, close: 74, volume: 65 },
  { x: 24, open: 74, high: 76, low: 70, close: 71, volume: 60 },
  { x: 25, open: 71, high: 73, low: 67, close: 68, volume: 70 },
  { x: 26, open: 68, high: 72, low: 67, close: 71, volume: 58 },
  { x: 27, open: 71, high: 76, low: 70, close: 75, volume: 80 },
];

// EMA-like smooth line points (pre-computed for 28 candles)
const EMA_FAST = [43.5, 43.8, 42.6, 40.8, 40.1, 40.8, 42.6, 45.1, 47.2, 48.2,
                  47.7, 47.8, 50.3, 53.0, 56.0, 58.5, 58.8, 57.7, 57.8, 59.5,
                  62.0, 65.0, 67.5, 70.5, 70.7, 69.7, 70.2, 72.5];

const EMA_SLOW = [42.0, 42.5, 42.2, 41.5, 40.9, 40.9, 41.5, 43.0, 44.8, 45.9,
                  46.3, 46.5, 48.0, 50.0, 52.5, 54.8, 55.8, 56.0, 56.5, 57.8,
                  59.5, 61.5, 63.5, 66.0, 67.5, 67.8, 68.5, 70.0];

function emaToLine(vals: number[], color: string, dash?: string): Line[] {
  const lines: Line[] = [];
  for (let i = 0; i < vals.length - 1; i++) {
    lines.push({ x1: i, y1: vals[i], x2: i + 1, y2: vals[i + 1], color, dash });
  }
  return lines;
}

export const CHART_MODES: Record<string, ChartMode> = {
  trend: {
    signals: [
      { x: 5,  y: 38, type: "long" },
      { x: 12, y: 47, type: "long" },
      { x: 16, y: 65, type: "short" },
      { x: 19, y: 57, type: "long" },
    ],
    lines: [
      ...emaToLine(EMA_FAST, "#00E676"),
      ...emaToLine(EMA_SLOW, "#7000FF", "4 3"),
    ],
    zones: [],
  },

  scalping: {
    signals: [
      { x: 4,  y: 35, type: "long" },
      { x: 7,  y: 50, type: "short" },
      { x: 9,  y: 49, type: "short" },
      { x: 11, y: 44, type: "long" },
      { x: 13, y: 58, type: "short" },
      { x: 15, y: 64, type: "short" },
      { x: 18, y: 54, type: "long" },
      { x: 21, y: 70, type: "short" },
      { x: 25, y: 67, type: "long" },
      { x: 27, y: 75, type: "short" },
    ],
    lines: [
      { x1: 0, y1: 43.5, x2: 27, y2: 73, color: "#00E676", dash: "2 2" },
    ],
    zones: [],
  },

  sr: {
    signals: [
      { x: 6,  y: 41, type: "long" },
      { x: 15, y: 64, type: "short" },
      { x: 18, y: 54, type: "long" },
      { x: 24, y: 76, type: "short" },
    ],
    lines: [
      // Resistance lines
      { x1: 0, y1: 63, x2: 27, y2: 63, color: "#FF3D00", dash: "6 3", label: "Resistance" },
      { x1: 0, y1: 75, x2: 27, y2: 75, color: "#FF3D00", dash: "6 3", label: "Major R" },
      // Support lines
      { x1: 0, y1: 38, x2: 27, y2: 38, color: "#00E676", dash: "6 3", label: "Support" },
      { x1: 0, y1: 54, x2: 27, y2: 54, color: "#00E676", dash: "6 3", label: "Mid Support" },
    ],
    zones: [
      { x: 0,  y: 60, width: 28, height: 6,  color: "rgba(255,61,0,0.06)",    label: "Supply Zone" },
      { x: 0,  y: 35, width: 28, height: 6,  color: "rgba(0,230,118,0.06)",   label: "Demand Zone" },
      { x: 0,  y: 51, width: 28, height: 6,  color: "rgba(0,230,118,0.04)" },
    ],
  },
};
