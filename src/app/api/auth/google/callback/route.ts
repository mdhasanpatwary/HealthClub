import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { setSessionUser } from "@/lib/session";
import {
  exchangeGoogleCode,
  fetchGoogleUserInfo,
  createPendingGoogleToken,
  getGoogleRedirectUri,
  sanitizeOAuthRedirect,
} from "@/lib/googleAuth";
import { logger } from "@/lib/logger";

interface StatePayload {
  state: string;
  plan?: string;
  redirect?: string;
  from?: string;
}

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const code = searchParams.get("code");
  const stateParam = searchParams.get("state");
  const googleError = searchParams.get("error");

  const stateCookie = req.cookies.get("hc_oauth_state")?.value;
  let parsedState: StatePayload | null = null;

  if (stateCookie) {
    try {
      parsedState = JSON.parse(stateCookie) as StatePayload;
    } catch {
      parsedState = null;
    }
  }

  const fallbackOrigin = req.nextUrl.origin;
  const from = parsedState?.from === "register" ? "register" : "login";
  const errorRedirectBase = `${fallbackOrigin}/${from}`;

  // If user cancelled or Google reported an error
  if (googleError) {
    logger.warn(`[Google OAuth Callback] Google reported error: ${googleError}`);
    const res = NextResponse.redirect(`${errorRedirectBase}?error=google_cancelled`);
    res.cookies.delete("hc_oauth_state");
    return res;
  }

  // Verify CSRF state token
  if (!code || !stateParam || !parsedState || parsedState.state !== stateParam) {
    logger.warn("[Google OAuth Callback] State token mismatch or missing code.");
    const res = NextResponse.redirect(`${errorRedirectBase}?error=state_mismatch`);
    res.cookies.delete("hc_oauth_state");
    return res;
  }

  // Exchange code for tokens
  const redirectUri = getGoogleRedirectUri(req);
  const tokens = await exchangeGoogleCode(code, redirectUri);

  if (!tokens || !tokens.access_token) {
    logger.error("[Google OAuth Callback] Failed to exchange authorization code.");
    const res = NextResponse.redirect(`${errorRedirectBase}?error=token_exchange_failed`);
    res.cookies.delete("hc_oauth_state");
    return res;
  }

  // Fetch verified user profile
  const userInfo = await fetchGoogleUserInfo(tokens.access_token);
  if (!userInfo || !userInfo.email) {
    logger.error("[Google OAuth Callback] Unable to retrieve verified user info.");
    const res = NextResponse.redirect(`${errorRedirectBase}?error=user_info_failed`);
    res.cookies.delete("hc_oauth_state");
    return res;
  }

  // Reject unverified Google accounts to prevent pre-account takeover / hijacking
  if (!userInfo.email_verified) {
    logger.warn(`[Google OAuth Callback] Rejected unverified Google email: ${userInfo.email}`);
    const res = NextResponse.redirect(`${errorRedirectBase}?error=email_not_verified`);
    res.cookies.delete("hc_oauth_state");
    return res;
  }

  const normalizedEmail = userInfo.email.trim().toLowerCase();

  try {
    // 1. Guard against admin accounts attempting public member login
    const existingAdmin = await prisma.adminUser.findFirst({
      where: { email: { equals: normalizedEmail, mode: "insensitive" } },
      select: { id: true },
    });

    if (existingAdmin) {
      const res = NextResponse.redirect(`${fallbackOrigin}/login/admin?error=admin_account_google`);
      res.cookies.delete("hc_oauth_state");
      return res;
    }

    // 2. Check if a member with this email already exists
    const existingMember = await prisma.member.findFirst({
      where: { email: { equals: normalizedEmail, mode: "insensitive" } },
      select: {
        id: true,
        status: true,
        profilePictureUrl: true,
      },
    });

    if (existingMember) {
      if (existingMember.status === "suspended" || existingMember.status === "banned" || existingMember.status === "deleted") {
        logger.warn(`[Google OAuth Callback] Blocked login for ${existingMember.status} member: ${existingMember.id}`);
        const res = NextResponse.redirect(`${errorRedirectBase}?error=account_suspended`);
        res.cookies.delete("hc_oauth_state");
        return res;
      }

      // Existing member found -> Update login timestamps and optional photo
      await prisma.member.update({
        where: { id: existingMember.id },
        data: {
          lastLoginAt: new Date(),
          lastActiveAt: new Date(),
          loginCount: { increment: 1 },
          lastLoginMethod: "google",
          authProvider: "google",
          ...(!existingMember.profilePictureUrl && userInfo.picture
            ? { profilePictureUrl: userInfo.picture }
            : {}),
        },
      });

      // Establish session cookie
      await setSessionUser(existingMember.id, "user");

      const safeRedirect = sanitizeOAuthRedirect(parsedState?.redirect, "/dashboard");
      const finalUrl = new URL(safeRedirect, fallbackOrigin);
      finalUrl.searchParams.set("auth", "google_success");

      const res = NextResponse.redirect(finalUrl);
      res.cookies.delete("hc_oauth_state");
      return res;
    }

    // 3. New Member (First-time Google signup):
    // Since `phone` is required and unique in Member model, create a signed pending token
    // and route user to /register/google-complete to provide their phone number.
    const pendingToken = await createPendingGoogleToken({
      email: normalizedEmail,
      name: userInfo.name || "",
      picture: userInfo.picture,
      googleId: userInfo.sub,
      plan: parsedState?.plan === "premium" ? "premium" : "free",
    });

    const completeUrl = new URL("/register/google-complete", fallbackOrigin);
    if (parsedState?.plan === "premium") {
      completeUrl.searchParams.set("plan", "premium");
    }

    const res = NextResponse.redirect(completeUrl);
    res.cookies.delete("hc_oauth_state");

    // Store signed pending token in a secure HttpOnly cookie (15 mins expiration)
    res.cookies.set("hc_google_pending", pendingToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 900, // 15 minutes
    });

    return res;
  } catch (error) {
    logger.error("[Google OAuth Callback] Database error during authentication:", error);
    const res = NextResponse.redirect(`${errorRedirectBase}?error=server_error`);
    res.cookies.delete("hc_oauth_state");
    return res;
  }
}
