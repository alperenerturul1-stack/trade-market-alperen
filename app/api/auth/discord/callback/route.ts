import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { exchangeCode, getDiscordUser, addToGuild, assignRole } from "@/services/discord";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL!;

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const code  = searchParams.get("code");
  const state = searchParams.get("state");
  const error = searchParams.get("error");

  // User denied OAuth
  if (error) {
    return NextResponse.redirect(`${APP_URL}/dashboard/discord?error=denied`);
  }

  if (!code || !state) {
    return NextResponse.redirect(`${APP_URL}/dashboard/discord?error=invalid`);
  }

  // Verify state matches cookie
  const cookieState = req.cookies.get("discord_oauth_state")?.value;
  if (!cookieState || cookieState !== state) {
    return NextResponse.redirect(`${APP_URL}/dashboard/discord?error=state_mismatch`);
  }

  try {
    // Exchange code for tokens
    const tokens = await exchangeCode(code);
    const discordUser = await getDiscordUser(tokens.access_token);

    // Get session user — in production: validate Better Auth session cookie
    // const session = await auth.api.getSession({ headers: req.headers })
    // if (!session) return NextResponse.redirect(`${APP_URL}/login`)
    // const userId = session.user.id
    const userId = "placeholder_user_id"; // replace with real session

    const tokenExpiresAt = new Date(Date.now() + tokens.expires_in * 1000);

    // Upsert Discord connection
    await prisma.discordConnection.upsert({
      where: { userId },
      create: {
        userId,
        discordId:     discordUser.id,
        username:      discordUser.username,
        discriminator: discordUser.discriminator,
        avatar:        discordUser.avatar ?? null,
        email:         discordUser.email,
        accessToken:   tokens.access_token,
        refreshToken:  tokens.refresh_token,
        tokenExpiresAt,
      },
      update: {
        discordId:     discordUser.id,
        username:      discordUser.username,
        discriminator: discordUser.discriminator,
        avatar:        discordUser.avatar ?? null,
        email:         discordUser.email,
        accessToken:   tokens.access_token,
        refreshToken:  tokens.refresh_token ?? undefined,
        tokenExpiresAt,
      },
    });

    // Add to Discord guild and assign role
    await addToGuild(tokens.access_token, discordUser.id);
    if (process.env.DISCORD_PRO_ROLE_ID) {
      await assignRole(discordUser.id, process.env.DISCORD_PRO_ROLE_ID);
    }

    const res = NextResponse.redirect(`${APP_URL}/dashboard/discord?success=true`);
    // Clear state cookie
    res.cookies.delete("discord_oauth_state");
    return res;

  } catch (err) {
    console.error("[Discord OAuth]", err);
    return NextResponse.redirect(`${APP_URL}/dashboard/discord?error=server_error`);
  }
}
