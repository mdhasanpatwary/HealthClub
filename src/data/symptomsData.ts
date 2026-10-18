import { SymptomItem, SymptomCategory, SymptomDiagnosticTest, SymptomFaq } from "./symptoms/types";
import { SYMPTOM_CATEGORIES } from "./symptoms/categories";
import { internalSymptoms } from "./symptoms/internalSymptoms";
import { specialtySymptoms } from "./symptoms/specialtySymptoms";

export type { SymptomItem, SymptomCategory, SymptomDiagnosticTest, SymptomFaq };
export { SYMPTOM_CATEGORIES };

export const SYMPTOMS_DATA: SymptomItem[] = [
  ...internalSymptoms,
  ...specialtySymptoms,
];

export function getSymptomBySlug(slug: string): SymptomItem | undefined {
  return SYMPTOMS_DATA.find((item) => item.slug === slug);
}

export function getSymptomsByCategory(category: string): SymptomItem[] {
  if (category === "all") return SYMPTOMS_DATA;
  return SYMPTOMS_DATA.filter((item) => item.bodyPartCategory === category);
}
