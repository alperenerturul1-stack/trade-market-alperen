"use server";

import { prisma } from "@/lib/prisma";
import type { ApiResponse } from "@/types";

export async function disconnectDiscord(userId: string): Promise<ApiResponse> {
  try {
    await prisma.discordConnection.delete({ where: { userId } });
    return { success: true, message: "Discord disconnected" };
  } catch {
    return { success: false, error: "Failed to disconnect Discord" };
  }
}
