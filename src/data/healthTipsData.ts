import { EMERGENCY_HEALTH_TIPS } from "./health-tips/emergencyTips";
import { CHRONIC_CARE_HEALTH_TIPS } from "./health-tips/chronicCareTips";
import { WELLNESS_HEALTH_TIPS } from "./health-tips/wellnessTips";
import { SPECIALIZED_CARE_HEALTH_TIPS } from "./health-tips/specializedCareTips";
import { CLINICAL_WELLNESS_HEALTH_TIPS } from "./health-tips/clinicalWellnessTips";
import { NUTRITION_DIET_HEALTH_TIPS } from "./health-tips/nutritionDietTips";
import { SEASONAL_HEALTH_TIPS } from "./health-tips/seasonalHealthTips";

import {
  HEALTH_CATEGORIES,
  HealthCategoryType,
  HealthTipCardItem,
  toHealthTipCardItem,
} from "./healthTipsMeta";

export { HEALTH_CATEGORIES, toHealthTipCardItem };
export type { HealthCategoryType, HealthTipCardItem };

export interface HealthTipArticle {
  slug: string;
  titleBn: string;
  titleEn: string;
  excerptBn: string;
  excerptEn: string;
  category: HealthCategoryType;
  categoryNameBn: string;
  categoryNameEn: string;
  readTimeBn: string;
  readTimeEn: string;
  publishedDate: string;
  authorBn: string;
  authorEn: string;
  keyTakeawaysBn: string[];
  keyTakeawaysEn: string[];
  contentBn: string[];
  contentEn: string[];
  relatedSpecialty: string;
  coverImage?: string;
}

export const HEALTH_TIPS_ARTICLES: HealthTipArticle[] = [
  ...EMERGENCY_HEALTH_TIPS,
  ...CHRONIC_CARE_HEALTH_TIPS,
  ...WELLNESS_HEALTH_TIPS,
  ...SPECIALIZED_CARE_HEALTH_TIPS,
  ...CLINICAL_WELLNESS_HEALTH_TIPS,
  ...NUTRITION_DIET_HEALTH_TIPS,
  ...SEASONAL_HEALTH_TIPS,
];
