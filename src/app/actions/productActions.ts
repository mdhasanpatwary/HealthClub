"use server";

import { cache } from "react";
import { prisma } from "@/lib/prisma";
import { logger } from "@/lib/logger";
import { withMemoryCache } from "@/lib/memoryCache";
import { ProductItem, PRODUCTS_CACHE_TAG } from "@/lib/validations/product";

function mapProductRow(p: {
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
  descriptionEn: string | null;
  featuresBn: unknown;
  imageUrl: string;
  inStock: boolean;
  featured: boolean;
  isActive: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}): ProductItem {
  let features: string[] | null = null;
  if (Array.isArray(p.featuresBn)) {
    features = p.featuresBn.map((f) => String(f));
  } else if (typeof p.featuresBn === "string") {
    try {
      const parsed = JSON.parse(p.featuresBn);
      if (Array.isArray(parsed)) features = parsed.map(String);
    } catch {
      features = null;
    }
  }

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
    descriptionEn: p.descriptionEn,
    featuresBn: features,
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
 * Fallback helper to load local product backup data if DB is temporarily unreachable during build or cold starts.
 */
async function getFallbackProductData(): Promise<ProductItem[]> {
  try {
    const json = await import("../../../prisma/products-backup.json");
    const raw = (json.default || json) as Array<{
      id: string;
      slug: string;
      nameBn: string;
      nameEn: string;
      price: number;
      regularPrice?: number | null;
      discountBadge?: string | null;
      category: string;
      categoryBn?: string | null;
      descriptionBn?: string;
      descriptionEn?: string | null;
      featuresBn?: unknown;
      imageUrl: string;
      inStock?: boolean;
      featured?: boolean;
      isActive?: boolean;
      order?: number;
      createdAt?: string;
      updatedAt?: string;
    }>;
    return raw.map((p) => ({
      id: p.id,
      slug: p.slug,
      nameBn: p.nameBn,
      nameEn: p.nameEn,
      price: p.price,
      regularPrice: p.regularPrice ?? null,
      discountBadge: p.discountBadge ?? null,
      category: p.category,
      categoryBn: p.categoryBn ?? null,
      descriptionBn: p.descriptionBn || "",
      descriptionEn: p.descriptionEn ?? null,
      featuresBn: Array.isArray(p.featuresBn) ? p.featuresBn.map(String) : [],
      imageUrl: p.imageUrl,
      inStock: p.inStock ?? true,
      featured: p.featured ?? false,
      isActive: p.isActive ?? true,
      order: p.order ?? 0,
      createdAt: typeof p.createdAt === "string" ? p.createdAt : new Date().toISOString(),
      updatedAt: typeof p.updatedAt === "string" ? p.updatedAt : new Date().toISOString(),
    }));
  } catch (error) {
    logger.error("[ProductActions] Failed to load backup product data:", error);
    return [];
  }
}

const PRODUCT_CARD_SELECT_FIELDS = {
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

const fetchCachedProducts = async () =>
  withMemoryCache(
    "all-shop-products-v7",
    async () => {
      try {
        const rows = await prisma.product.findMany({
          where: { isActive: true },
          select: PRODUCT_CARD_SELECT_FIELDS,
          orderBy: [{ featured: "desc" }, { order: "asc" }, { createdAt: "desc" }],
        });
        if (rows && rows.length > 0) {
          return rows.map((p) => ({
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
          }));
        }
      } catch (error) {
        logger.warn("[ProductActions] Failed to fetch products from DB, using backup JSON fallback:", error);
      }
      const fallback = await getFallbackProductData();
      return fallback.filter((p) => p.isActive);
    },
    { ttlMs: 10 * 60 * 1000, tags: [PRODUCTS_CACHE_TAG] }
  );

const fetchCachedProductBySlug = async (itemSlug: string) =>
  withMemoryCache(
    `shop-product-by-slug-v7-${itemSlug}`,
    async () => {
      try {
        const row = await prisma.product.findFirst({
          where: { slug: itemSlug, isActive: true },
        });
        if (row) return mapProductRow(row);
      } catch (error) {
        logger.warn(`[ProductActions] Failed to fetch product with slug ${itemSlug} from DB, checking backup:`, error);
      }
      const fallback = await getFallbackProductData();
      return fallback.find((p) => p.slug === itemSlug && p.isActive) ?? null;
    },
    { ttlMs: 10 * 60 * 1000, tags: [PRODUCTS_CACHE_TAG] }
  );

/**
 * Fetch all active products with optional category and search filters
 */
export async function getProductsAction(options?: {
  category?: string;
  query?: string;
  inStockOnly?: boolean;
}): Promise<ProductItem[]> {
  let products = await fetchCachedProducts();

  if (options?.category && options.category !== "all") {
    products = products.filter((p) => p.category === options.category);
  }

  if (options?.inStockOnly) {
    products = products.filter((p) => p.inStock);
  }

  if (options?.query && options.query.trim()) {
    const q = options.query.toLowerCase().trim();
    products = products.filter(
      (p) =>
        p.nameBn.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.descriptionBn.toLowerCase().includes(q)
    );
  }

  return products;
}

/**
 * Fetch a single product by its unique slug
 */
export const getProductBySlugAction = cache(
  async (slug: string): Promise<ProductItem | null> => {
    if (!slug) return null;
    let decoded = slug;
    try {
      decoded = decodeURIComponent(slug);
    } catch {
      // Keep original
    }
    return fetchCachedProductBySlug(decoded.trim().toLowerCase());
  }
);

/**
 * Fetch all product slugs for static params generation and sitemap
 */
export async function getAllProductSlugsAction(): Promise<{ slug: string; updatedAt: string; imageUrl?: string }[]> {
  try {
    const rows = await prisma.product.findMany({
      where: { isActive: true },
      select: { slug: true, updatedAt: true, imageUrl: true },
      orderBy: { createdAt: "desc" },
    });
    if (rows && rows.length > 0) {
      return rows.map((r) => ({
        slug: r.slug,
        updatedAt: r.updatedAt.toISOString(),
        imageUrl: r.imageUrl,
      }));
    }
  } catch (error) {
    logger.warn("[ProductActions] Failed to fetch product slugs from DB, falling back to backup JSON:", error);
  }

  const fallback = await getFallbackProductData();
  return fallback
    .filter((p) => p.isActive)
    .map((p) => ({
      slug: p.slug,
      updatedAt: p.updatedAt,
      imageUrl: p.imageUrl,
    }));
}
