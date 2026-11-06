import {
  SymptomItem,
  SymptomCardItem,
  toSymptomCardItem,
  SymptomCategory,
  SymptomDiagnosticTest,
  SymptomFaq,
} from "./symptoms/types";
import { SYMPTOM_CATEGORIES } from "./symptoms/categories";
import { chestSymptoms } from "./symptoms/chestSymptoms";
import { abdomenSymptoms } from "./symptoms/abdomenSymptoms";
import { urinarySymptoms } from "./symptoms/urinarySymptoms";
import { headNeuroSymptoms } from "./symptoms/headNeuroSymptoms";
import { pediatricSymptoms } from "./symptoms/pediatricSymptoms";
import { bonesJointsSymptoms } from "./symptoms/bonesJointsSymptoms";
import { womenSymptoms } from "./symptoms/womenSymptoms";
import { skinSymptoms } from "./symptoms/skinSymptoms";
import { entEyeSymptoms } from "./symptoms/entEyeSymptoms";
import { generalEndocrineSymptoms } from "./symptoms/generalEndocrineSymptoms";

export type {
  SymptomItem,
  SymptomCardItem,
  SymptomCategory,
  SymptomDiagnosticTest,
  SymptomFaq,
};
export { SYMPTOM_CATEGORIES, toSymptomCardItem };

export const SYMPTOMS_DATA: SymptomItem[] = [
  ...chestSymptoms,
  ...abdomenSymptoms,
  ...urinarySymptoms,
  ...headNeuroSymptoms,
  ...pediatricSymptoms,
  ...bonesJointsSymptoms,
  ...womenSymptoms,
  ...skinSymptoms,
  ...entEyeSymptoms,
  ...generalEndocrineSymptoms,
];

export function getSymptomBySlug(slug: string): SymptomItem | undefined {
  return SYMPTOMS_DATA.find((item) => item.slug === slug);
}

export function getSymptomsByCategory(category: string): SymptomItem[] {
  if (!category || category === "all") return SYMPTOMS_DATA;
  return SYMPTOMS_DATA.filter((item) => item.bodyPartCategory === category);
}
