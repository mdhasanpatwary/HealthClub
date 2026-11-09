"use server";

import { getSessionUser } from "@/lib/session";
import { getClientIp, checkRateLimit } from "@/lib/rateLimit";
import { logger } from "@/lib/logger";
import {
  uploadBase64Image,
  isStorageConfigured,
  StorageFolder,
  StorageUploadResult,
  validateImageMagicBytes,
} from "@/services/storageService";

export interface ClientUploadResult extends StorageUploadResult {
  isConfigured: boolean;
}

const UPLOAD_RATE_LIMIT = {
  limit: 40,
  windowMs: 10 * 60 * 1000, // 40 uploads per 10 minutes
};

const ALLOWED_FOLDERS: StorageFolder[] = ["members", "partners", "doctors", "products"];
const ALLOWED_MIME_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"] as const;

/**
 * Server action to securely upload an image to Supabase Storage.
 * Callable from client components such as ImageUpload.
 * Strictly requires an authenticated user, partner, or admin session.
 */
export async function uploadImageAction(
  base64Data: string,
  folder: StorageFolder = "members",
  customEntityId?: string
): Promise<ClientUploadResult> {
  // 1. Storage configuration check
  if (!isStorageConfigured()) {
    return {
      success: false,
      isConfigured: false,
      error: "Supabase Storage credentials are not configured.",
    };
  }

  // 2. Authentication requirement: strictly require authenticated session
  const session = await getSessionUser();
  if (!session || !session.userId) {
    return {
      success: false,
      isConfigured: true,
      error: "ছবি আপলোড করার জন্য লগইন করা আবশ্যক।",
    };
  }

  const validRoles = ["user", "admin", "partner", "partner_staff"] as const;
  if (!validRoles.includes(session.role as typeof validRoles[number])) {
    return {
      success: false,
      isConfigured: true,
      error: "অননুমোদিত অ্যাক্সেস। ছবি আপলোড করার অনুমতি নেই।",
    };
  }

  // 3. Storage folder authorization check
  if (!ALLOWED_FOLDERS.includes(folder)) {
    return {
      success: false,
      isConfigured: true,
      error: "অননুমোদিত স্টোরেজ ফোল্ডার।",
    };
  }

  // Role-based folder access control
  if (session.role === "user" && folder !== "members") {
    return {
      success: false,
      isConfigured: true,
      error: "ব্যবহারকারী শুধুমাত্র নিজের প্রোফাইল ছবি আপলোড করতে পারবেন।",
    };
  }

  if (
    (session.role === "partner" || session.role === "partner_staff") &&
    folder !== "partners" &&
    folder !== "doctors"
  ) {
    return {
      success: false,
      isConfigured: true,
      error: "পার্টনার শুধুমাত্র প্রতিষ্ঠান ও ডাক্তারের ছবি আপলোড করতে পারবেন।",
    };
  }

  // 4. Rate Limiting: IP-based and User-based defense against storage bucket flooding
  const ip = await getClientIp();
  const ipRateLimit = checkRateLimit(
    `upload_ip:${ip}`,
    UPLOAD_RATE_LIMIT.limit,
    UPLOAD_RATE_LIMIT.windowMs
  );
  const userRateLimit = checkRateLimit(
    `upload_user:${session.userId}`,
    UPLOAD_RATE_LIMIT.limit,
    UPLOAD_RATE_LIMIT.windowMs
  );

  if (!ipRateLimit.success || !userRateLimit.success) {
    return {
      success: false,
      isConfigured: true,
      error: "খুব বেশি ছবি আপলোড করা হয়েছে। অনুগ্রহ করে কিছুক্ষণ পর চেষ্টা করুন।",
    };
  }

  // 5. Input validation
  if (!base64Data || typeof base64Data !== "string") {
    return {
      success: false,
      isConfigured: true,
      error: "কোনো ছবি ডেটা পাওয়া যায়নি।",
    };
  }

  // Ensure it is a valid data URL
  if (!base64Data.startsWith("data:image/")) {
    return {
      success: false,
      isConfigured: true,
      error: "শুধুমাত্র ছবি (JPG, PNG, WebP) ডেটা গ্রহণযোগ্য।",
    };
  }

  // Extract and validate MIME type header
  const mimeMatch = base64Data.match(/^data:([a-zA-Z0-9\/+.-]+);base64,/);
  if (!mimeMatch) {
    return {
      success: false,
      isConfigured: true,
      error: "ছবির ডেটা ফরম্যাট সঠিক নয়।",
    };
  }

  const declaredMime = mimeMatch[1].toLowerCase();

  // Explicit rejection of SVG, XML, HTML, executable payloads
  if (
    declaredMime.includes("svg") ||
    declaredMime.includes("xml") ||
    declaredMime.includes("html") ||
    declaredMime.includes("script")
  ) {
    return {
      success: false,
      isConfigured: true,
      error: "নিরাপত্তাজনিত কারণে SVG বা স্ক্রিপ্ট ফাইল গ্রহণযোগ্য নয়। শুধুমাত্র JPG, PNG বা WebP ছবি দিন।",
    };
  }

  if (!ALLOWED_MIME_TYPES.includes(declaredMime as typeof ALLOWED_MIME_TYPES[number])) {
    return {
      success: false,
      isConfigured: true,
      error: "শুধুমাত্র ছবি (JPG, PNG, WebP) গ্রহণযোগ্য।",
    };
  }

  // Enforce 5MB limit on raw base64 string
  const approxSizeBytes = (base64Data.length * 3) / 4;
  if (approxSizeBytes > 5.5 * 1024 * 1024) {
    return {
      success: false,
      isConfigured: true,
      error: "ছবির সাইজ সর্বোচ্চ ৫ মেগাবাইট হতে পারবে।",
    };
  }

  // 6. Validate magic bytes before upload
  try {
    const base64Content = base64Data.replace(/^data:[a-zA-Z0-9\/-]+;base64,/, "");
    const buffer = Buffer.from(base64Content, "base64");

    const magicCheck = validateImageMagicBytes(buffer);
    if (!magicCheck.valid) {
      return {
        success: false,
        isConfigured: true,
        error: magicCheck.error || "অবৈধ বা ত্রুটিপূর্ণ ছবি ফাইল।",
      };
    }
  } catch {
    return {
      success: false,
      isConfigured: true,
      error: "ছবির বাইনারি ডেটা পড়তে ব্যর্থ হয়েছে।",
    };
  }

  // 7. Derive entityId securely based on verified session
  let entityId: string;
  if (session.role === "admin") {
    entityId = customEntityId || session.userId;
  } else if (session.role === "partner" || session.role === "partner_staff") {
    const partnerId = session.partnerId || session.userId;
    entityId = customEntityId ? `${partnerId}_${customEntityId}` : partnerId;
  } else {
    // Regular member: entityId is always strictly their own userId
    entityId = session.userId;
  }

  try {
    const res = await uploadBase64Image(base64Data, folder, entityId);
    return {
      ...res,
      isConfigured: true,
    };
  } catch (error) {
    logger.error("Error in uploadImageAction:", error);
    return {
      success: false,
      isConfigured: true,
      error: "ছবি আপলোড করতে ব্যর্থ হয়েছে।",
    };
  }
}
