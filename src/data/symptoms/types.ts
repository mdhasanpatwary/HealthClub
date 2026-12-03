export interface SymptomDiagnosticTest {
  testNameBn: string;
  testNameEn: string;
  purposeBn: string;
  regularPriceRangeBn: string;
  memberDiscountBn: string; // Strictly "১০-৩০% মেম্বার ছাড়"
  guideSlug?: string;
}

export interface SymptomFaq {
  qBn: string;
  aBn: string;
  qEn: string;
  aEn: string;
}

export interface SymptomItem {
  id: string;
  slug: string;
  guideSlug?: string;
  titleBn: string;
  titleEn: string;
  popularQueryBn: string;
  queryAliases: string[];
  bodyPartBn: string;
  bodyPartCategory:
    | "chest"
    | "head"
    | "abdomen"
    | "urinary"
    | "pediatric"
    | "skin"
    | "bones"
    | "women"
    | "ent"
    | "general";
  blufAnswerBn: string;
  specialtySlug: string;
  specialtyNameBn: string;
  specialtyNameEn: string;
  alternativeSpecialtySlug?: string;
  alternativeSpecialtyNameBn?: string;
  blufAnswerEn?: string;
  possibleCausesBn: string[];
  possibleCausesEn?: string[];
  initialActionsBn: string[];
  initialActionsEn?: string[];
  redFlagsBn: string[];
  redFlagsEn?: string[];
  emergencyActionTextBn: string;
  emergencyActionTextEn?: string;
  relatedTests: SymptomDiagnosticTest[];
  faqs: SymptomFaq[];
}

/**
 * Lightweight card projection DTO for /symptoms directory listing.
 * Strips heavy clinical arrays (relatedTests, bilingual faqs, possibleCausesBn, redFlagsBn)
 * to slash RSC payload by 95%+.
 */
export interface SymptomCardItem {
  id: string;
  slug: string;
  guideSlug?: string;
  titleBn: string;
  titleEn: string;
  popularQueryBn: string;
  queryAliases: string[];
  bodyPartBn: string;
  bodyPartCategory: SymptomItem["bodyPartCategory"];
  blufAnswerBn: string;
  specialtyNameBn: string;
}

export function toSymptomCardItem(item: SymptomItem): SymptomCardItem {
  return {
    id: item.id,
    slug: item.slug,
    guideSlug: item.guideSlug,
    titleBn: item.titleBn,
    titleEn: item.titleEn,
    popularQueryBn: item.popularQueryBn,
    queryAliases: item.queryAliases || [],
    bodyPartBn: item.bodyPartBn,
    bodyPartCategory: item.bodyPartCategory,
    blufAnswerBn:
      item.blufAnswerBn.length > 180
        ? `${item.blufAnswerBn.slice(0, 177).trimEnd()}...`
        : item.blufAnswerBn,
    specialtyNameBn: item.specialtyNameBn,
  };
}

export interface SymptomCategory {
  id: string;
  labelBn: string;
  iconName: string;
}
