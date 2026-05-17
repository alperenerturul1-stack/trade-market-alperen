import { NextRequest } from "next/server";
import { ok, err, checkRateLimit, getClientIp } from "@/lib/api";
import { verifyDesktopToken } from "@/services/license";
import { prisma } from "@/lib/prisma";

// GET /api/v1/device — check device status & registration
export async function GET(req: NextRequest) {
  const ip = getClientIp(req);
  const allowed = await checkRateLimit(ip, "v1/device", 20, 60 * 1000);
  if (!allowed) return err("Rate limit exceeded", 429);

  const authHeader = req.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) return err("Unauthorized", 401);

  const payload = await verifyDesktopToken(authHeader.slice(7));
  if (!payload) return err("Invalid token", 401);

  const device = await prisma.device.findUnique({
    where: { id: payload.did },
    select: {
      id:           true,
      name:         true,
      platform:     true,
      appVersion:   true,
      status:       true,
      registeredAt: true,
      lastSeenAt:   true,
    },
  });

  if (!device) return err("Device not found", 404);
  if (device.status === "REVOKED")    return err("Device has been revoked", 403);
  if (device.status === "SUSPENDED")  return err("Device is suspended", 403);

  return ok({ device });
}

// PATCH /api/v1/device — update device metadata (version bump, name change)
export async function PATCH(req: NextRequest) {
  const ip = getClientIp(req);
  const allowed = await checkRateLimit(ip, "v1/device/patch", 10, 60 * 1000);
  if (!allowed) return err("Rate limit exceeded", 429);

  const authHeader = req.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) return err("Unauthorized", 401);

  const payload = await verifyDesktopToken(authHeader.slice(7));
  if (!payload) return err("Invalid token", 401);

  const body = await req.json().catch(() => ({}));
  const { name, appVersion } = body as { name?: string; appVersion?: string };

  const device = await prisma.device.update({
    where: { id: payload.did },
    data: {
      name:       name       ?? undefined,
      appVersion: appVersion ?? undefined,
      lastSeenAt: new Date(),
    },
    select: { id: true, name: true, appVersion: true, status: true },
  });

  return ok({ device });
}
