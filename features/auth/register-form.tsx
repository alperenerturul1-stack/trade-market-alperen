"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Loader2, AlertCircle, CheckCircle } from "lucide-react";
import { signUp } from "@/lib/auth-client";
import { RegisterSchema, type RegisterInput } from "@/lib/validations/auth";
import { cn } from "@/lib/utils";

const PASSWORD_RULES = [
  { label: "At least 8 characters", test: (v: string) => v.length >= 8 },
  { label: "One uppercase letter",  test: (v: string) => /[A-Z]/.test(v) },
  { label: "One number",            test: (v: string) => /[0-9]/.test(v) },
];

export function RegisterForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({ resolver: zodResolver(RegisterSchema) });

  const passwordValue = watch("password", "");

  async function onSubmit(data: RegisterInput) {
    setServerError(null);
    const res = await signUp.email({
      email:    data.email,
      password: data.password,
      name:     data.name,
    });

    if (res.error) {
      setServerError(res.error.message ?? "Registration failed");
      return;
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">

      {serverError && (
        <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-accent-red-glow border border-accent-red/20 text-xs text-accent-red">
          <AlertCircle size={13} className="shrink-0" />
          {serverError}
        </div>
      )}

      {/* Name */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-text-secondary" htmlFor="name">
          Full name
        </label>
        <input
          id="name"
          type="text"
          autoComplete="name"
          placeholder="Alex Carter"
          className={cn(
            "w-full px-3 py-2.5 rounded-lg bg-bg-overlay border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-green/50 transition-colors",
            errors.name ? "border-accent-red/50" : "border-border"
          )}
          {...register("name")}
        />
        {errors.name && <span className="text-2xs text-accent-red">{errors.name.message}</span>}
      </div>

      {/* Email */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-text-secondary" htmlFor="reg-email">
          Email
        </label>
        <input
          id="reg-email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          className={cn(
            "w-full px-3 py-2.5 rounded-lg bg-bg-overlay border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-green/50 transition-colors",
            errors.email ? "border-accent-red/50" : "border-border"
          )}
          {...register("email")}
        />
        {errors.email && <span className="text-2xs text-accent-red">{errors.email.message}</span>}
      </div>

      {/* Password */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-text-secondary" htmlFor="reg-password">
          Password
        </label>
        <div className="relative">
          <input
            id="reg-password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="••••••••"
            className={cn(
              "w-full px-3 py-2.5 pr-10 rounded-lg bg-bg-overlay border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-green/50 transition-colors",
              errors.password ? "border-accent-red/50" : "border-border"
            )}
            {...register("password")}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary transition-colors"
          >
            {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
          </button>
        </div>

        {/* Password strength rules */}
        {passwordValue.length > 0 && (
          <div className="flex flex-col gap-1 mt-1">
            {PASSWORD_RULES.map((rule) => {
              const passed = rule.test(passwordValue);
              return (
                <div key={rule.label} className="flex items-center gap-1.5">
                  <CheckCircle
                    size={11}
                    className={passed ? "text-accent-green" : "text-text-muted"}
                  />
                  <span className={cn("text-2xs", passed ? "text-accent-green" : "text-text-muted")}>
                    {rule.label}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Confirm password */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-text-secondary" htmlFor="confirm">
          Confirm password
        </label>
        <input
          id="confirm"
          type="password"
          autoComplete="new-password"
          placeholder="••••••••"
          className={cn(
            "w-full px-3 py-2.5 rounded-lg bg-bg-overlay border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-green/50 transition-colors",
            errors.confirmPassword ? "border-accent-red/50" : "border-border"
          )}
          {...register("confirmPassword")}
        />
        {errors.confirmPassword && (
          <span className="text-2xs text-accent-red">{errors.confirmPassword.message}</span>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-accent-green text-bg-base text-sm font-semibold hover:bg-accent-green-dim transition-colors disabled:opacity-60 disabled:cursor-not-allowed mt-1"
      >
        {isSubmitting ? <Loader2 size={15} className="animate-spin" /> : "Create account"}
      </button>

      <p className="text-center text-xs text-text-muted">
        Already have an account?{" "}
        <Link href="/login" className="text-accent-green hover:underline underline-offset-2">
          Sign in
        </Link>
      </p>
    </form>
  );
}
