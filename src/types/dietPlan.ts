export interface DietMealOption {
  nameBn: string;
  portionBn?: string;
  noteBn?: string;
}

export interface DietMealScheduleItem {
  mealTimeBn: string;
  mealTimeEn?: string;
  recommendedOptionsBn: DietMealOption[];
  avoidBn?: string[];
  tipsBn?: string;
}

export interface DietFoodCategoryItem {
  categoryTitleBn: string;
  type: "avoid" | "moderate" | "safe";
  itemsBn: string[];
  reasonBn?: string;
}

export interface DietLifestyleGuideline {
  titleBn: string;
  tipsBn: string[];
}

export interface DietPlanData {
  titleBn: string;
  conditionBn: string;
  targetAudienceBn?: string;
  dailyCalorieTargetBn?: string;
  plateMethodBn?: string;
  dailySchedule: DietMealScheduleItem[];
  foodMatrix: DietFoodCategoryItem[];
  lifestyleGuidelinesBn?: DietLifestyleGuideline[];
  bmdcReviewerNoticeBn?: string;
}

