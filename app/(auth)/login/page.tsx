import type { Metadata } from "next";
import { LoginForm } from "@/features/auth";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <div className="w-full max-w-sm flex flex-col gap-6">
      <div className="flex flex-col gap-1.5 text-center">
        <h1 className="text-xl font-display font-semibold text-text-primary tracking-tight">
          Welcome back
        </h1>
        <p className="text-xs text-text-muted">Sign in to your TradeMarket account</p>
      </div>

      <div className="glass rounded-2xl p-6">
        <LoginForm />
      </div>
    </div>
  );
}
