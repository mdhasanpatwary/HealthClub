export interface SurgeryProcedureItem {
  id: string;
  nameBn: string;
  nameEn: string;
  categoryBn: string;
  categoryEn?: string;
  indicationsBn: string[];
  surgicalMethodBn: string;
  anesthesiaTypeBn: string;
  hospitalStayBn: string;
  recoveryTimelineBn: string;
  regularPriceRangeBn: string;
  healthClubBenefitBn: string; // Strictly "১০-৩০% মেম্বার ছাড়"
  procedureSummaryBn: string;
  preparationTipsBn: string[];
  postOpCareBn: string[];
  recommendedSpecialistsBn: string;
}

export interface PreOpPacTestItem {
  testNameBn: string;
  testNameEn: string;
  clinicalPurposeBn: string;
  timelineBn: string;
  regularPriceRangeBn: string;
  healthClubBenefitBn: string; // Strictly "১০-৩০% মেম্বার ছাড়"
  sampleTypeBn: string;
}

export interface NpoFastingGuidelineItem {
  foodCategoryBn: string;
  foodCategoryEn: string;
  minimumHoursBn: string;
  allowedItemsBn: string[];
  clinicalRationaleBn: string;
}

export interface SurgeryFacilityItem {
  nameBn: string;
  nameEn: string;
  typeBn: string;
  locationBn: string;
  phone: string;
  otCapabilitiesBn: string[];
  icuSupportBn: string;
  partnerStatus: boolean;
  healthClubDiscountBn: string; // Strictly "১০-৩০% মেম্বার ছাড়"
}

export interface SurgeryGuideData {
  titleBn: string;
  titleEn?: string;
  subtitleBn: string;
  subtitleEn?: string;
  blufSummaryBn: string;
  procedures: SurgeryProcedureItem[];
  pacProtocol: {
    titleBn: string;
    subtitleBn: string;
    clinicalNoticeBn: string;
    tests: PreOpPacTestItem[];
  };
  npoGuidelines: {
    titleBn: string;
    subtitleBn: string;
    rationaleBn: string;
    guidelines: NpoFastingGuidelineItem[];
  };
  emergencyOtWarningSignsBn: string[];
  feniPartnerFacilities: SurgeryFacilityItem[];
}

