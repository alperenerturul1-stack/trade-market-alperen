import type { Metadata } from "next";
import { RegisterForm } from "@/features/auth";

export const metadata: Metadata = { title: "Create account" };

export default function RegisterPage() {
  return (
    <div className="w-full max-w-sm flex flex-col gap-6">
      <div className="flex flex-col gap-1.5 text-center">
        <h1 className="text-xl font-display font-semibold text-text-primary tracking-tight">
          Create your account
        </h1>
        <p className="text-xs text-text-muted">Start your 7-day free trial — no card required</p>
      </div>

      <div className="glass rounded-2xl p-6">
        <RegisterForm />
      </div>
    </div>
  );
}
