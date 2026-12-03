import { Doctor } from "@/services/db";
import { detectUpazilaFromText } from "@/data/feniLocations";
import { transliterateBengaliToEnglish, getSpecialtySearchAliases, getChamberSearchAliases } from "@/lib/transliteration";
import { getDoctorSearchSynonyms } from "@/data/doctorSearchSynonyms";
import { getDoctorDiseaseKeywords } from "@/components/consultants/consultantData";
import { isDoctorAvailableToday, isAvailableOnDay } from "@/lib/doctorAvailability";
import {
  buildBilingualSearchIndex,
  normalizeBilingualText,
  type BilingualSearchIndex,
} from "@/lib/search/bilingualSearchMatcher";

export function normalizeBengaliQuery(str: string): string {
  return normalizeBilingualText(str);
}

export function isDiabetesDoctor(doc: Doctor): boolean {
  const text = `${doc.specialty} ${doc.department} ${doc.degrees || ""}`.toLowerCase();
  return text.includes("ডায়াবেটিস") || text.includes("diabetes") || text.includes("হরমোন") || text.includes("endocrine");
}

export interface EnrichedDoctor extends Doctor {
  resolvedUpazila: string;
  searchIndex: string;
  bilingualIndex: BilingualSearchIndex;
  isAvailableToday: boolean;
  isFridaySpecialist: boolean;
}

export function enrichDoctorForDirectory(doc: Doctor, todayIndex: number): EnrichedDoctor {
  const resolvedUpazila =
    doc.upazila || (doc.chamberAddress ? detectUpazilaFromText(doc.chamberAddress) : "feni-sadar");
  const transliteratedName = transliterateBengaliToEnglish(doc.name);
  const specialtyAliases = getSpecialtySearchAliases(`${doc.specialty} ${doc.department}`);
  const searchSynonyms = getDoctorSearchSynonyms(doc.specialty, doc.department);
  const chamberAliases = getChamberSearchAliases(doc);
  const diseaseKeywords = getDoctorDiseaseKeywords(doc);
  const multiChamberSearchText = Array.isArray(doc.chambers)
    ? doc.chambers.map((c) => `${c.chamberName || ""} ${c.chamberAddress || ""}`).join(" ")
    : "";
  const rawSearchable = `${doc.name} ${transliteratedName} ${doc.nameEn || ""} ${doc.slug || ""} ${doc.specialty} ${specialtyAliases} ${searchSynonyms} ${doc.degrees || ""} ${doc.designation || ""} ${doc.chamberName} ${doc.chamberAddress} ${multiChamberSearchText} ${chamberAliases} ${diseaseKeywords}`;
  const searchIndex = normalizeBengaliQuery(rawSearchable);
  const bilingualIndex = buildBilingualSearchIndex({
    primary: [doc.name, doc.nameEn || "", transliteratedName],
    aliases: [
      doc.slug || "",
      doc.specialty,
      specialtyAliases,
      searchSynonyms,
      chamberAliases,
      diseaseKeywords,
    ],
    secondary: [
      doc.degrees || "",
      doc.designation || "",
      doc.chamberName,
      doc.chamberAddress,
      multiChamberSearchText,
    ],
  });
  const isAvailableToday =
    isDoctorAvailableToday(doc) ||
    Boolean(
      doc.availableToday !== false &&
        doc.chambers?.some((c) => isAvailableOnDay(c.visitingDays, todayIndex))
    );
  const isFridaySpecialist =
    isAvailableOnDay(doc.visitingDays, 5) ||
    Boolean(doc.chambers?.some((c) => isAvailableOnDay(c.visitingDays, 5)));

  return {
    ...doc,
    resolvedUpazila,
    searchIndex,
    bilingualIndex,
    isAvailableToday,
    isFridaySpecialist,
  };
}

export function computeDoctorDirectoryCounts(doctors: EnrichedDoctor[]) {
  const deptMap: Record<string, number> = { all: doctors.length };
  const upzMap: Record<string, number> = { all: doctors.length };
  const dayMap: Record<string, number> = {
    all: doctors.length,
    today: 0,
    "0": 0, "1": 0, "2": 0, "3": 0, "4": 0, "5": 0, "6": 0,
  };
  let availableCount = 0;

  for (let i = 0; i < doctors.length; i++) {
    const doc = doctors[i];
    if (doc.isAvailableToday) {
      availableCount++;
      dayMap.today++;
    }
    for (let d = 0; d < 7; d++) {
      if (
        isAvailableOnDay(doc.visitingDays, d) ||
        Boolean(doc.chambers?.some((c) => isAvailableOnDay(c.visitingDays, d)))
      ) {
        dayMap[String(d)]++;
      }
    }
    const dept = doc.department || "other";
    deptMap[dept] = (deptMap[dept] || 0) + 1;
    if (isDiabetesDoctor(doc)) {
      deptMap["diabetes"] = (deptMap["diabetes"] || 0) + 1;
    }
    const upz = doc.resolvedUpazila || "feni-sadar";
    upzMap[upz] = (upzMap[upz] || 0) + 1;
  }

  return {
    departmentCounts: deptMap,
    upazilaCounts: upzMap,
    availableTodayCount: availableCount,
    dayCounts: dayMap,
  };
}
