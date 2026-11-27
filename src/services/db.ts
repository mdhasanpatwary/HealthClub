export * from "@/types/models";

import { PartnerSocialLinks, PartnerGalleryImage } from "@/types/models";
import { getWhatsAppUniversalUrl } from "@/lib/whatsapp";

export function parsePartnerSocialLinks(raw?: string | null): PartnerSocialLinks | null {
  if (!raw) return null;
  try {
    const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (parsed && typeof parsed === "object") {
      return parsed as PartnerSocialLinks;
    }
    return null;
  } catch {
    return null;
  }
}

export function formatSocialUrl(platform: keyof PartnerSocialLinks, value?: string): string | undefined {
  if (!value || !value.trim()) return undefined;
  const trimmed = value.trim();

  if (platform === "whatsapp") {
    if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
      return trimmed;
    }
    return getWhatsAppUniversalUrl(trimmed);
  }

  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }

  return `https://${trimmed}`;
}

export function parsePartnerGallery(raw?: string | null): PartnerGalleryImage[] {
  if (!raw || typeof raw !== "string" || !raw.trim()) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as PartnerGalleryImage[]) : [];
  } catch {
    return [];
  }
}

// Initial seed data from verified Feni Sadar partners
export { initialPartners } from "@/data/initialPartnersData";
export type { DoctorChamberItem } from "@/lib/doctorChamberUtils";
