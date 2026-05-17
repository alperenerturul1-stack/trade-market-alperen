import { NextRequest, NextResponse } from "next/server";
import { stripe, syncSubscription } from "@/services/stripe";
import { prisma } from "@/lib/prisma";
import type Stripe from "stripe";

// Required: disable body parsing so we get raw bytes for signature verification
export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const body      = await req.text();
  const signature = req.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error("[Stripe Webhook] Signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  try {
    switch (event.type) {

      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        if (session.subscription) {
          await syncSubscription(session.subscription as string);
        }
        // One-time lifetime payment
        if (session.mode === "payment" && session.metadata?.userId) {
          await prisma.subscription.upsert({
            where:  { userId: session.metadata.userId },
            create: {
              userId: session.metadata.userId,
              planId: "LIFETIME",
              status: "LIFETIME",
              stripeCustomerId: session.customer as string,
            },
            update: {
              planId: "LIFETIME",
              status: "LIFETIME",
            },
          });
          // Generate license if not exists
          await prisma.license.upsert({
            where:  { userId: session.metadata.userId },
            create: { userId: session.metadata.userId, isActive: true, maxDevices: 3 },
            update: { isActive: true, maxDevices: 3 },
          });
        }
        break;
      }

      case "customer.subscription.updated":
      case "customer.subscription.deleted": {
        const sub = event.data.object as Stripe.Subscription;
        await syncSubscription(sub.id);
        break;
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice;
        if (invoice.subscription) {
          await syncSubscription(invoice.subscription as string);
        }
        break;
      }

      default:
        // Ignore unhandled events
        break;
    }

    return NextResponse.json({ received: true });

  } catch (err) {
    console.error("[Stripe Webhook] Handler error:", err);
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 });
  }
}
