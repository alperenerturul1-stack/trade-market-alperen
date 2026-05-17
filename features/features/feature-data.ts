export interface Feature {
  id: string;
  iconId: string;
  title: string;
  description: string;
  tags: string[];
  accentColor: string;
  glowColor: string;
  stats: { label: string; value: string }[];
}

export const FEATURES: Feature[] = [
  {
    id: "ai-signals",
    iconId: "BrainCircuit",
    title: "AI Signal Engine",
    description:
      "Machine-learning models trained on millions of historical setups detect high-probability entries with multi-factor confluence scoring.",
    tags: ["Neural Network", "Real-time", "94.2% Accuracy"],
    accentColor: "#00E676",
    glowColor: "rgba(0,230,118,0.12)",
    stats: [
      { label: "Signals/day", value: "1,200+" },
      { label: "Win rate",    value: "94.2%" },
    ],
  },
  {
    id: "smc",
    iconId: "Layers",
    title: "Smart Money Concepts",
    description:
      "Institutional-grade order block detection, fair value gaps, liquidity sweeps, and break of structure identification — automated.",
    tags: ["Order Blocks", "FVG", "Liquidity"],
    accentColor: "#7000FF",
    glowColor: "rgba(112,0,255,0.12)",
    stats: [
      { label: "OB zones/day", value: "340+" },
      { label: "Precision",    value: "91%" },
    ],
  },
  {
    id: "mtf",
    iconId: "GitBranch",
    title: "Multi-Timeframe Engine",
    description:
      "Signals confirmed across 3+ timeframes before triggering. Higher timeframe bias locks in, lower timeframe entry fires.",
    tags: ["HTF Bias", "LTF Entry", "Confluence"],
    accentColor: "#00B4D8",
    glowColor: "rgba(0,180,216,0.12)",
    stats: [
      { label: "Timeframes", value: "7" },
      { label: "Confluence",  value: "3-layer" },
    ],
  },
  {
    id: "risk",
    iconId: "ShieldAlert",
    title: "Risk Detection",
    description:
      "Real-time volatility monitoring, correlated position warnings, and dynamic stop-loss suggestions based on ATR and market structure.",
    tags: ["ATR Stops", "Correlation", "Volatility"],
    accentColor: "#FF3D00",
    glowColor: "rgba(255,61,0,0.10)",
    stats: [
      { label: "Risk metrics", value: "12" },
      { label: "Alert latency", value: "<200ms" },
    ],
  },
  {
    id: "backtest",
    iconId: "FlaskConical",
    title: "Backtesting Suite",
    description:
      "Test any strategy combination against 5 years of tick data. Monte Carlo simulations, drawdown analysis, and walk-forward testing included.",
    tags: ["5yr History", "Monte Carlo", "Walk-Forward"],
    accentColor: "#FFB300",
    glowColor: "rgba(255,179,0,0.10)",
    stats: [
      { label: "Data depth", value: "5 years" },
      { label: "Tick resolution", value: "1m" },
    ],
  },
];
