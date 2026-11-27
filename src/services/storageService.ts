import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { logger } from "@/lib/logger";

export const STORAGE_BUCKET = process.env.SUPABASE_STORAGE_BUCKET || "healthclub-public";

let storageClientInstance: SupabaseClient | null = null;

/**
 * Returns a server-side Supabase client authenticated for Storage operations.
 * Strictly enforces SUPABASE_SERVICE_ROLE_KEY for server operations to guarantee
 * secure Storage RLS bypass and avoid relying on public anonymous client keys.
 */
export function getStorageSupabaseClient(): SupabaseClient | null {
  if (storageClientInstance) {
    return storageClientInstance;
  }

  const supabaseUrl =
    process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL;

  if (!supabaseUrl) {
    logger.warn("[Storage] Supabase URL is not configured.");
    return null;
  }

  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!serviceRoleKey) {
    if (process.env.NODE_ENV === "production") {
      logger.error(
        "[Storage] CRITICAL: SUPABASE_SERVICE_ROLE_KEY is mandatory for server-side storage operations in production. Anon key fallback is strictly prohibited."
      );
      return null;
    }

    // Development fallback with explicit security warning
    const devAnonKey =
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
      process.env.SUPABASE_ANON_KEY;

    if (!devAnonKey) {
      logger.warn("[Storage] Neither SUPABASE_SERVICE_ROLE_KEY nor anon key configured.");
      return null;
    }

    logger.warn(
      "[Storage] DEV ONLY WARNING: SUPABASE_SERVICE_ROLE_KEY is missing. Falling back to anon key for local development."
    );
    try {
      storageClientInstance = createClient(supabaseUrl, devAnonKey, {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      });
      return storageClientInstance;
    } catch (error) {
      logger.error("Failed to initialize Storage Supabase client:", error);
      return null;
    }
  }

  try {
    storageClientInstance = createClient(supabaseUrl, serviceRoleKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
    return storageClientInstance;
  } catch (error) {
    logger.error("Failed to initialize Storage Supabase client with service role key:", error);
    return null;
  }
}

/**
 * Checks if Supabase Storage is configured with required credentials.
 * In production, strictly requires SUPABASE_SERVICE_ROLE_KEY.
 */
export function isStorageConfigured(): boolean {
  const supabaseUrl =
    process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL;

  if (!supabaseUrl) return false;

  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (serviceRoleKey) return true;

  if (process.env.NODE_ENV !== "production") {
    const devAnonKey =
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
      process.env.SUPABASE_ANON_KEY;
    return Boolean(devAnonKey);
  }

  return false;
}

export type StorageFolder = "members" | "partners" | "doctors" | "products";

export type AllowedImageMimeType = "image/jpeg" | "image/png" | "image/webp";

export interface ImageValidationResult {
  valid: boolean;
  mimeType?: AllowedImageMimeType;
  extension?: "jpg" | "png" | "webp";
  error?: string;
}

/**
 * Validates whether a buffer matches the magic bytes of supported raster image types:
 * JPEG, PNG, or WebP. Strictly rejects SVG, HTML, scripts, and executable payloads.
 */
export function validateImageMagicBytes(buffer: Buffer): ImageValidationResult {
  if (!buffer || buffer.length < 12) {
    return { valid: false, error: "ফাইলের সাইজ খুবই ছোট বা অসম্পূর্ণ।" };
  }

  // Check for JPEG: starts with FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { valid: true, mimeType: "image/jpeg", extension: "jpg" };
  }

  // Check for PNG: starts with 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer.length >= 8 &&
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return { valid: true, mimeType: "image/png", extension: "png" };
  }

  // Check for WebP: starts with "RIFF" at 0-3 and "WEBP" at 8-11
  if (
    buffer.length >= 12 &&
    buffer[0] === 0x52 && // R
    buffer[1] === 0x49 && // I
    buffer[2] === 0x46 && // F
    buffer[3] === 0x46 && // F
    buffer[8] === 0x57 && // W
    buffer[9] === 0x45 && // E
    buffer[10] === 0x42 && // B
    buffer[11] === 0x50 // P
  ) {
    // Verify WebP chunk header VP8, VP8L, or VP8X if present
    if (buffer.length >= 16) {
      const chunkType = buffer.subarray(12, 16).toString("latin1");
      if (chunkType !== "VP8 " && chunkType !== "VP8L" && chunkType !== "VP8X") {
        return { valid: false, error: "অবৈধ WebP ইমেজ ফাইল ফরম্যাট।" };
      }
    }
    return { valid: true, mimeType: "image/webp", extension: "webp" };
  }

  // Explicit security inspection: detect and reject SVG, XML, HTML, scripts, or executables
  const headerSample = buffer.subarray(0, Math.min(buffer.length, 512)).toString("ascii").toLowerCase();
  if (
    headerSample.includes("<svg") ||
    headerSample.includes("<?xml") ||
    headerSample.includes("<!doctype") ||
    headerSample.includes("<html") ||
    headerSample.includes("<script") ||
    headerSample.includes("xmlns=")
  ) {
    return {
      valid: false,
      error: "নিরাপত্তাজনিত কারণে SVG বা স্ক্রিপ্ট ফাইল গ্রহণযোগ্য নয়। শুধুমাত্র JPG, PNG বা WebP ছবি দিন।",
    };
  }

  // Executable headers (Windows PE 'MZ', Linux ELF '\x7fELF')
  if (
    (buffer[0] === 0x4d && buffer[1] === 0x5a) || // MZ
    (buffer[0] === 0x7f && buffer[1] === 0x45 && buffer[2] === 0x4c && buffer[3] === 0x46) // ELF
  ) {
    return {
      valid: false,
      error: "নিরাপত্তাজনিত কারণে এক্সিকিউটেবল ফাইল গ্রহণযোগ্য নয়।",
    };
  }

  return {
    valid: false,
    error: "শুধুমাত্র বৈধ ছবি (JPG, PNG বা WebP) ফাইল গ্রহণযোগ্য।",
  };
}

export interface StorageUploadResult {
  success: boolean;
  url?: string;
  error?: string;
}

/**
 * Uploads a base64 Data URL or Buffer to Supabase Storage bucket and returns the public CDN URL.
 */
export async function uploadBase64Image(
  dataUrlOrBuffer: string | Buffer,
  folder: StorageFolder,
  entityId?: string,
  explicitMimeType?: string
): Promise<StorageUploadResult> {
  const client = getStorageSupabaseClient();
  if (!client) {
    logger.warn("[Storage] Supabase client credentials missing. Storage upload skipped.");
    return {
      success: false,
      error: "Supabase Storage credentials not configured.",
    };
  }

  try {
    let buffer: Buffer;
    let declaredMimeType = explicitMimeType?.toLowerCase();

    if (Buffer.isBuffer(dataUrlOrBuffer)) {
      buffer = dataUrlOrBuffer;
    } else if (typeof dataUrlOrBuffer === "string") {
      if (dataUrlOrBuffer.startsWith("data:")) {
        const matches = dataUrlOrBuffer.match(/^data:([A-Za-z0-9\/+.-]+);base64,(.+)$/);
        if (!matches || matches.length !== 3) {
          return { success: false, error: "Invalid base64 data format." };
        }
        declaredMimeType = matches[1].toLowerCase();
        buffer = Buffer.from(matches[2], "base64");
      } else {
        buffer = Buffer.from(dataUrlOrBuffer, "base64");
      }
    } else {
      return { success: false, error: "Unsupported image input format." };
    }

    // Reject SVGs, XML, HTML, or scripts from declared MIME type immediately
    if (
      declaredMimeType &&
      (declaredMimeType.includes("svg") ||
        declaredMimeType.includes("xml") ||
        declaredMimeType.includes("html") ||
        declaredMimeType.includes("script"))
    ) {
      return {
        success: false,
        error: "নিরাপত্তাজনিত কারণে SVG বা স্ক্রিপ্ট ফাইল গ্রহণযোগ্য নয়।",
      };
    }

    // Enforce 5MB size limit
    if (buffer.length > 5 * 1024 * 1024) {
      return { success: false, error: "ছবির সাইজ সর্বোচ্চ ৫ মেগাবাইট হতে পারবে।" };
    }

    // Validate binary magic bytes strictly (JPEG, PNG, WebP)
    const validation = validateImageMagicBytes(buffer);
    if (!validation.valid || !validation.mimeType || !validation.extension) {
      return {
        success: false,
        error: validation.error || "শুধুমাত্র JPG, PNG বা WebP ছবি গ্রহণযোগ্য।",
      };
    }

    const mimeType = validation.mimeType;
    const extension = validation.extension;

    const cleanEntityId = (entityId || "img")
      .replace(/[^a-zA-Z0-9_-]/g, "_")
      .slice(0, 32);
    const uniqueSuffix = `${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
    const filePath = `${folder}/${cleanEntityId}_${uniqueSuffix}.${extension}`;

    const { error: uploadError } = await client.storage
      .from(STORAGE_BUCKET)
      .upload(filePath, buffer, {
        contentType: mimeType,
        upsert: true,
        cacheControl: "31536000", // 1 year cache
      });

    if (uploadError) {
      logger.error(`[Storage] Failed to upload ${filePath}:`, uploadError);
      return { success: false, error: uploadError.message };
    }

    const { data: publicData } = client.storage
      .from(STORAGE_BUCKET)
      .getPublicUrl(filePath);

    if (!publicData?.publicUrl) {
      return { success: false, error: "Failed to retrieve public CDN URL." };
    }

    return {
      success: true,
      url: publicData.publicUrl,
    };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Unknown storage error";
    logger.error("[Storage] Unexpected error uploading image:", err);
    return { success: false, error: errorMsg };
  }
}

/**
 * Ensures an image URL is converted to a Supabase Storage CDN URL if it is currently a base64 string.
 * If storage is not configured or the URL is already an HTTP(S) link, returns the original string safely.
 */
export async function ensureStorageUrl(
  imageUrl: string | null | undefined,
  folder: StorageFolder,
  entityId?: string
): Promise<string | null> {
  if (!imageUrl || !imageUrl.trim()) return null;

  const trimmed = imageUrl.trim();

  // Already an external CDN HTTP URL or local static path
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://") || trimmed.startsWith("/")) {
    return trimmed;
  }

  // Base64 data URL to be migrated to CDN
  if (trimmed.startsWith("data:image/")) {
    if (trimmed.startsWith("data:image/svg")) {
      logger.warn(`[Storage] Rejected SVG data URL for ${folder}/${entityId || "unknown"}: SVG format is not permitted.`);
      return null;
    }

    if (!isStorageConfigured()) {
      logger.warn(`[Storage] Cannot migrate base64 image for ${folder}/${entityId || "unknown"}: Storage not configured.`);
      return null;
    }

    const res = await uploadBase64Image(trimmed, folder, entityId);
    if (res.success && res.url) {
      return res.url;
    }

    logger.error(`[Storage] Failed to upload base64 image to CDN for ${folder}/${entityId || "unknown"}: ${res.error}. Raw base64 persistence prevented.`);
    return null;
  }

  // Prevent any raw data URLs or malformed payloads from being stored
  if (trimmed.startsWith("data:")) {
    logger.warn(`[Storage] Rejected data URL for ${folder}/${entityId || "unknown"} to prevent database bloat.`);
    return null;
  }

  return trimmed;
}

/**
 * Removes an image from Supabase Storage given its public CDN URL.
 */
export async function deleteImageFromStorage(publicUrl: string): Promise<boolean> {
  const client = getStorageSupabaseClient();
  if (!client || !publicUrl) return false;

  try {
    const marker = `/object/public/${STORAGE_BUCKET}/`;
    const markerIndex = publicUrl.indexOf(marker);
    if (markerIndex === -1) return false;

    const filePath = decodeURIComponent(publicUrl.substring(markerIndex + marker.length));
    const { error } = await client.storage.from(STORAGE_BUCKET).remove([filePath]);
    if (error) {
      logger.error(`[Storage] Failed to delete ${filePath}:`, error);
      return false;
    }
    return true;
  } catch (err) {
    logger.error("[Storage] Error deleting object from storage:", err);
    return false;
  }
}
