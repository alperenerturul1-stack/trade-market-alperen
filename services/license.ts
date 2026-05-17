import { SignJWT, jwtVerify } from "jose";
import { prisma } from "@/lib/prisma";

const SECRET = new TextEncoder().encode(process.env.BETTER_AUTH_SECRET ?? "dev-secret-min-32-characters!!");

export interface DesktopTokenPayload {
  sub: string;       // userId
  lid: string;       // licenseId
  did: string;       // deviceId
  plan: string;
  iat: number;
  exp: number;
}

export async function signDesktopToken(payload: Omit<DesktopTokenPayload, "iat" | "exp">): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(SECRET);
}

export async function verifyDesktopToken(token: string): Promise<DesktopTokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, SECRET);
    return payload as unknown as DesktopTokenPayload;
  } catch {
    return null;
  }
}

export async function verifyLicense(licenseKey: string) {
  const license = await prisma.license.findUnique({
    where: { key: licenseKey },
    include: {
      user: {
        include: { subscription: true, devices: true },
      },
    },
  });

  if (!license || !license.isActive) {
    return { valid: false, reason: "License not found or inactive" };
  }

  if (license.expiresAt && license.expiresAt < new Date()) {
    return { valid: false, reason: "License expired" };
  }

  const sub = license.user.subscription;
  const isSubActive = sub && (
    sub.status === "ACTIVE" ||
    sub.status === "TRIALING" ||
    sub.status === "LIFETIME"
  );

  if (!isSubActive) {
    return { valid: false, reason: "No active subscription" };
  }

  return {
    valid: true,
    userId: license.userId,
    licenseId: license.id,
    plan: sub.planId,
    activeDevices: license.user.devices.filter((d) => d.status === "ACTIVE").length,
    maxDevices: license.maxDevices,
  };
}
