export interface LabReportRangeItem {
  parameterBn: string;
  parameterEn: string;
  maleRangeBn: string;
  femaleRangeBn: string;
  childRangeBn?: string;
  unitBn: string;
  clinicalSignificanceBn: string;
}

export interface LabReportLifestyleGuideline {
  titleBn: string;
  category?: "diet" | "hydration" | "exercise" | "caution";
  tipsBn: string[];
}

export interface LabReportInterpretationData {
  titleBn: string;
  subtitleBn: string;
  summaryBn?: string;
  ranges: LabReportRangeItem[];
  lifestyleGuidelinesBn?: LabReportLifestyleGuideline[];
  warningSignsBn?: string[];
}

