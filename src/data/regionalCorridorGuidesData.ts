import {
  RegionalCorridorItem,
  RegionalCorridorTransitOption,
  RegionalCorridorHospital,
  RegionalCorridorDiagnostic,
  RegionalCorridorReferralProtocol,
} from "./regionalCorridors/types";
import {
  SENBAG_BEGUMGANJ_CORRIDOR,
  COMPANIGANJ_BASURHAT_CORRIDOR,
} from "./regionalCorridors/noakhaliCorridors";
import {
  CHAUDDAGRAM_GUNABATI_CORRIDOR,
  MIRSHARAI_BARAIYARHAT_CORRIDOR,
} from "./regionalCorridors/cumillaCtgCorridors";

export type {
  RegionalCorridorItem,
  RegionalCorridorTransitOption,
  RegionalCorridorHospital,
  RegionalCorridorDiagnostic,
  RegionalCorridorReferralProtocol,
};

export const REGIONAL_CORRIDOR_CATALOG: RegionalCorridorItem[] = [
  SENBAG_BEGUMGANJ_CORRIDOR,
  CHAUDDAGRAM_GUNABATI_CORRIDOR,
  MIRSHARAI_BARAIYARHAT_CORRIDOR,
  COMPANIGANJ_BASURHAT_CORRIDOR,
];

/**
 * Returns regional corridor item by slug
 */
export function getRegionalCorridorBySlug(slug: string): RegionalCorridorItem | undefined {
  const normalized = slug.toLowerCase().trim();
  return REGIONAL_CORRIDOR_CATALOG.find((c) => c.slug === normalized);
}

/**
 * Check if slug is a regional corridor guide
 */
export function isRegionalCorridorSlug(slug: string): boolean {
  const normalized = slug.toLowerCase().trim();
  return REGIONAL_CORRIDOR_CATALOG.some((c) => c.slug === normalized);
}

/**
 * Returns all regional corridor slugs
 */
export function getAllRegionalCorridorSlugs(): string[] {
  return REGIONAL_CORRIDOR_CATALOG.map((c) => c.slug);
}

/**
 * Returns the other regional corridor guides for cross-linking cluster
 */
export function getRelatedRegionalCorridors(currentSlug: string): RegionalCorridorItem[] {
  const normalized = currentSlug.toLowerCase().trim();
  return REGIONAL_CORRIDOR_CATALOG.filter((c) => c.slug !== normalized);
}
