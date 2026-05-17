export type SignalDirection = "LONG" | "SHORT";
export type SignalStrength = "STRONG" | "MEDIUM" | "WEAK";
export type SignalTimeframe = "1m" | "3m" | "5m" | "15m" | "1h" | "4h" | "1D";

export interface LiveSignal {
  id: string;
  pair: string;
  timeframe: SignalTimeframe;
  direction: SignalDirection;
  strength: SignalStrength;
  price: string;
  agoSeconds: number;
  strategy: string;
}

// Static seed — in production these stream from a WebSocket
export const SIGNALS: LiveSignal[] = [
  { id: "s1",  pair: "BTC/USDT",  timeframe: "5m",  direction: "LONG",  strength: "STRONG", price: "74,821",  agoSeconds: 3,  strategy: "SMC Break of Structure" },
  { id: "s2",  pair: "ETH/USDT",  timeframe: "15m", direction: "SHORT", strength: "STRONG", price: "3,842",   agoSeconds: 11, strategy: "Supply Zone Rejection" },
  { id: "s3",  pair: "SOL/USDT",  timeframe: "1h",  direction: "LONG",  strength: "MEDIUM", price: "184.60",  agoSeconds: 27, strategy: "EMA Confluence" },
  { id: "s4",  pair: "EURUSD",    timeframe: "4h",  direction: "LONG",  strength: "STRONG", price: "1.08421", agoSeconds: 42, strategy: "Order Block Tap" },
  { id: "s5",  pair: "XAUUSD",    timeframe: "1D",  direction: "SHORT", strength: "MEDIUM", price: "2,318",   agoSeconds: 58, strategy: "Daily Resistance" },
  { id: "s6",  pair: "AAPL",      timeframe: "1h",  direction: "LONG",  strength: "MEDIUM", price: "212.40",  agoSeconds: 74, strategy: "Premium Fair Value Gap" },
  { id: "s7",  pair: "GBPUSD",    timeframe: "15m", direction: "SHORT", strength: "STRONG", price: "1.27340", agoSeconds: 89, strategy: "Bearish BOS + CHoCH" },
  { id: "s8",  pair: "BNB/USDT",  timeframe: "5m",  direction: "LONG",  strength: "WEAK",   price: "618.20",  agoSeconds: 103, strategy: "Demand Zone Entry" },
  { id: "s9",  pair: "NVDA",      timeframe: "4h",  direction: "LONG",  strength: "STRONG", price: "924.80",  agoSeconds: 115, strategy: "Institutional Order Flow" },
  { id: "s10", pair: "USDJPY",    timeframe: "1h",  direction: "SHORT", strength: "MEDIUM", price: "153.42",  agoSeconds: 134, strategy: "Turtle Soup Trap" },
  { id: "s11", pair: "ARB/USDT",  timeframe: "15m", direction: "LONG",  strength: "MEDIUM", price: "1.0841",  agoSeconds: 148, strategy: "Smart Money Sweep" },
  { id: "s12", pair: "TSLA",      timeframe: "1D",  direction: "SHORT", strength: "WEAK",   price: "174.30",  agoSeconds: 170, strategy: "HTF Supply Mitigation" },
  { id: "s13", pair: "LINK/USDT", timeframe: "4h",  direction: "LONG",  strength: "STRONG", price: "18.420",  agoSeconds: 195, strategy: "Weekly Bullish OB" },
  { id: "s14", pair: "AUDUSD",    timeframe: "1h",  direction: "LONG",  strength: "MEDIUM", price: "0.65410", agoSeconds: 212, strategy: "ICT Killzone Entry" },
];

export function formatAgo(seconds: number): string {
  if (seconds < 60)  return `${seconds}s ago`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  return `${Math.floor(seconds / 3600)}h ago`;
}
