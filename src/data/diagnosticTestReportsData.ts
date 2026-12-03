import { DiagnosticTestReport, ReportParameter } from "./diagnosticReports/types";
import { BLOOD_REPORTS } from "./diagnosticReports/bloodReports";
import { BIOCHEM_REPORTS } from "./diagnosticReports/biochemReports";
import { SPECIAL_REPORTS } from "./diagnosticReports/specialReports";
import { CARDIAC_ENDOCRINE_REPORTS } from "./diagnosticReports/cardiacEndocrineReports";
import { METABOLIC_HEMATOLOGY_REPORTS } from "./diagnosticReports/metabolicHematologyReports";
import { INFECTION_NUTRITION_REPORTS } from "./diagnosticReports/infectionNutritionReports";

export type { DiagnosticTestReport, ReportParameter };

export const ALL_DIAGNOSTIC_REPORTS: DiagnosticTestReport[] = [
  ...BLOOD_REPORTS,
  ...BIOCHEM_REPORTS,
  ...SPECIAL_REPORTS,
  ...CARDIAC_ENDOCRINE_REPORTS,
  ...METABOLIC_HEMATOLOGY_REPORTS,
  ...INFECTION_NUTRITION_REPORTS,
];

/**
 * Find test report explainer by exact slug or testId alias.
 */
export function getTestReportBySlug(slug: string): DiagnosticTestReport | undefined {
  return ALL_DIAGNOSTIC_REPORTS.find(
    (report) => report.slug === slug || report.testId === slug
  );
}

/**
 * Returns all pillar lab test report slugs for static generation.
 */
export function getAllReportSlugs(): string[] {
  return ALL_DIAGNOSTIC_REPORTS.map((report) => report.slug);
}

/**
 * Checks whether a given slug belongs to the expanded detailed diagnostic test report explainer set (28+ tests).
 */
export function isPillarLabReport(slug: string): boolean {
  return ALL_DIAGNOSTIC_REPORTS.some(
    (report) => report.slug === slug || report.testId === slug
  );
}

