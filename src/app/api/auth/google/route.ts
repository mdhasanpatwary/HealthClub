import { NextRequest, NextResponse } from "next/server";
import { isGoogleOAuthConfigured, buildGoogleAuthUrl, getGoogleRedirectUri } from "@/lib/googleAuth";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const plan = searchParams.get("plan") || "free";
  const redirectPath = searchParams.get("redirect") || "/dashboard";
  const from = searchParams.get("from") || "login";

  if (!isGoogleOAuthConfigured()) {
    const fallbackUrl = new URL(from === "register" ? "/register" : "/login", req.url);
    fallbackUrl.searchParams.set("error", "google_not_configured");
    return NextResponse.redirect(fallbackUrl);
  }

  const state = crypto.randomUUID();
  const statePayload = JSON.stringify({
    state,
    plan: plan === "premium" ? "premium" : "free",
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
