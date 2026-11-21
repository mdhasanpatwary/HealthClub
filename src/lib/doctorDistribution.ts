import { Doctor } from "@/services/db";
import { getDoctorChambers } from "@/lib/doctorChamberUtils";

/**
 * Checks if two chamber names represent the same physical facility
 */
function isSameChamber(nameA?: string | null, nameB?: string | null): boolean {
  if (!nameA || !nameB) return false;
  const normA = nameA.toLowerCase().replace(/[\s.,/#!$%^&*;:{}=\-_`~()]/g, "");
  const normB = nameB.toLowerCase().replace(/[\s.,/#!$%^&*;:{}=\-_`~()]/g, "");
  if (!normA || !normB) return false;
  return normA === normB || normA.includes(normB) || normB.includes(normA);
}

/**
 * Safely extracts a numeric timestamp from string or Date
 */
function getTimestamp(d?: string | Date | null): number {
  if (!d) return 0;
  const time = new Date(d).getTime();
  return isNaN(time) ? 0 : time;
}

/**
 * Distributes doctors fairly using round-robin interleaving across partners.
 * 
 * 1. Groups partner-affiliated doctors by `partnerId`.
 * 2. Sorts doctors within each partner by `createdAt: desc` (newest first).
 * 3. Sorts partner groups by the timestamp of their most recently added doctor.
 * 4. Interleaves doctors round-robin (Round 1: 1st doctor from each partner,
 *    Round 2: 2nd doctor from each partner, etc.).
 * 5. Appends non-partner (independent) doctors (newest first) after partner doctors.
 * 
 * This ensures that when partner hospitals and diagnostic centers add doctors,
 * their doctors are fairly represented in the initial slots without any single
 * partner monopolizing the view.
 */
export function distributeDoctorsFairly(doctors: Doctor[]): Doctor[] {
  if (!doctors || doctors.length <= 1) {
    return doctors || [];
  }

  // Deduplicate doctors: if the same doctor exists multiple times, prefer partner-linked or complete chamber entries
  const dedupedDoctors: Doctor[] = [];
  const seenDoctorKeys = new Map<string, number>();

  for (const doc of doctors) {
    const cleanKey = (doc.name || "")
      .replace(/^(ডাঃ|ডা\.|ডাক্তার|সহকারী অধ্যাপক ডা\.|সহকারী অধ্যাপক ডাঃ|অধ্যাপক ডা\.|অধ্যাপক ডাঃ)\s*/i, "")
      .replace(/\s+/g, "")
      .toLowerCase();

    if (!cleanKey) {
      dedupedDoctors.push(doc);
      continue;
    }

    if (seenDoctorKeys.has(cleanKey)) {
      const existingIdx = seenDoctorKeys.get(cleanKey)!;
      const existing = dedupedDoctors[existingIdx];

      // Prefer partner-linked doctor or complete chamber entry as primary base
      const preferDoc =
        (!existing.partnerId && doc.partnerId) ||
        (!existing.chamberName?.trim() && doc.chamberName?.trim());
      const base = preferDoc ? { ...doc } : { ...existing };
      const secondary = preferDoc ? existing : doc;

      // Merge chambers without dropping multi-chamber practices
      const baseChambers = getDoctorChambers(base);
      const secondaryChambers = getDoctorChambers(secondary);

      const mergedChambers = [...baseChambers];
      for (const ch of secondaryChambers) {
        if (!ch.chamberName?.trim()) continue;
        const exists = mergedChambers.some((c) => isSameChamber(c.chamberName, ch.chamberName));
        if (!exists) {
          mergedChambers.push(ch);
        }
      }

      if (mergedChambers.length > 1) {
        base.chambers = mergedChambers;
      }

      // Merge visiting days so availability matches across all chambers
      if (secondary.visitingDays && !base.visitingDays?.includes(secondary.visitingDays)) {
        base.visitingDays = `${base.visitingDays || ""} • ${secondary.visitingDays}`.trim();
      }

      dedupedDoctors[existingIdx] = base;
    } else {
      seenDoctorKeys.set(cleanKey, dedupedDoctors.length);
      dedupedDoctors.push(doc);
    }
  }

  const partnerGroups = new Map<string, Doctor[]>();
  const independentDoctors: Doctor[] = [];

  for (const doc of dedupedDoctors) {
    const pId = doc.partnerId?.trim();
    if (pId) {
      const group = partnerGroups.get(pId) || [];
      group.push(doc);
      partnerGroups.set(pId, group);
    } else {
      independentDoctors.push(doc);
    }
  }

  // Sort doctors within each partner group: newest created first
  for (const group of partnerGroups.values()) {
    group.sort((a, b) => getTimestamp(b.createdAt) - getTimestamp(a.createdAt));
  }

  // Sort independent doctors: newest created first
  independentDoctors.sort((a, b) => getTimestamp(b.createdAt) - getTimestamp(a.createdAt));

  // Sort partner order by the recency of their newest doctor
  const sortedPartnerIds = Array.from(partnerGroups.keys()).sort((pA, pB) => {
    const latestA = partnerGroups.get(pA)?.[0]?.createdAt;
    const latestB = partnerGroups.get(pB)?.[0]?.createdAt;
    return getTimestamp(latestB) - getTimestamp(latestA);
  });

  // Interleave one doctor from each partner per round
  const distributedPartnerDoctors: Doctor[] = [];
  let hasMore = true;
  let round = 0;

  while (hasMore) {
    hasMore = false;
    for (const pId of sortedPartnerIds) {
      const group = partnerGroups.get(pId);
      if (group && round < group.length) {
        distributedPartnerDoctors.push(group[round]);
        hasMore = true;
      }
    }
    round++;
  }

  // Combine: Partner doctors in fair round-robin order + Independent doctors
  return [...distributedPartnerDoctors, ...independentDoctors];
}
