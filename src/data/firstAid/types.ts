export type FirstAidCategoryType =
  | "all"
  | "acute-poisoning"
  | "environmental"
  | "trauma-injury"
  | "respiratory-cardiac";

export type FirstAidSeverityLevel = "critical" | "high" | "urgent";

export interface FirstAidStep {
  stepNumber: number;
  titleBn: string;
  titleEn?: string;
  descriptionBn: string;
  descriptionEn?: string;
  isCritical?: boolean;
}

export interface FirstAidFaq {
  qBn: string;
  aBn: string;
  qEn: string;
  aEn: string;
}

export interface QuickTableRow {
  conditionFactorBn: string;
  doBn: string;
  dontBn: string;
}

export interface FirstAidLocalFacility {
  facilityNameBn: string;
  facilityTypeBn: string;
  addressBn: string;
  hotline: string;
  servicesBn: string;
}

export interface FirstAidProtocolItem {
  id: string;
  slug: string;
  category: FirstAidCategoryType;
  titleBn: string;
  titleEn: string;
  badgeBn: string;
  severityLevel: FirstAidSeverityLevel;
  voiceSearchQueryBn: string;
  searchAliases: string[];
  blufAnswerBn: string;
  blufAnswerEn: string;
  immediateActions: FirstAidStep[];
  prohibitedActions: string[];
  prohibitedActionsEn?: string[];
  redFlagSymptoms: string[];
  redFlagSymptomsEn?: string[];
  localFacilityGuidance: FirstAidLocalFacility;
  quickTableRows: QuickTableRow[];
  faqs: FirstAidFaq[];
}

export interface FirstAidCategoryMeta {
  id: FirstAidCategoryType;
  labelBn: string;
  labelEn: string;
  iconName: string;
  descriptionBn: string;
}
