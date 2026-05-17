import { NextRequest } from "next/server";
import { z } from "zod";
import { ok, err, checkRateLimit, getClientIp } from "@/lib/api";
import { verifyLicense, signDesktopToken } from "@/services/license";
import { prisma } from "@/lib/prisma";

const AuthSchema = z.object({
  licenseKey:         z.string().min(1),
  deviceFingerprint:  z.string().min(1),
  deviceName:         z.string().max(80).optional(),
  platform:           z.string().max(30).optional(),
  appVersion:         z.string().max(20).optional(),
});

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);

  // 10 auth attempts per 15 min per IP
  const allowed = await checkRateLimit(ip, "v1/auth", 10, 15 * 60 * 1000);
  if (!allowed) {
    return err("Too many requests. Try again in 15 minutes.", 429);
  }

  const body = await req.json().catch(() => null);
  const parsed = AuthSchema.safeParse(body);
  if (!parsed.success) {
    return err("Invalid request payload", 400);
  }

  const { licenseKey, deviceFingerprint, deviceName, platform, appVersion } = parsed.data;

  const result = await verifyLicense(licenseKey);
  if (!result.valid) {
    return err(result.reason!, 403);
  }

  // Check device count
  if (result.activeDevices! >= result.maxDevices!) {
    // Allow if this device is already registered
    const existingDevice = await prisma.device.findUnique({
      where: { fingerprint: deviceFingerprint },
    });
    if (!existingDevice || existingDevice.userId !== result.userId) {
      return err(`Device limit reached (${result.maxDevices} devices max).`, 403);
    }
  }

  // Upsert device
  const device = await prisma.device.upsert({
    where: { fingerprint: deviceFingerprint },
    create: {
      userId:      result.userId!,
      fingerprint: deviceFingerprint,
      name:        deviceName,
      platform,
      appVersion,
      lastSeenAt:  new Date(),
    },
    update: {
      name:        deviceName ?? undefined,
      platform:    platform ?? undefined,
      appVersion:  appVersion ?? undefined,
      lastSeenAt:  new Date(),
    },
  });

  const token = await signDesktopToken({
    sub:  result.userId!,
    lid:  result.licenseId!,
    did:  device.id,
    plan: result.plan as string,
  });

  return ok({
    token,
    expiresIn: 86400, // 24h in seconds
    plan:      result.plan,
    deviceId:  device.id,
  });
}
