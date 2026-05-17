import { NextResponse } from "next/server";
import type { ApiResponse } from "@/types";

export function ok<T>(data: T, status = 200): NextResponse {
  return NextResponse.json({ success: true, data } satisfies ApiResponse<T>, { status });
}

export function err(message: string, status = 400): NextResponse {
  return NextResponse.json({ success: false, error: message } satisfies ApiResponse, { status });
}

// Sliding window rate limiter using DB
export async function checkRateLimit(
  identifier: string,
  endpoint: string,
  maxRequests: number,
  windowMs: number
): Promise<boolean> {
  const { prisma } = await import("@/lib/prisma");
  const windowStart = new Date(Date.now() - windowMs);

  const existing = await prisma.rateLimit.findUnique({
    where: { identifier_endpoint: { identifier, endpoint } },
  });

  if (!existing || existing.windowStart < windowStart) {
    // New window — reset
    await prisma.rateLimit.upsert({
      where: { identifier_endpoint: { identifier, endpoint } },
      create: { identifier, endpoint, requests: 1, windowStart: new Date() },
      update: { requests: 1, windowStart: new Date() },
    });
    return true;
  }

  if (existing.requests >= maxRequests) return false;

  await prisma.rateLimit.update({
    where: { identifier_endpoint: { identifier, endpoint } },
    data: { requests: { increment: 1 } },
  });
  return true;
}

export function getClientIp(req: Request): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    "unknown"
  );
}
