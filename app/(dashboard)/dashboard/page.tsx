import type { Metadata } from "next";
import { SubscriptionCard, DiscordConnect, StatsOverview } from "@/features/dashboard";

export const metadata: Metadata = { title: "Dashboard" };

// In production: fetch session + subscription from DB via Server Action / auth
async function getUserData() {
  return {
    name: "Alex Carter",
    email: "alex@example.com",
    planId: "pro" as const,
    subscriptionStatus: "active" as const,
    currentPeriodEnd: "2025-08-01T00:00:00Z",
    discord: null,
  };
}

export default async function DashboardPage() {
  const user = await getUserData();

  return (
    <div className="flex flex-col gap-8 p-6 max-w-5xl">

      {/* Page header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-display font-semibold text-text-primary tracking-tight">
          Welcome back, {user.name.split(" ")[0]}
        </h1>
        <p className="text-xs text-text-muted font-mono">{user.email}</p>
      </div>

      {/* Stats */}
      <section className="flex flex-col gap-3">
        <span className="text-xs font-mono font-semibold text-text-muted tracking-[0.1em] uppercase">
          Today's Activity
        </span>
        <StatsOverview />
      </section>

      {/* Account cards */}
      <section className="flex flex-col gap-3">
        <span className="text-xs font-mono font-semibold text-text-muted tracking-[0.1em] uppercase">
          Account
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SubscriptionCard
            planId={user.planId}
            status={user.subscriptionStatus}
            periodEnd={user.currentPeriodEnd}
          />
          <DiscordConnect connection={user.discord} />
        </div>
      </section>

      {/* Recent signals placeholder */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono font-semibold text-text-muted tracking-[0.1em] uppercase">
            Recent Signals
          </span>
          <a href="/dashboard/signals" className="text-xs text-accent-green hover:underline underline-offset-2">
            View all →
          </a>
        </div>
        <div className="flex flex-col divide-y divide-border rounded-xl border border-border bg-bg-elevated overflow-hidden">
          {[
            { pair: "BTC/USDT", tf: "5m",  dir: "LONG",  price: "74,821", ago: "3m ago" },
            { pair: "ETH/USDT", tf: "15m", dir: "SHORT", price: "3,842",  ago: "11m ago" },
            { pair: "EURUSD",   tf: "4h",  dir: "LONG",  price: "1.0842", ago: "28m ago" },
          ].map((s) => (
            <div key={s.pair + s.ago} className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-3">
                <span
                  className="text-2xs font-mono font-bold px-1.5 py-0.5 rounded"
                  style={
                    s.dir === "LONG"
                      ? { background: "rgba(0,230,118,0.1)", color: "#00E676" }
                      : { background: "rgba(255,61,0,0.1)", color: "#FF3D00" }
                  }
                >
                  {s.dir === "LONG" ? "▲" : "▼"} {s.dir}
                </span>
                <span className="text-xs font-mono text-text-primary">{s.pair}</span>
                <span className="text-2xs font-mono text-text-muted">{s.tf}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs font-mono text-text-secondary">{s.price}</span>
                <span className="text-2xs font-mono text-text-muted">{s.ago}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
