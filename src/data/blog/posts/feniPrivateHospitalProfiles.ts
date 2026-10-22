import { DoctorSpecialtyGroup } from "@/types/blog";
import { FENI_PRIVATE_HOSPITAL_DOCTOR_GROUPS_PART1 } from "./feniPrivateHospitalProfilesPart1";
import { FENI_PRIVATE_HOSPITAL_DOCTOR_GROUPS_PART2 } from "./feniPrivateHospitalProfilesPart2";

export const FENI_PRIVATE_HOSPITAL_DOCTOR_GROUPS: DoctorSpecialtyGroup[] = [
  ...FENI_PRIVATE_HOSPITAL_DOCTOR_GROUPS_PART1,
  ...FENI_PRIVATE_HOSPITAL_DOCTOR_GROUPS_PART2,
];
