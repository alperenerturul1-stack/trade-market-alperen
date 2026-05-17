import { NextResponse } from "next/server";
import { buildOAuthUrl } from "@/services/discord";

// Initiates Discord OAuth flow — redirects user to Discord
export async function GET() {
  // In production: generate cryptographically random state tied to user session
  const state = crypto.randomUUID();

  const response = NextResponse.redirect(buildOAuthUrl(state));
  // Store state in httpOnly cookie to verify on callback
  response.cookies.set("discord_oauth_state", state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 10, // 10 min
    path: "/",
  });

  return response;
}
