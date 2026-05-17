"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { createCheckoutSession } from "@/services/stripe";
import type { BillingPeriod } from "@/config/plans";
import type { ApiResponse } from "@/types";

const PRICE_MAP: Record<string, string | undefined> = {
  "starter-monthly":  process.env.STRIPE_PRICE_STARTER_MONTHLY,
  "starter-yearly":   process.env.STRIPE_PRICE_STARTER_YEARLY,
  "pro-monthly":      process.env.STRIPE_PRICE_PRO_MONTHLY,
  "pro-yearly":       process.env.STRIPE_PRICE_PRO_YEARLY,
  "lifetime-lifetime": process.env.STRIPE_PRICE_LIFETIME,
};

export async function startCheckout(planId: string, billing: BillingPeriod): Promise<ApiResponse> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return { success: false, error: "Not authenticated" };

  const key = `${planId}-${billing}`;
  const priceId = PRICE_MAP[key];
  if (!priceId) return { success: false, error: "Invalid plan selection" };

  const appUrl = process.env.NEXT_PUBLIC_APP_URL!;

  const url = await createCheckoutSession({
    userId:     session.user.id,
    email:      session.user.email,
    priceId,
    successUrl: `${appUrl}/dashboard?checkout=success`,
    cancelUrl:  `${appUrl}/pricing`,
  });

  redirect(url);
}

export async function createCustomerPortalSession(): Promise<ApiResponse> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return { success: false, error: "Not authenticated" };

  // Retrieve customer portal URL from Stripe
  const { prisma } = await import("@/lib/prisma");
  const { stripe }  = await import("@/services/stripe");

  const sub = await prisma.subscription.findUnique({
    where: { userId: session.user.id },
  });

  if (!sub?.stripeCustomerId) {
    return { success: false, error: "No billing account found" };
  }

  const portalSession = await stripe.billingPortal.sessions.create({
    customer:   sub.stripeCustomerId,
    return_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/billing`,
  });

  redirect(portalSession.url);
}
