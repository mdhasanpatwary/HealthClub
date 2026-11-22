import { ProductItem } from "@/lib/validations/product";

/**
 * Full selection projection for single product detail view (/shop/[slug]),
 * mutations, and admin edit views.
 */
export const PRODUCT_FULL_SELECT_FIELDS = {
  id: true,
  slug: true,
  nameBn: true,
  nameEn: true,
  price: true,
  regularPrice: true,
  discountBadge: true,
  category: true,
  categoryBn: true,
  descriptionBn: true,
  descriptionEn: true,
  featuresBn: true,
  imageUrl: true,
  inStock: true,
  featured: true,
  isActive: true,
  order: true,
  createdAt: true,
  updatedAt: true,
} as const;

/**
 * Lightweight card selection projection for the public shop directory (/shop),
 * search endpoints, and related product cards.
 * Strips heavy uncompressed text columns (descriptionEn, featuresBn) to prevent
 * excessive database egress and keep RSC flight payloads lean.
 */
export const PRODUCT_CARD_SELECT_FIELDS = {
  id: true,
  slug: true,
  nameBn: true,
  nameEn: true,
  price: true,
  regularPrice: true,
  discountBadge: true,
  category: true,
  categoryBn: true,
  descriptionBn: true,
  imageUrl: true,
  inStock: true,
  featured: true,
  isActive: true,
  order: true,
  createdAt: true,
  updatedAt: true,
} as const;

/**
 * Minimal slug projection for static params generation and sitemaps.
 */
export const PRODUCT_SLUG_SELECT_FIELDS = {
  slug: true,
  updatedAt: true,
  imageUrl: true,
} as const;

export type PrismaProductRow = {
  id: string;
  slug: string;
  nameBn: string;
  nameEn: string;
  price: number;
  regularPrice: number | null;
  discountBadge: string | null;
  category: string;
  categoryBn: string | null;
  descriptionBn: string;
  descriptionEn?: string | null;
  featuresBn?: unknown;
  imageUrl: string;
  inStock: boolean;
  featured: boolean;
  isActive: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
};

export type PrismaProductCardRow = {
  id: string;
  slug: string;
  nameBn: string;
  nameEn: string;
  price: number;
  regularPrice: number | null;
  discountBadge: string | null;
  category: string;
  categoryBn: string | null;
  descriptionBn: string;
  imageUrl: string;
  inStock: boolean;
  featured: boolean;
  isActive: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
};

/**
 * Safely parses features JSON or string array into a clean string array.
 */
export function formatProductFeatures(raw: unknown): string[] | null {
  if (Array.isArray(raw)) {
    return raw.map((f) => String(f));
  }
  if (typeof raw === "string") {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.map((f) => String(f));
      }
    } catch {
      return null;
    }
  }
  return null;
}

/**
 * Formats a full Prisma product database row into a standard ProductItem DTO.
 */
export function formatProductRecord(p: PrismaProductRow): ProductItem {
  return {
    id: p.id,
    slug: p.slug,
    nameBn: p.nameBn,
    nameEn: p.nameEn,
    price: p.price,
    regularPrice: p.regularPrice,
    discountBadge: p.discountBadge,
    category: p.category,
    categoryBn: p.categoryBn,
    descriptionBn: p.descriptionBn,
    descriptionEn: p.descriptionEn ?? null,
    featuresBn: formatProductFeatures(p.featuresBn),
    imageUrl: p.imageUrl,
    inStock: p.inStock,
    featured: p.featured,
    isActive: p.isActive ?? true,
    order: p.order,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  };
}

/**
 * Formats a lightweight Prisma card row into a ProductItem DTO (with omitted secondary text).
 */
export function formatProductCardItem(p: PrismaProductCardRow): ProductItem {
  return {
    id: p.id,
    slug: p.slug,
    nameBn: p.nameBn,
    nameEn: p.nameEn,
    price: p.price,
    regularPrice: p.regularPrice,
    discountBadge: p.discountBadge,
    category: p.category,
    categoryBn: p.categoryBn,
    descriptionBn: p.descriptionBn || "",
    descriptionEn: "",
    featuresBn: [],
    imageUrl: p.imageUrl,
    inStock: p.inStock,
    featured: p.featured,
    isActive: p.isActive ?? true,
    order: p.order,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  };
}
