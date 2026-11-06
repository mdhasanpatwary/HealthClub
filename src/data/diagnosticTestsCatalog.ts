import {
  DiagnosticTestCategory,
  DiagnosticCategoryMeta,
  DiagnosticTestItem,
  DiagnosticTestCardItem,
  toDiagnosticTestCardItem,
  DIAGNOSTIC_CATEGORIES,
} from "./diagnosticTests/types";
import { BLOOD_HEMATOLOGY_TESTS } from "./diagnosticTests/bloodHematology";
import { PATHOLOGY_BIOCHEM_TESTS } from "./diagnosticTests/pathologyBiochem";
import { RADIOLOGY_IMAGING_TESTS } from "./diagnosticTests/radiologyImaging";
import { ULTRASOUND_SONOGRAPHY_TESTS } from "./diagnosticTests/ultrasoundSonography";
import { CARDIAC_TESTS } from "./diagnosticTests/cardiacTests";
import { HORMONES_ENDOCRINE_TESTS } from "./diagnosticTests/hormonesEndocrine";
import {
  ENDOSCOPY_TESTS,
  CULTURE_BIOPSY_TESTS,
} from "./diagnosticTests/cultureEndoscopyBiopsy";
import { DIAGNOSTIC_TEST_GUIDE_MAP } from "./diagnosticTests/diagnosticGuideMapping";

export type {
  DiagnosticTestCategory,
  DiagnosticCategoryMeta,
  DiagnosticTestItem,
  DiagnosticTestCardItem,
};
export { DIAGNOSTIC_CATEGORIES, toDiagnosticTestCardItem };

const RAW_DIAGNOSTIC_TESTS: DiagnosticTestItem[] = [
  ...BLOOD_HEMATOLOGY_TESTS,
  ...PATHOLOGY_BIOCHEM_TESTS,
  ...RADIOLOGY_IMAGING_TESTS,
  ...ULTRASOUND_SONOGRAPHY_TESTS,
  ...CARDIAC_TESTS,
  ...HORMONES_ENDOCRINE_TESTS,
  ...ENDOSCOPY_TESTS,
  ...CULTURE_BIOPSY_TESTS,
];

/**
 * Master catalog of 62 high-demand clinical pathology & radiology investigations in Feni Sadar.
 * Strictly complies with Health Club pricing & discount guidelines:
 * - NEVER shows fixed discounted Taka amounts
 * - All member benefits communicate "১০-৩০% মেম্বার ছাড়"
 * - All partner facility links point exclusively to verified Feni Sadar institutions.
 * - Every test item is enriched with corresponding pillar lab report interpretation guides.
 */
export const ALL_DIAGNOSTIC_TESTS: DiagnosticTestItem[] = RAW_DIAGNOSTIC_TESTS.map((test) => {
  const guide = DIAGNOSTIC_TEST_GUIDE_MAP[test.id];
  return {
    ...test,
    guideSlug: test.guideSlug || guide?.slug,
    guideTitleBn: test.guideTitleBn || guide?.titleBn,
  };
});

/**
 * Find single diagnostic test item by slug.
 */
export function getDiagnosticTestBySlug(slug: string): DiagnosticTestItem | undefined {
  return ALL_DIAGNOSTIC_TESTS.find((test) => test.slug === slug || test.id === slug);
}

/**
 * Filter diagnostic tests by category.
 */
export function getDiagnosticTestsByCategory(
  category: DiagnosticTestCategory | "all"
): DiagnosticTestItem[] {
  if (category === "all") return ALL_DIAGNOSTIC_TESTS;
  return ALL_DIAGNOSTIC_TESTS.filter((test) => test.category === category);
}

/**
 * Retrieve high-intent popular diagnostic tests for prominent display.
 */
export function getPopularDiagnosticTests(): DiagnosticTestItem[] {
  return ALL_DIAGNOSTIC_TESTS.filter((test) => test.popular);
}

/**
 * Count tests per category for responsive count badges.
 */
export function getDiagnosticCategoryCounts(): Record<string, number> {
  const counts: Record<string, number> = {
    all: ALL_DIAGNOSTIC_TESTS.length,
  };

  DIAGNOSTIC_CATEGORIES.forEach((cat) => {
    counts[cat.id] = ALL_DIAGNOSTIC_TESTS.filter((t) => t.category === cat.id).length;
  });

  return counts;
}
