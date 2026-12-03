// Auto-generated bilingual English overlays for clinical symptoms.
export interface SymptomEnOverlay {
  blufAnswerEn: string;
  possibleCausesEn: string[];
  initialActionsEn: string[];
  redFlagsEn: string[];
  emergencyActionTextEn: string;
}

import { SYMPTOMS_EN_PART1 } from "./symptomsEnPart1";
import { SYMPTOMS_EN_PART2 } from "./symptomsEnPart2";

export const SYMPTOMS_EN_MAP: Record<string, SymptomEnOverlay> = {
  ...SYMPTOMS_EN_PART1,
  ...SYMPTOMS_EN_PART2,
};
