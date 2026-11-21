import { Partner } from "@/services/db";
import { generatePartnerSlug } from "@/lib/slugify";
import { KNOWN_PARTNER_ALIASES } from "@/data/partnerSlugAliases";
import { initialPartners } from "@/data/initialPartnersData";

export interface PartnerLookupItem {
  id: string;
  name: string;
  category: string;
}

/**
 * Full selection projection for single partner profile view (/partner-hospitals/[slug]),
 * mutations, and full detail views.
 */
export const PARTNER_FULL_SELECT_FIELDS = {
  id: true,
  slug: true,
  name: true,
  category: true,
  address: true,
  discount: true,
  phone: true,
  email: true,
  logoText: true,
  mapLink: true,
  imageUrl: true,
  emergencyPhone: true,
  ambulancePhone: true,
  workingHours: true,
  departmentDiscounts: true,
  socialLinks: true,
  facilities: true,
  galleryImages: true,
  upazila: true,
  isPartner: true,
  createdAt: true,
} as const;

export const PARTNER_SELECT_FIELDS = PARTNER_FULL_SELECT_FIELDS;

/**
 * Lightweight directory projection (TODO-203, trimmed in TODO-220).
 * Strips heavy JSON strings (facilities, galleryImages, departmentDiscounts,
 * socialLinks) and non-card fields (email, emergencyPhone, ambulancePhone, createdAt, logoText)
 * when querying partners for the public directory cards, homepage, and related partner lists.
 */
export const PARTNER_CARD_SELECT_FIELDS = {
  id: true,
  slug: true,
  name: true,
  category: true,
  address: true,
  discount: true,
  phone: true,
  logoText: true,
  imageUrl: true,
  mapLink: true,
  workingHours: true,
  upazila: true,
} as const;

/**
 * Admin bulk query projection (TODO-220).
 * Omits heavy imageUrl base64 data transfer AND heavy JSON columns (facilities,
 * galleryImages, departmentDiscounts, socialLinks) while providing table metadata.
 */
export const PARTNER_ADMIN_SELECT_FIELDS = {
  id: true,
  slug: true,
  name: true,
  category: true,
  address: true,
  discount: true,
  phone: true,
  email: true,
  logoText: true,
  mapLink: true,
  emergencyPhone: true,
  ambulancePhone: true,
  workingHours: true,
  upazila: true,
  createdAt: true,
} as const;

export type PrismaPartnerRecord = {
  id: string;
  slug?: string | null;
  name: string;
  category: string;
  address: string;
  discount: string;
  phone: string;
  email?: string | null;
  logoText?: string | null;
  mapLink?: string | null;
  imageUrl?: string | null;
  emergencyPhone?: string | null;
  ambulancePhone?: string | null;
  workingHours?: string | null;
  departmentDiscounts?: string | null;
  socialLinks?: string | null;
  facilities?: string | null;
  galleryImages?: string | null;
  upazila?: string | null;
  isPartner?: boolean | null;
  createdAt?: Date | string | null;
};

// Pre-index fallback partners for O(1) constant-time lookup during bulk formatting
const INITIAL_PARTNERS_LOOKUP = new Map<string, (typeof initialPartners)[number]>();
for (const ip of initialPartners) {
  if (ip.id) INITIAL_PARTNERS_LOOKUP.set(ip.id, ip);
  if (ip.slug) INITIAL_PARTNERS_LOOKUP.set(ip.slug, ip);
}

/**
 * Pure sync helper to format Prisma Partner records into the unified Partner interface.
 */
export function formatPartner(p: PrismaPartnerRecord): Partner {
  const rawSlug = p.slug && /^[a-z0-9-]+$/.test(p.slug)
    ? p.slug
    : generatePartnerSlug(p.name) || p.id;
  const canonicalSlug = KNOWN_PARTNER_ALIASES[rawSlug] || rawSlug;

  const fallback =
    INITIAL_PARTNERS_LOOKUP.get(p.id) ||
    INITIAL_PARTNERS_LOOKUP.get(canonicalSlug) ||
    (rawSlug !== canonicalSlug ? INITIAL_PARTNERS_LOOKUP.get(rawSlug) : undefined);
  const cleanName = p.name
    ? p.name.replace(/[|\s]+$/, "").trim().replace(/\s+/g, " ")
    : p.name;

  return {
    id: p.id,
    slug: canonicalSlug,
    name: cleanName,
    category: p.category as Partner["category"],
    address: p.address,
    discount: p.discount,
    phone: p.phone,
    email: p.email || fallback?.email || undefined,
    logoText: p.logoText || fallback?.logoText || "",
    mapLink: p.mapLink || fallback?.mapLink || undefined,
    imageUrl: p.imageUrl || fallback?.imageUrl || undefined,
    emergencyPhone: p.emergencyPhone || fallback?.emergencyPhone || undefined,
    ambulancePhone: p.ambulancePhone || fallback?.ambulancePhone || undefined,
    workingHours: p.workingHours || fallback?.workingHours || undefined,
    departmentDiscounts: p.departmentDiscounts || fallback?.departmentDiscounts || undefined,
    socialLinks: p.socialLinks || fallback?.socialLinks || undefined,
    facilities: p.facilities || fallback?.facilities || undefined,
    galleryImages: p.galleryImages || fallback?.galleryImages || undefined,
    upazila: p.upazila || fallback?.upazila || "feni-sadar",
    isPartner: p.isPartner ?? true,
    createdAt: p.createdAt
      ? typeof p.createdAt === "string"
        ? p.createdAt
        : p.createdAt.toISOString()
      : undefined,
  };
}
