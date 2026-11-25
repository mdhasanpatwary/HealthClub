export type HealthCategoryType =
  | "general"
  | "diabetes"
  | "cardiology"
  | "emergency"
  | "nutrition"
  | "pediatrics"
  | "maternal"
  | "lifestyle";

export interface HealthTipCardItem {
  slug: string;
  titleBn: string;
  titleEn: string;
  excerptBn: string;
  excerptEn: string;
  category: HealthCategoryType;
  categoryNameBn: string;
  readTimeBn: string;
  authorBn: string;
  authorEn: string;
}

export const HEALTH_CATEGORIES = [
  { id: "all", nameBn: "সব বিষয়", nameEn: "All Topics" },
  { id: "emergency", nameBn: "জরুরি ও ফার্স্ট এইড", nameEn: "Emergency & First Aid" },
  { id: "general", nameBn: "সাধারণ স্বাস্থ্য", nameEn: "General Health" },
  { id: "diabetes", nameBn: "ডায়াবেটিস ও হরমোন", nameEn: "Diabetes Care" },
  { id: "cardiology", nameBn: "হৃদরোগ ও রক্তচাপ", nameEn: "Cardiology & BP" },
  { id: "pediatrics", nameBn: "শিশু স্বাস্থ্য", nameEn: "Child Health" },
  { id: "maternal", nameBn: "নারী ও মাতৃত্ব", nameEn: "Maternal & Women" },
  { id: "lifestyle", nameBn: "লাইফস্টাইল ও ফিটনেস", nameEn: "Lifestyle & Fitness" },
  { id: "nutrition", nameBn: "পুষ্টি ও ডায়েট", nameEn: "Nutrition & Diet" },
] as const;

const clampText = (text: string, maxLen = 170) =>
  text.length > maxLen ? `${text.slice(0, maxLen - 3).trimEnd()}...` : text;

export function toHealthTipCardItem(article: {
  slug: string;
  titleBn: string;
  titleEn: string;
  excerptBn: string;
  excerptEn: string;
  category: HealthCategoryType;
  categoryNameBn: string;
  readTimeBn: string;
  authorBn: string;
  authorEn: string;
}): HealthTipCardItem {
  return {
    slug: article.slug,
    titleBn: article.titleBn,
    titleEn: article.titleEn,
    excerptBn: clampText(article.excerptBn, 170),
    excerptEn: clampText(article.excerptEn, 150),
    category: article.category,
    categoryNameBn: article.categoryNameBn,
    readTimeBn: article.readTimeBn,
    authorBn: article.authorBn,
    authorEn: article.authorEn,
  };
}
