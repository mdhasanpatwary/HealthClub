"use server";

import { prisma } from "@/lib/prisma";
import { Doctor, initialPartners, Partner } from "@/services/db";
import { logger } from "@/lib/logger";
import { withMemoryCache } from "@/lib/memoryCache";
import { cache } from "react";

import {
  PARTNER_FULL_SELECT_FIELDS,
  PARTNER_CARD_SELECT_FIELDS,
  formatPartner,
  PartnerLookupItem,
} from "@/lib/partnerFormat";
import { DOCTOR_CARD_SELECT_FIELDS, formatDoctor } from "@/lib/doctorFormat";

const PARTNERS_TAG = "partners";
const DOCTORS_TAG = "doctors";
import { KNOWN_PARTNER_ALIASES } from "@/data/partnerSlugAliases";
import { generatePartnerSlug } from "@/lib/slugify";


const getCachedActivePartnersSlugLookup = async (): Promise<
  Array<{ id: string; slug: string | null; name: string; category: string }>
> =>
  withMemoryCache(
    "active-partners-slug-map-v1",
    async () => {
      try {
        return await prisma.partner.findMany({
          where: { isPartner: true },
          select: { id: true, slug: true, name: true, category: true },
        });
      } catch (err) {
        logger.error("Error fetching active partners lookup:", err);
        return [];
      }
    },
    { ttlMs: 15 * 60 * 1000, tags: [PARTNERS_TAG] }
  );

/**
 * Cached single partner query at the Edge / Next.js Data Cache.
 * Prevents repeat PostgreSQL queries on partner profile routes.
 */
const fetchDbPartnerByIdOrSlug = (idOrSlug: string) =>
  withMemoryCache(
    `partner-by-id-or-slug-${idOrSlug}`,
    async (): Promise<Partner | null> => {
    try {
      let decoded = idOrSlug;
      try {
        decoded = decodeURIComponent(idOrSlug);
      } catch {
        // keep original
      }

      const resolvedSlug =
        KNOWN_PARTNER_ALIASES[decoded] ||
        KNOWN_PARTNER_ALIASES[idOrSlug] ||
        decoded;

      // Construct candidate slug set including reverse aliases for resilient matching
      const candidateSlugs = new Set<string>([
        resolvedSlug,
        decoded,
        idOrSlug,
      ]);

      for (const [aliasKey, targetSlug] of Object.entries(KNOWN_PARTNER_ALIASES)) {
        if (targetSlug === resolvedSlug || targetSlug === decoded || aliasKey === resolvedSlug || aliasKey === decoded) {
          candidateSlugs.add(aliasKey);
          candidateSlugs.add(targetSlug);
        }
      }

      const candidateList = Array.from(candidateSlugs);

      if (!prisma?.partner) {
        const fallback = initialPartners.find(
          (p) =>
            p.isPartner !== false &&
            (candidateSlugs.has(p.slug || "") ||
              p.id === idOrSlug ||
              p.id === decoded)
        );
        return fallback || null;
      }

      // 1. Direct indexed query with candidate slugs or IDs (instant index scan)
      let p = await prisma.partner.findFirst({
        where: {
          isPartner: true,
          OR: [
            { slug: { in: candidateList } },
            { id: { in: candidateList } },
          ],
        },
        select: PARTNER_FULL_SELECT_FIELDS,
      });

      // 2. Fallback: if not found by stored slug/id, scan cached active partners with lean projection and match on formatted slug
      if (!p) {
        const allPartners = await getCachedActivePartnersSlugLookup();

        const matched = allPartners.find((item) => {
          const generatedSlug = generatePartnerSlug(item.name, item.category);
          return (
            candidateSlugs.has(generatedSlug) ||
            candidateSlugs.has(item.slug || "") ||
            item.id === idOrSlug ||
            item.id === decoded
          );
        });

        if (matched) {
          p = await prisma.partner.findUnique({
            where: { id: matched.id },
            select: PARTNER_FULL_SELECT_FIELDS,
          });
        }
      }

      if (!p || p.isPartner === false) {
        const fallback = initialPartners.find(
          (item) =>
            item.isPartner !== false &&
            (candidateSlugs.has(item.slug || "") ||
              item.id === idOrSlug ||
              item.id === decoded)
        );
        return fallback || null;
      }

      return formatPartner(p);
    } catch (error) {
      logger.error("Error in fetchDbPartnerByIdOrSlug:", error);
      const fallback = initialPartners.find(
        (item) =>
          item.isPartner !== false &&
          (item.slug === idOrSlug || item.id === idOrSlug)
      );
      return fallback || null;
    }
  },
  { ttlMs: 10 * 60 * 1000, tags: [PARTNERS_TAG] }
);

/**
 * Fetch a single partner by ID or Slug.
 * Combines Next.js unstable_cache (Data Cache with PARTNERS_TAG) with React cache()
 * (per-request in-memory deduplication between generateMetadata & page body).
 */
export const getPartnerByIdAction = cache(
  async (idOrSlug: string): Promise<Partner | null> => {
    if (!idOrSlug) return null;
    return fetchDbPartnerByIdOrSlug(idOrSlug.trim().toLowerCase());
  }
);

/**
 * Fetch resident consultant doctors practicing at a partner hospital.
 * Cached with tags.
 */
export const getDoctorsByPartnerIdAction = async (partnerId: string): Promise<Doctor[]> =>
  withMemoryCache(
    `doctors-by-partner-${partnerId}`,
    async (): Promise<Doctor[]> => {
      try {
        if (!prisma?.doctor) {
          return [];
        }

        const data = await prisma.doctor.findMany({
          where: {
            partnerId,
            isActive: true,
          },
          orderBy: { createdAt: "asc" },
          select: DOCTOR_CARD_SELECT_FIELDS,
        });

        return data.map(formatDoctor);
      } catch (error) {
        logger.error("Error in getDoctorsByPartnerIdAction:", error);
        return [];
      }
    },
    { ttlMs: 10 * 60 * 1000, tags: [DOCTORS_TAG, PARTNERS_TAG] }
  );

/**
 * Fetch related / recommended partner facilities in Feni.
 * Cached in-memory with TTL to eliminate Vercel Data Cache writes.
 */
export const getRelatedPartnersAction = async (
  category: string,
  currentId: string,
  limit: number = 3
): Promise<Partner[]> =>
  withMemoryCache(
    `related-partners-${category}-${currentId}-${limit}`,
    async (): Promise<Partner[]> => {
      try {
        if (!prisma?.partner) {
          return initialPartners
            .filter((p) => p.id !== currentId)
            .slice(0, limit);
        }

        const data = await prisma.partner.findMany({
          where: {
            id: { not: currentId },
            category: category,
          },
          take: limit,
          orderBy: { createdAt: "desc" },
          select: PARTNER_CARD_SELECT_FIELDS,
        });

        // If not enough in same category, fetch other partners
        if (data.length < limit) {
          const extra = await prisma.partner.findMany({
            where: {
              id: { notIn: [currentId, ...data.map((d) => d.id)] },
            },
            take: limit - data.length,
            orderBy: { createdAt: "desc" },
            select: PARTNER_CARD_SELECT_FIELDS,
          });
          data.push(...extra);
        }

        if (data.length === 0) {
          return initialPartners
            .filter((p) => p.id !== currentId)
            .slice(0, limit);
        }

        return data.map(formatPartner);
      } catch (error) {
        logger.error("Error in getRelatedPartnersAction:", error);
        return initialPartners
          .filter((p) => p.id !== currentId)
          .slice(0, limit);
      }
    },
    { ttlMs: 10 * 60 * 1000, tags: [PARTNERS_TAG] }
  );

/**
 * Lightweight Partner Lookup list for dropdowns, selectors, and bill recording.
 * Selects ONLY id, name, and category with in-memory caching to eliminate redundant payload transfer.
 */
export const getPartnerLookupListAction = async (): Promise<PartnerLookupItem[]> =>
  withMemoryCache(
    "partners-lookup-list",
    async (): Promise<PartnerLookupItem[]> => {
      try {
        const partners = await prisma.partner.findMany({
          where: { isPartner: true },
          select: { id: true, name: true, category: true },
          orderBy: { name: "asc" },
        });
        return partners;
      } catch (error) {
        logger.error("Error in getPartnerLookupListAction:", error);
        return [];
      }
    },
    { ttlMs: 15 * 60 * 1000, tags: [PARTNERS_TAG] }
  );
