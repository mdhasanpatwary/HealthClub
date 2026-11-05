export interface ReportParameter {
  id: string;
  nameBn: string;
  nameEn: string;
  specimen: string;
  maleRange: string;
  femaleRange: string;
  childRange?: string;
  unit: string;
  normalMin?: number;
  normalMax?: number;
  lowMeaningBn: string;
  highMeaningBn: string;
  criticalLow?: number;
  criticalHigh?: number;
  presets?: {
    labelBn: string;
    value: number;
    status: "normal" | "low" | "high" | "critical";
  }[];
}

export interface DiagnosticTestReport {
  slug: string;
  testId: string;
  nameBn: string;
  nameEn: string;
  aliases: string[];
  category: string;
  categoryNameBn: string;
  blufBn: string;
  blufEn: string;
  indicationOverviewBn: string;
  parameters: ReportParameter[];
  samplePreparation: {
    fastingRequired: boolean;
    fastingDurationBn?: string;
    sampleTypeBn: string;
    deliveryTimeBn: string;
    patientInstructionsBn: string;
  };
  causesOfAbnormal: {
    highTitleBn: string;
    highPointsBn: string[];
    lowTitleBn: string;
    lowPointsBn: string[];
  };
  redFlags: {
    warningTitleBn: string;
    symptoms: string[];
    emergencyAdviceBn: string;
  };
  lifestyleAndDietTips: string[];
  regularPriceRangeBn: string;
  memberBenefitBn: string;
  relevantDepartmentSlug: string;
  relevantDepartmentNameBn: string;
  targetKeywords: string[];
  faqs: {
    qBn: string;
    aBn: string;
    qEn: string;
    aEn: string;
  }[];
}

