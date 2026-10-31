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
  possibleCausesBn: string[];
  initialActionsBn: string[];
  redFlagsBn: string[];
  emergencyActionTextBn: string;
  relatedTests: SymptomDiagnosticTest[];
  faqs: SymptomFaq[];
}

export interface SymptomCategory {
  id: string;
  labelBn: string;
  iconName: string;
}
