export type BillingPeriod = "monthly" | "yearly" | "lifetime";

export interface PlanFeature {
  text: string;
  included: boolean;
  highlight?: boolean;
}

export interface Plan {
  id: string;
  name: string;
  badge?: string;
  description: string;
  price: Record<BillingPeriod, number | null>;
  priceNote: Record<BillingPeriod, string>;
  stripePriceEnvKey: Record<Exclude<BillingPeriod, "lifetime"> | "lifetime", string>;
  features: PlanFeature[];
  cta: string;
  featured: boolean;
  accentColor: string;
  glowColor: string;
}

export const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    description: "For traders getting started with systematic signals.",
    price: { monthly: 29, yearly: 19, lifetime: null },
    priceNote: {
      monthly: "per month",
      yearly: "per month, billed yearly",
      lifetime: "",
    },
    stripePriceEnvKey: {
      monthly: "STRIPE_PRICE_STARTER_MONTHLY",
      yearly: "STRIPE_PRICE_STARTER_YEARLY",
      lifetime: "",
    },
    features: [
      { text: "50 AI signals per day",        included: true },
      { text: "3 trading pairs",              included: true },
      { text: "5m & 15m timeframes",          included: true },
      { text: "Basic signal dashboard",       included: true },
      { text: "Email alerts",                 included: true },
      { text: "Smart Money Concepts",         included: false },
      { text: "Multi-timeframe confluence",   included: false },
      { text: "Backtesting suite",            included: false },
      { text: "Discord role access",          included: false },
      { text: "Desktop app license",          included: false },
    ],
    cta: "Get Started",
    featured: false,
    accentColor: "#8B8FA8",
    glowColor: "rgba(139,143,168,0.08)",
  },
  {
    id: "pro",
    name: "Pro",
    badge: "Most Popular",
    description: "Full platform access for active traders.",
    price: { monthly: 79, yearly: 49, lifetime: null },
    priceNote: {
      monthly: "per month",
      yearly: "per month, billed yearly",
      lifetime: "",
    },
    stripePriceEnvKey: {
      monthly: "STRIPE_PRICE_PRO_MONTHLY",
      yearly: "STRIPE_PRICE_PRO_YEARLY",
      lifetime: "",
    },
    features: [
      { text: "Unlimited AI signals",         included: true,  highlight: true },
      { text: "All trading pairs",            included: true },
      { text: "All timeframes (1m – 1D)",     included: true },
      { text: "Smart Money Concepts engine",  included: true,  highlight: true },
      { text: "Multi-timeframe confluence",   included: true },
      { text: "Risk detection alerts",        included: true },
      { text: "Discord Pro role",             included: true },
      { text: "Telegram & webhook alerts",    included: true },
      { text: "Backtesting suite",            included: false },
      { text: "Desktop app license",          included: false },
    ],
    cta: "Start Free Trial",
    featured: true,
    accentColor: "#00E676",
    glowColor: "rgba(0,230,118,0.12)",
  },
  {
    id: "lifetime",
    name: "Lifetime",
    badge: "Best Value",
    description: "One-time payment. All features, forever.",
    price: { monthly: null, yearly: null, lifetime: 599 },
    priceNote: {
      monthly: "",
      yearly: "",
      lifetime: "one-time payment",
    },
    stripePriceEnvKey: {
      monthly: "",
      yearly: "",
      lifetime: "STRIPE_PRICE_LIFETIME",
    },
    features: [
      { text: "Everything in Pro",            included: true,  highlight: true },
      { text: "Backtesting suite",            included: true,  highlight: true },
      { text: "Desktop app license (C#)",     included: true,  highlight: true },
      { text: "Lifetime updates",             included: true },
      { text: "Priority Discord channel",     included: true },
      { text: "Early access to new features", included: true },
      { text: "1-on-1 onboarding call",       included: true },
      { text: "API access",                   included: true },
      { text: "Custom indicator requests",    included: true },
      { text: "White-glove support",          included: true },
    ],
    cta: "Get Lifetime Access",
    featured: false,
    accentColor: "#7000FF",
    glowColor: "rgba(112,0,255,0.10)",
  },
];
