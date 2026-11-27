import "server-only";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { Doctor, Partner } from "@/services/db";
import { initialDoctors } from "@/services/initialDoctors";
import fallbackDoctors from "@/data/feniUniqueDoctors.json";
import { generateDoctorSlug } from "@/lib/slugify";
import { logger } from "@/lib/logger";
import { withMemoryCache } from "@/lib/memoryCache";
import { cache } from "react";
import { distributeDoctorsFairly } from "@/lib/doctorDistribution";
import {
  formatDoctor,
  DOCTOR_CARD_SELECT_FIELDS,
  DOCTOR_FULL_SELECT_FIELDS,
  type PrismaDoctorRecord,
} from "@/lib/doctorFormat";
import { DOCTOR_SLUG_ALIASES, resolveCanonicalDoctorSlug } from "@/data/doctorSlugAliases";
import {
  resolveCanonicalDepartment,
  matchDoctorQuery,
} from "@/data/doctorSearchSynonyms";

const DOCTORS_TAG = "doctors";

// Pre-index fallback doctors for instant O(1) resolution
const FALLBACK_DOCTORS_LOOKUP = new Map<string, Doctor>();
function registerFallbackDoctor(doc: Doctor) {
  if (doc.id) FALLBACK_DOCTORS_LOOKUP.set(doc.id.toLowerCase(), doc);
  if (doc.slug) FALLBACK_DOCTORS_LOOKUP.set(doc.slug.toLowerCase(), doc);
  if (doc.name) FALLBACK_DOCTORS_LOOKUP.set(doc.name.toLowerCase(), doc);
  if (doc.nameEn) FALLBACK_DOCTORS_LOOKUP.set(doc.nameEn.toLowerCase(), doc);
}

for (const d of initialDoctors) {
  registerFallbackDoctor(d);
}
for (const raw of fallbackDoctors as unknown as PrismaDoctorRecord[]) {
  const formatted = formatDoctor(raw);
  registerFallbackDoctor(formatted);
}

const fetchDoctorsCached = async (): Promise<Doctor[]> => {
  try {
    return await withMemoryCache(
      "doctors-list",
      async (): Promise<Doctor[]> => {
        if (!prisma?.doctor) {
          throw new Error("Prisma doctor delegate unavailable");
        }

        const data = await prisma.doctor.findMany({
          where: { isActive: true },
          orderBy: { createdAt: "desc" },
          select: DOCTOR_CARD_SELECT_FIELDS,
        });

        const formatted = data.map(formatDoctor);
        return distributeDoctorsFairly(formatted);
      },
      { ttlMs: 10 * 60 * 1000, tags: [DOCTORS_TAG] }
    );
  } catch (error) {
    logger.error("Error in getDoctors:", error);
    return [];
  }
};

/**
 * Data Access Layer: Fetch all active doctors.
 */
export async function getDoctors(): Promise<Doctor[]> {
  return fetchDoctorsCached();
}

/**
 * Fetch active doctors by department with caching.
 */
const fetchDoctorsByDepartmentCached = async (department: string): Promise<Doctor[]> =>
  withMemoryCache(
    `doctors-by-department-${department}`,
    async (): Promise<Doctor[]> => {
      try {
        if (!prisma?.doctor) {
          return [];
        }

        const normalizedDept = (department || "").trim().toLowerCase();
        if (!normalizedDept || normalizedDept === "all") {
          return getDoctors();
        }

        const canonicalDept = resolveCanonicalDepartment(normalizedDept) || normalizedDept;
        let whereClause: Prisma.DoctorWhereInput;

        if (canonicalDept === "diabetes" || normalizedDept === "diabetes") {
          whereClause = {
            isActive: true,
            OR: [
              { department: "diabetes" },
              { specialty: { contains: "diabetes", mode: "insensitive" } },
              { specialty: { contains: "ডায়াবেটিস" } },
              { specialty: { contains: "ডায়াবেটিস" } },
              { specialty: { contains: "হরমোন" } },
              { specialty: { contains: "hormone", mode: "insensitive" } },
              { specialty: { contains: "থাইরয়েড" } },
              { specialty: { contains: "থাইরয়েড" } },
              { specialty: { contains: "endocrin", mode: "insensitive" } },
            ],
          };
        } else if (canonicalDept !== normalizedDept) {
          whereClause = {
            isActive: true,
            OR: [
              { department: canonicalDept },
              { department: normalizedDept },
            ],
          };
        } else {
          whereClause = {
            department: canonicalDept,
            isActive: true,
          };
        }

        const data = await prisma.doctor.findMany({
          where: whereClause,
          orderBy: { createdAt: "desc" },
          select: DOCTOR_CARD_SELECT_FIELDS,
        });

        const formatted = data.map(formatDoctor);
        return distributeDoctorsFairly(formatted);
      } catch (error) {
        logger.error(`Error in getDoctorsByDepartment(${department}):`, error);
        return [];
      }
    },
    { ttlMs: 10 * 60 * 1000, tags: [DOCTORS_TAG] }
  );

export async function getDoctorsByDepartment(department: string): Promise<Doctor[]> {
  return fetchDoctorsByDepartmentCached(department);
}

/**
 * Fetch doctor image on-demand.
 */
export async function getDoctorImage(id: string): Promise<string | null> {
  try {
    const doc = await prisma.doctor.findUnique({
      where: { id },
      select: { imageUrl: true },
    });
    return doc?.imageUrl || null;
  } catch (error) {
    logger.error("Error in getDoctorImage:", error);
    return null;
  }
}

const fetchDbDoctorByIdOrSlug = (idOrSlug: string) => {
  const normalizedKey = (idOrSlug || "").trim().toLowerCase();
  return withMemoryCache(
    `doctor-by-id-or-slug-${normalizedKey}`,
    async (): Promise<(Doctor & { partner?: Partner | null }) | null> => {
      try {
        if (!prisma?.doctor || !idOrSlug) {
          return null;
        }

        let decoded = idOrSlug;
        try {
          decoded = decodeURIComponent(idOrSlug);
        } catch {
          // Keep original
        }

        const normalizedKey = decoded.toLowerCase().trim();
        const canonicalFromResolver = resolveCanonicalDoctorSlug(idOrSlug);
        const resolvedSlug =
          canonicalFromResolver ||
          DOCTOR_SLUG_ALIASES[normalizedKey] ||
          DOCTOR_SLUG_ALIASES[idOrSlug.toLowerCase().trim()] ||
          decoded;

        const asciiSlug = generateDoctorSlug(resolvedSlug);
        const candidateKeys = Array.from(
          new Set([resolvedSlug, asciiSlug, decoded, idOrSlug].filter(Boolean))
        );

        const partnerSelect = {
          select: {
            id: true,
            slug: true,
            name: true,
            category: true,
            address: true,
            discount: true,
            phone: true,
            logoText: true,
            mapLink: true,
            imageUrl: true,
            emergencyPhone: true,
            workingHours: true,
            departmentDiscounts: true,
            upazila: true,
          },
        };

        const doctorWithPartnerSelect = {
          ...DOCTOR_FULL_SELECT_FIELDS,
          partner: partnerSelect,
        };

        let d = await prisma.doctor.findFirst({
          where: {
            OR: [
              { slug: { in: candidateKeys } },
              { id: { in: candidateKeys } },
            ],
          },
          select: doctorWithPartnerSelect,
        });

        if (!d) {
          d = await prisma.doctor.findFirst({
            where: {
              OR: [
                { name: decoded },
                { nameEn: { equals: decoded, mode: "insensitive" } },
              ],
            },
            select: doctorWithPartnerSelect,
          });
        }

        if (d) {
          return {
            ...formatDoctor(d),
            partner: d.partner
              ? {
                  id: d.partner.id,
                  slug: d.partner.slug || undefined,
                  name: d.partner.name,
                  category: d.partner.category as "hospital" | "diagnostic" | "pharmacy",
                  address: d.partner.address,
                  discount: d.partner.discount,
                  phone: d.partner.phone,
                  logoText: d.partner.logoText,
                  mapLink: d.partner.mapLink || undefined,
                  imageUrl: d.partner.imageUrl || undefined,
                  emergencyPhone: d.partner.emergencyPhone || undefined,
                  workingHours: d.partner.workingHours || undefined,
                  departmentDiscounts: d.partner.departmentDiscounts || undefined,
                  upazila: d.partner.upazila || "feni-sadar",
                }
              : undefined,
          };
        }

        const match =
          FALLBACK_DOCTORS_LOOKUP.get(resolvedSlug.toLowerCase()) ||
          FALLBACK_DOCTORS_LOOKUP.get(asciiSlug.toLowerCase()) ||
          FALLBACK_DOCTORS_LOOKUP.get(decoded.toLowerCase()) ||
          FALLBACK_DOCTORS_LOOKUP.get(idOrSlug.toLowerCase());

        return match ? { ...match, partner: null } : null;
      } catch (error) {
        logger.error("Error in fetchDbDoctorByIdOrSlug:", error);
        return null;
      }
    },
    { ttlMs: 10 * 60 * 1000, tags: [DOCTORS_TAG, `doctor-${normalizedKey}`] }
  );
};

const fetchDoctorByIdCached = cache(
  async (
    idOrSlug: string
  ): Promise<(Doctor & { partner?: Partner | null }) | null> => {
    if (!idOrSlug) return null;
    return fetchDbDoctorByIdOrSlug(idOrSlug);
  }
);

export async function getDoctorById(
  idOrSlug: string
): Promise<(Doctor & { partner?: Partner | null }) | null> {
  return fetchDoctorByIdCached(idOrSlug);
}

const fetchRelatedDoctorsCached = async (
  department: string,
  excludeDoctorId: string,
  limit = 3
): Promise<Doctor[]> =>
  withMemoryCache(
    `related-doctors-${department}-${excludeDoctorId}-${limit}`,
    async (): Promise<Doctor[]> => {
      try {
        if (!prisma?.doctor) {
          return [];
        }

        const data = await prisma.doctor.findMany({
          where: {
            department,
            id: { not: excludeDoctorId },
            isActive: true,
          },
          take: limit,
          orderBy: { createdAt: "desc" },
          select: DOCTOR_CARD_SELECT_FIELDS,
        });

        return data.map(formatDoctor);
      } catch (error) {
        logger.error("Error in getRelatedDoctors:", error);
        return [];
      }
    },
    { ttlMs: 10 * 60 * 1000, tags: [DOCTORS_TAG] }
  );

export async function getRelatedDoctors(
  department: string,
  excludeDoctorId: string,
  limit = 3
): Promise<Doctor[]> {
  return fetchRelatedDoctorsCached(department, excludeDoctorId, limit);
}

export interface DoctorSitemapEntry {
  id: string;
  slug: string | null;
  department: string | null;
  upazila: string | null;
  createdAt: string | null;
  imageUrl: string | null;
  isActive: boolean;
}

const fetchDoctorSitemapEntriesCached = async (): Promise<DoctorSitemapEntry[]> =>
  withMemoryCache(
    "doctor-sitemap-entries-v2",
    async (): Promise<DoctorSitemapEntry[]> => {
      try {
        if (!prisma?.doctor) {
          return [];
        }

        const rows = await prisma.doctor.findMany({
          where: { isActive: true },
          select: {
            id: true,
            slug: true,
            department: true,
            upazila: true,
            createdAt: true,
            imageUrl: true,
            isActive: true,
          },
          orderBy: { createdAt: "desc" },
        });

        if (rows && rows.length > 0) {
          return rows.map((r) => ({
            id: r.id,
            slug: r.slug,
            department: r.department,
            upazila: r.upazila,
            createdAt: r.createdAt ? r.createdAt.toISOString() : null,
            imageUrl: r.imageUrl,
            isActive: r.isActive,
          }));
        }
      } catch (error) {
        logger.warn("Error fetching doctor sitemap entries from DB, using fallback:", error);
      }

      return Array.from(FALLBACK_DOCTORS_LOOKUP.values())
        .filter((d) => d.isActive !== false)
        .map((d) => ({
          id: d.id,
          slug: d.slug || null,
          department: d.department || null,
          upazila: d.upazila || null,
          createdAt: typeof d.createdAt === "string" ? d.createdAt : null,
          imageUrl: d.imageUrl || null,
          isActive: true,
        }));
    },
    { ttlMs: 15 * 60 * 1000, tags: [DOCTORS_TAG] }
  );

export async function getDoctorSitemapEntries(): Promise<DoctorSitemapEntry[]> {
  return fetchDoctorSitemapEntriesCached();
}

export async function searchDoctors(
  query: string,
  options?: {
    department?: string;
    upazila?: string;
    limit?: number;
  }
): Promise<Doctor[]> {
  const allDoctors = await getDoctors();
  if (!query?.trim() && !options?.department && !options?.upazila) {
    return options?.limit ? allDoctors.slice(0, options.limit) : allDoctors;
  }

  const normalizedQuery = (query || "").trim();
  const canonicalDept = options?.department && options.department !== "all"
    ? resolveCanonicalDepartment(options.department) || options.department.toLowerCase()
    : null;

  const filtered = allDoctors.filter((doc) => {
    if (canonicalDept) {
      const docDept = (doc.department || "").toLowerCase();
      if (docDept !== canonicalDept && docDept !== options?.department?.toLowerCase()) {
        return false;
      }
    }

    if (options?.upazila && options.upazila !== "all") {
      const docUpazila = doc.upazila || "feni-sadar";
      if (docUpazila !== options.upazila) {
        return false;
      }
    }

    if (normalizedQuery) {
      const multiChambers = Array.isArray(doc.chambers)
        ? doc.chambers.map((c) => `${c.chamberName || ""} ${c.chamberAddress || ""}`).join(" ")
        : "";
      const rawSearchable = `${doc.name} ${doc.nameEn || ""} ${doc.specialty || ""} ${doc.department || ""} ${doc.degrees || ""} ${doc.designation || ""} ${doc.chamberName || ""} ${doc.chamberAddress || ""} ${multiChambers}`;
      return matchDoctorQuery(rawSearchable, normalizedQuery);
    }

    return true;
  });

  return options?.limit ? filtered.slice(0, options.limit) : filtered;
}
