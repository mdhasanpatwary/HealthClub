import { NextRequest, NextResponse } from "next/server";
import {
  isGoogleOAuthConfigured,
  buildGoogleAuthUrl,
  getGoogleRedirectUri,
  sanitizeOAuthRedirect,
} from "@/lib/googleAuth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const rawPlan = searchParams.get("plan");
  const plan = rawPlan === "premium" ? "premium" : "free";
  const rawRedirect = searchParams.get("redirect");
  const redirectPath = sanitizeOAuthRedirect(rawRedirect, "/dashboard");
  const rawFrom = searchParams.get("from");
  const from = rawFrom === "register" ? "register" : "login";

  if (!isGoogleOAuthConfigured()) {
    const fallbackUrl = new URL(from === "register" ? "/register" : "/login", req.url);
    fallbackUrl.searchParams.set("error", "google_not_configured");
    return NextResponse.redirect(fallbackUrl);
  }

  const state = crypto.randomUUID();
  const statePayload = JSON.stringify({
    state,
    plan,
    redirect: redirectPath,
    from,
  });

  const redirectUri = getGoogleRedirectUri(req);
  const authUrl = buildGoogleAuthUrl(state, redirectUri);

  const response = NextResponse.redirect(authUrl);

  // Store CSRF state verification in a short-lived HTTP-only cookie
  response.cookies.set("hc_oauth_state", statePayload, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 600, // 10 minutes
  });

  return response;
}
