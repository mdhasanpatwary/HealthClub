import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { SITE_URL } from "./siteConfig";
import { getSessionSecret } from "./session";
import { logger } from "./logger";

export interface GoogleTokens {
  access_token: string;
  id_token?: string;
  expires_in: number;
  token_type: string;
  refresh_token?: string;
}

export interface GoogleUserInfo {
  sub: string;
  name: string;
  given_name?: string;
  family_name?: string;
  picture?: string;
  email: string;
  email_verified: boolean;
  locale?: string;
}

export interface PendingGoogleUser {
  email: string;
  name: string;
  picture?: string;
  googleId: string;
  plan?: string;
}

/**
 * Strict internal relative redirect path sanitization to prevent Open Redirect attacks.
 * Disallows absolute URLs, protocol-relative URLs (//), backslash paths (/\), and control characters.
 */
export function sanitizeOAuthRedirect(rawPath?: string | null, fallback = "/dashboard"): string {
  if (!rawPath || typeof rawPath !== "string") {
    return fallback;
  }
  const trimmed = rawPath.trim();
  // Must start with exactly one forward slash, no protocol-relative or backslash prefixes
  if (
    !trimmed.startsWith("/") ||
    trimmed.startsWith("//") ||
    trimmed.startsWith("/\\") ||
    trimmed.includes("\r") ||
    trimmed.includes("\n")
  ) {
    return fallback;
  }
  try {
    const dummyOrigin = "http://localhost";
    const resolved = new URL(trimmed, dummyOrigin);
    // Ensure the URL didn't resolve to a different host/origin
    if (resolved.origin !== dummyOrigin) {
      return fallback;
    }
    // Return relative pathname + search + hash only
    return `${resolved.pathname}${resolved.search}${resolved.hash}`;
  } catch {
    return fallback;
  }
}

/**
 * Checks if Google OAuth credentials are fully provided in environment variables.
 */
export function isGoogleOAuthConfigured(): boolean {
  return Boolean(
    process.env.GOOGLE_CLIENT_ID &&
    process.env.GOOGLE_CLIENT_SECRET &&
    process.env.GOOGLE_CLIENT_ID.trim().length > 0 &&
    process.env.GOOGLE_CLIENT_SECRET.trim().length > 0
  );
}

/**
 * Derives the OAuth redirect callback URL dynamically based on request or config.
 */
export function getGoogleRedirectUri(req?: Request): string {
  if (process.env.GOOGLE_REDIRECT_URI && process.env.GOOGLE_REDIRECT_URI.trim()) {
    return process.env.GOOGLE_REDIRECT_URI.trim();
  }

  if (req) {
    const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
    const proto =
      req.headers.get("x-forwarded-proto") ||
      (host?.includes("localhost") || host?.includes("127.0.0.1") ? "http" : "https");

    if (host) {
      return `${proto}://${host}/api/auth/google/callback`;
    }
  }

  return `${SITE_URL}/api/auth/google/callback`;
}

/**
 * Builds the Google OAuth 2.0 authorization URL with state parameter.
 */
export function buildGoogleAuthUrl(state: string, redirectUri: string): string {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim() || "";
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: "code",
    scope: "openid email profile",
    state,
    access_type: "online",
    prompt: "select_account",
  });

  return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
}

/**
 * Exchanges the Google authorization code for access and ID tokens.
 */
export async function exchangeGoogleCode(
  code: string,
  redirectUri: string
): Promise<GoogleTokens | null> {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();

  if (!clientId || !clientSecret) {
    logger.error("[Google OAuth] Missing GOOGLE_CLIENT_ID or GOOGLE_CLIENT_SECRET");
    return null;
  }

  const timeoutMs = 8000;
  const maxRetries = 1;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const res = await fetch("https://oauth2.googleapis.com/token", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          code,
          client_id: clientId,
          client_secret: clientSecret,
          redirect_uri: redirectUri,
          grant_type: "authorization_code",
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(timeoutMs),
      });

      if (!res.ok) {
        const errText = await res.text().catch(() => "");
        if (res.status >= 500 && attempt < maxRetries) {
          logger.warn(`[Google OAuth RETRY] Token exchange attempt ${attempt + 1} got HTTP ${res.status}, retrying in 500ms...`);
          await new Promise((r) => setTimeout(r, 500));
          continue;
        }
        logger.error(`[Google OAuth] Token exchange failed with status ${res.status}:`, errText);
        return null;
      }

      return (await res.json()) as GoogleTokens;
    } catch (error) {
      if (attempt < maxRetries) {
        logger.warn(`[Google OAuth RETRY] Token exchange attempt ${attempt + 1} network error, retrying in 500ms...`, error);
        await new Promise((r) => setTimeout(r, 500));
        continue;
      }
      logger.error("[Google OAuth] Network error during token exchange:", error);
      return null;
    }
  }

  return null;
}

/**
 * Fetches the user profile from Google's OpenID Connect UserInfo endpoint.
 */
export async function fetchGoogleUserInfo(accessToken: string): Promise<GoogleUserInfo | null> {
  const timeoutMs = 8000;
  const maxRetries = 1;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const res = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        cache: "no-store",
        signal: AbortSignal.timeout(timeoutMs),
      });

      if (!res.ok) {
        if (res.status >= 500 && attempt < maxRetries) {
          logger.warn(`[Google OAuth RETRY] UserInfo attempt ${attempt + 1} got HTTP ${res.status}, retrying in 500ms...`);
          await new Promise((r) => setTimeout(r, 500));
          continue;
        }
        logger.error(`[Google OAuth] UserInfo request failed with status ${res.status}`);
        return null;
      }

      return (await res.json()) as GoogleUserInfo;
    } catch (error) {
      if (attempt < maxRetries) {
        logger.warn(`[Google OAuth RETRY] UserInfo attempt ${attempt + 1} network error, retrying in 500ms...`, error);
        await new Promise((r) => setTimeout(r, 500));
        continue;
      }
      logger.error("[Google OAuth] Network error fetching user info:", error);
      return null;
    }
  }

  return null;
}

/**
 * Signs a short-lived (15 minutes) tamper-proof JWT token containing verified Google user profile
 * for the multi-step registration onboarding process (to collect the required mobile number).
 */
export async function createPendingGoogleToken(data: PendingGoogleUser): Promise<string> {
  const secret = getSessionSecret();
  return new SignJWT({
    email: data.email,
    name: data.name,
    picture: data.picture,
    googleId: data.googleId,
    plan: data.plan || "free",
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("15m")
    .sign(secret);
}

/**
 * Verifies and decodes the short-lived pending Google registration token.
 */
export async function verifyPendingGoogleToken(token: string): Promise<PendingGoogleUser | null> {
  if (!token) return null;
  try {
    const secret = getSessionSecret();
    const { payload } = await jwtVerify(token, secret, {
      algorithms: ["HS256"],
    });

    if (!payload.email || !payload.googleId) {
      return null;
    }

    return {
      email: String(payload.email),
      name: String(payload.name || ""),
      picture: payload.picture ? String(payload.picture) : undefined,
      googleId: String(payload.googleId),
      plan: payload.plan ? String(payload.plan) : "free",
    };
  } catch (err) {
    logger.warn("[Google OAuth] Invalid or expired pending Google token:", err);
    return null;
  }
}
