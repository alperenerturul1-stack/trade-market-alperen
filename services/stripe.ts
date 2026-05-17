import Stripe from "stripe";
import { prisma } from "@/lib/prisma";
import type { SubscriptionStatus } from "@prisma/client";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-06-20",
  typescript: true,
});

// Map Stripe status → Prisma enum
const STATUS_MAP: Record<string, SubscriptionStatus> = {
  active:              "ACTIVE",
  trialing:            "TRIALING",
  past_due:            "PAST_DUE",
  canceled:            "CANCELED",
  incomplete:          "INCOMPLETE",
  incomplete_expired:  "CANCELED",
  unpaid:              "PAST_DUE",
  paused:              "CANCELED",
};

export async function syncSubscription(stripeSubscriptionId: string): Promise<void> {
  const stripeSub = await stripe.subscriptions.retrieve(stripeSubscriptionId, {
    expand: ["items.data.price"],
  });

  const customerId = stripeSub.customer as string;

  const dbSub = await prisma.subscription.findFirst({
    where: { stripeCustomerId: customerId },
  });

  if (!dbSub) {
    console.warn("[Stripe] No subscription found for customer:", customerId);
    return;
  }

  const status = STATUS_MAP[stripeSub.status] ?? "CANCELED";
  const item = stripeSub.items.data[0];
  const isLifetime = item?.price.id === process.env.STRIPE_PRICE_LIFETIME;

  await prisma.subscription.update({
    where: { id: dbSub.id },
    data: {
      status:              isLifetime ? "LIFETIME" : status,
      stripeSubscriptionId: stripeSub.id,
      stripePriceId:       item?.price.id,
      currentPeriodStart:  new Date(stripeSub.current_period_start * 1000),
      currentPeriodEnd:    new Date(stripeSub.current_period_end   * 1000),
      cancelAtPeriodEnd:   stripeSub.cancel_at_period_end,
      trialEndsAt:         stripeSub.trial_end
        ? new Date(stripeSub.trial_end * 1000)
        : null,
    },
  });
}

export async function createCheckoutSession({
  userId,
  email,
  priceId,
  successUrl,
  cancelUrl,
}: {
  userId:     string;
  email:      string;
  priceId:    string;
  successUrl: string;
  cancelUrl:  string;
}): Promise<string> {
  // Get or create Stripe customer
  let sub = await prisma.subscription.findUnique({ where: { userId } });
  let customerId = sub?.stripeCustomerId ?? undefined;

  if (!customerId) {
    const customer = await stripe.customers.create({ email, metadata: { userId } });
    customerId = customer.id;
  }

  const isLifetime = priceId === process.env.STRIPE_PRICE_LIFETIME;

  const session = await stripe.checkout.sessions.create({
    customer:   customerId,
    mode:       isLifetime ? "payment" : "subscription",
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: successUrl,
    cancel_url:  cancelUrl,
    metadata:   { userId },
    ...(isLifetime
      ? {}
      : {
          subscription_data: {
            trial_period_days: 7,
            metadata: { userId },
          },
        }),
  });

  // Store customerId if new
  if (!sub?.stripeCustomerId) {
    await prisma.subscription.upsert({
      where: { userId },
      create: {
        userId,
        planId: "STARTER",
        status: "TRIALING",
        stripeCustomerId: customerId,
      },
      update: { stripeCustomerId: customerId },
    });
  }

  return session.url!;
}
