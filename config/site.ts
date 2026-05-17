export const siteConfig = {
  name: "TradeMarket",
  tagline: "Elite Trading Intelligence",
  description:
    "Professional-grade AI signals, Smart Money Concepts, and multi-timeframe analysis for serious traders.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "https://trademarket.io",
  ogImage: "/images/og.png",
  links: {
    twitter: "https://twitter.com/trademarketio",
    discord: "https://discord.gg/trademarket",
  },
  keywords: [
    "trading signals",
    "smart money concepts",
    "AI trading",
    "TradingView indicators",
    "forex signals",
    "crypto signals",
  ],
};

export type SiteConfig = typeof siteConfig;
