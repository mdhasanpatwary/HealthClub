import { DiagnosticTestReport, ReportParameter } from "./diagnosticReports/types";
import { BLOOD_REPORTS } from "./diagnosticReports/bloodReports";
import { BIOCHEM_REPORTS } from "./diagnosticReports/biochemReports";
import { SPECIAL_REPORTS } from "./diagnosticReports/specialReports";

export type { DiagnosticTestReport, ReportParameter };

export const ALL_DIAGNOSTIC_REPORTS: DiagnosticTestReport[] = [
  ...BLOOD_REPORTS,
  ...BIOCHEM_REPORTS,
  ...SPECIAL_REPORTS,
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
 * Checks whether a given slug is one of the top 10 nationwide interpretation reports.
 */
export function isPillarLabReport(slug: string): boolean {
  return ALL_DIAGNOSTIC_REPORTS.some(
    (report) => report.slug === slug || report.testId === slug
  );
}

