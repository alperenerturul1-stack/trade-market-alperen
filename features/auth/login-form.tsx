"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Loader2, AlertCircle } from "lucide-react";
import { signIn } from "@/lib/auth-client";
import { LoginSchema, type LoginInput } from "@/lib/validations/auth";
import { cn } from "@/lib/utils";

export function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({ resolver: zodResolver(LoginSchema) });

  async function onSubmit(data: LoginInput) {
    setServerError(null);
    const res = await signIn.email({
      email:    data.email,
      password: data.password,
    });

    if (res.error) {
      setServerError(res.error.message ?? "Invalid credentials");
      return;
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">

      {/* Server error */}
      {serverError && (
        <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-accent-red-glow border border-accent-red/20 text-xs text-accent-red">
          <AlertCircle size={13} className="shrink-0" />
          {serverError}
        </div>
      )}

      {/* Email */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-medium text-text-secondary" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          className={cn(
            "w-full px-3 py-2.5 rounded-lg bg-bg-overlay border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-green/50 transition-colors",
            errors.email ? "border-accent-red/50" : "border-border"
          )}
          {...register("email")}
        />
        {errors.email && (
          <span className="text-2xs text-accent-red">{errors.email.message}</span>
        )}
      </div>

      {/* Password */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <label className="text-xs font-medium text-text-secondary" htmlFor="password">
            Password
          </label>
          <Link
            href="/forgot-password"
            className="text-2xs text-accent-green hover:underline underline-offset-2"
          >
            Forgot password?
          </Link>
        </div>
        <div className="relative">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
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
        {errors.password && (
          <span className="text-2xs text-accent-red">{errors.password.message}</span>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-accent-green text-bg-base text-sm font-semibold hover:bg-accent-green-dim transition-colors disabled:opacity-60 disabled:cursor-not-allowed mt-1"
      >
        {isSubmitting ? <Loader2 size={15} className="animate-spin" /> : "Sign in"}
      </button>

      <p className="text-center text-xs text-text-muted">
        No account?{" "}
        <Link href="/register" className="text-accent-green hover:underline underline-offset-2">
          Create one free
        </Link>
      </p>
    </form>
  );
}
