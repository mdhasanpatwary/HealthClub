import "server-only";
import { prisma } from "@/lib/prisma";
import { Doctor, initialPartners, Partner } from "@/services/db";
import { logger } from "@/lib/logger";
import { withMemoryCache } from "@/lib/memoryCache";
import { cache } from "react";
import {
  PARTNER_CARD_SELECT_FIELDS,
  formatPartner,
  PartnerLookupItem,
} from "@/lib/partnerFormat";
import { DOCTOR_CARD_SELECT_FIELDS, formatDoctor } from "@/lib/doctorFormat";
import { KNOWN_PARTNER_ALIASES } from "@/data/partnerSlugAliases";
import { generatePartnerSlug } from "@/lib/slugify";

const PARTNERS_TAG = "partners";
const DOCTORS_TAG = "doctors";

export const getCachedActivePartnersSlugLookup = async (): Promise<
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
 * Cached single partner query.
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

        const candidateSlugs = new Set<string>([
          resolvedSlug,
          decoded,
          idOrSlug,
        ]);

        for (const [aliasKey, targetSlug] of Object.entries(KNOWN_PARTNER_ALIASES)) {
          if (targetSlug === resolvedSlug || targetSlug === decoded) {
            candidateSlugs.add(aliasKey);
          }
        }

        const slugOrIdArray = Array.from(candidateSlugs);

        let data = await prisma.partner.findFirst({
          where: {
            OR: [
              { id: { in: slugOrIdArray } },
              { slug: { in: slugOrIdArray } },
            ],
          },
        });

        if (!data) {
          const activePartners = await getCachedActivePartnersSlugLookup();
          const targetNorm = resolvedSlug.toLowerCase();
          const targetAscii = generatePartnerSlug(targetNorm);

          const matchedPartnerInfo = activePartners.find((p) => {
            const pId = p.id.toLowerCase();
            const pSlug = (p.slug || "").toLowerCase();
            const pName = p.name.toLowerCase();
            const pNameSlug = generatePartnerSlug(pName);

            return (
              pId === targetNorm ||
              pSlug === targetNorm ||
              pName === targetNorm ||
              pNameSlug === targetNorm ||
              pNameSlug === targetAscii ||
              (pSlug && pSlug === targetAscii)
            );
          });

          if (matchedPartnerInfo) {
            data = await prisma.partner.findUnique({
              where: { id: matchedPartnerInfo.id },
            });
          }
        }

        if (data) {
          return formatPartner(data);
        }

        const initial = initialPartners.find(
          (p) =>
            p.id === idOrSlug ||
            p.slug === idOrSlug ||
            p.id === resolvedSlug ||
            p.slug === resolvedSlug
        );
        return initial || null;
      } catch (error) {
        logger.error("Error in fetchDbPartnerByIdOrSlug:", error);
        return initialPartners.find((p) => p.id === idOrSlug) || null;
      }
    },
    { ttlMs: 10 * 60 * 1000, tags: [PARTNERS_TAG, `partner-${idOrSlug}`] }
  );

/**
 * Fetch a single partner by ID or Slug with React cache().
 */
export const getPartnerById = cache(
  async (idOrSlug: string): Promise<Partner | null> => {
    if (!idOrSlug) return null;
    return fetchDbPartnerByIdOrSlug(idOrSlug.trim().toLowerCase());
  }
);

/**
 * Fetch resident consultant doctors practicing at a partner hospital.
 */
export const getDoctorsByPartnerId = async (partnerId: string): Promise<Doctor[]> =>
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
        logger.error("Error in getDoctorsByPartnerId:", error);
        return [];
      }
    },
    { ttlMs: 10 * 60 * 1000, tags: [DOCTORS_TAG, PARTNERS_TAG] }
  );

/**
 * Fetch related / recommended partner facilities in Feni.
 */
export const getRelatedPartners = async (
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
        logger.error("Error in getRelatedPartners:", error);
        return initialPartners
          .filter((p) => p.id !== currentId)
          .slice(0, limit);
      }
    },
    { ttlMs: 10 * 60 * 1000, tags: [PARTNERS_TAG] }
  );

/**
 * Lightweight Partner Lookup list for dropdowns, selectors, and bill recording.
 */
export const getPartnerLookupList = async (): Promise<PartnerLookupItem[]> =>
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
        logger.error("Error in getPartnerLookupList:", error);
        return [];
      }
    },
    { ttlMs: 15 * 60 * 1000, tags: [PARTNERS_TAG] }
  );
