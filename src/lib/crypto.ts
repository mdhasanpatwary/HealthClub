import { scryptSync, randomBytes, timingSafeEqual, createDecipheriv, createHash } from "crypto";

/**
 * Derives a 32-byte encryption key for legacy reversible credentials.
 * Throws a critical error in production if SESSION_SECRET is not configured.
 */
function getEncryptionKey(): Buffer {
  const secret = process.env.SESSION_SECRET;
  if (secret && secret.trim().length >= 16) {
    return scryptSync(secret, "healthclub_staff_salt", 32);
  }
  const isBuild =
    process.env.NEXT_PHASE === "phase-production-build" ||
    process.env.npm_lifecycle_event === "build" ||
    Boolean(process.env.NEXT_IS_BUILD) ||
    process.argv.some((arg) => typeof arg === "string" && arg.includes("build"));
  if (isBuild) {
    return Buffer.from("0123456789abcdef0123456789abcdef", "utf-8");
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "CRITICAL SECURITY CONFIGURATION ERROR: SESSION_SECRET is missing or insecure in production."
    );
  }
  return Buffer.from("0123456789abcdef0123456789abcdef", "utf-8"); // 32-byte fallback key for dev only
}

/**
 * @deprecated Legacy reversible encryption is strictly prohibited. Passwords must be hashed using hashPassword().
 * Throws an error to prevent any new reversible credential storage.
 */
export function encryptSecret(_plainText?: string): string {
  void _plainText;
  throw new Error("REVERSIBLE_CREDENTIALS_PROHIBITED: Passwords must be hashed using one-way hashPassword().");
}

/**
 * Decrypts a legacy secret formatted as "enc:iv:authTag:ciphertext".
 * Strictly maintained for automatic migration of historical credentials during verification.
 */
export function decryptSecret(encryptedText: string): string | null {
  if (!encryptedText || !encryptedText.startsWith("enc:")) {
    return null;
  }
  try {
    const parts = encryptedText.split(":");
    if (parts.length !== 4) return null;
    const [, ivHex, tagHex, cipherHex] = parts;
    const decipher = createDecipheriv("aes-256-gcm", getEncryptionKey(), Buffer.from(ivHex, "hex"));
    decipher.setAuthTag(Buffer.from(tagHex, "hex"));
    let decrypted = decipher.update(cipherHex, "hex", "utf8");
    decrypted += decipher.final("utf8");
    return decrypted;
  } catch {
    return null;
  }
}

/**
 * Generates a cryptographically secure random password.
 * Uses an unambiguous character set (excluding confusing characters like 0, O, 1, l, I).
 */
export function generateSecurePassword(length = 10): string {
  const chars = "23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz#$@!";
  const bytes = randomBytes(length);
  let password = "";
  for (let i = 0; i < length; i++) {
    password += chars[bytes[i] % chars.length];
  }
  return password;
}

/**
 * Hashes a plain text password using scrypt with a unique salt.
 * Returns a string formatted as "salt:hash".
 */
export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

/**
 * Verifies a plain text password against a stored "salt:hash" scrypt string in constant time.
 * Hardened against buffer length mismatch exceptions, malformed hashes, and side-channel timing leaks.
 */
export function verifyPassword(password: string, storedHash: string): boolean {
  if (!password || !storedHash || typeof password !== "string" || typeof storedHash !== "string") {
    return false;
  }

  // Gracefully verify and support automatic rehashing for any residual legacy enc: credentials
  if (storedHash.startsWith("enc:")) {
    try {
      const decrypted = decryptSecret(storedHash);
      if (!decrypted) return false;
      return safeCompareSecret(password, decrypted);
    } catch {
      return false;
    }
  }

  const parts = storedHash.split(":");
  if (parts.length !== 2) {
    return false;
  }

  const [salt, hash] = parts;
  if (!salt || !hash) {
    return false;
  }

  try {
    const hashBuffer = Buffer.from(hash, "hex");
    // Standard scryptSync with keylen=64 produces an exact 64-byte buffer (128 hex chars)
    if (hashBuffer.length !== 64) {
      return false;
    }

    const verifyHashBuffer = scryptSync(password, salt, 64);
    if (verifyHashBuffer.length !== hashBuffer.length) {
      return false;
    }

    return timingSafeEqual(hashBuffer, verifyHashBuffer);
  } catch {
    return false;
  }
}

/**
 * Compares two secrets or tokens in constant time to prevent side-channel timing attacks.
 * Uses SHA-256 digests to ensure strictly equal buffer lengths and eliminate length disclosure timing leaks.
 */
export function safeCompareSecret(a?: string | null, b?: string | null): boolean {
  if (!a || !b) {
    return false;
  }
  const hashA = createHash("sha256").update(a).digest();
  const hashB = createHash("sha256").update(b).digest();
  return timingSafeEqual(hashA, hashB);
}
