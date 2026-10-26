import { HospitalComparisonItem } from "../../src/types/blog";
import { FENI_HOSPITAL_TABLE_PART1 } from "./feniHospitalTablePart1";
import { FENI_HOSPITAL_TABLE_PART2 } from "./feniHospitalTablePart2";

/**
 * Master Comparison Table combining Part 1 and Part 2 (61 facilities).
 * Cleanly separated to ensure strict adherence to the 500-line limit per file.
 */
export const FENI_ALL_HOSPITALS_COMPARISON_TABLE: HospitalComparisonItem[] = [
  ...FENI_HOSPITAL_TABLE_PART1,
  ...FENI_HOSPITAL_TABLE_PART2,
];
