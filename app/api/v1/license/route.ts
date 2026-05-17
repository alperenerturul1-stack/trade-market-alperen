import { NextRequest } from "next/server";
import { ok, err, checkRateLimit, getClientIp } from "@/lib/api";
import { verifyDesktopToken } from "@/services/license";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const ip = getClientIp(req);
  const allowed = await checkRateLimit(ip, "v1/license", 30, 60 * 1000);
  if (!allowed) return err("Rate limit exceeded", 429);

  const authHeader = req.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return err("Missing authorization token", 401);
  }

  const token = authHeader.slice(7);
  const payload = await verifyDesktopToken(token);
  if (!payload) return err("Invalid or expired token", 401);

  // Verify subscription still active
  const sub = await prisma.subscription.findUnique({
    where: { userId: payload.sub },
  });

  const isActive = sub && (
    sub.status === "ACTIVE" ||
    sub.status === "TRIALING" ||
    sub.status === "LIFETIME"
  );

  if (!isActive) return err("Subscription inactive", 403);

  // Update device last seen
  await prisma.device.updateMany({
    where: { id: payload.did },
    data: { lastSeenAt: new Date() },
  });

  return ok({
    valid:    true,
    plan:     sub!.planId,
    status:   sub!.status,
    expiresAt: sub!.currentPeriodEnd?.toISOString() ?? null,
  });
}
