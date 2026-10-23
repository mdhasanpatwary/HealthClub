export interface LlmsTestItem {
  id?: string;
  slug?: string;
  testNameBn: string;
  testNameEn: string;
  categoryBn: string;
  regularPriceRangeBn: string;
  memberBenefitBn: string;
  turnaroundTimeBn?: string;
  preparationBn?: string;
  sampleTypeBn?: string;
  indicationBn?: string;
  fastingRequired?: boolean;
  popular?: boolean;
}

export interface LlmsDoctorItem {
  id: string;
  slug?: string | null;
  name: string;
  nameEn?: string | null;
  specialty: string;
  department: string;
  degrees: string;
  designation: string;
  chamberName: string;
  chamberAddress: string;
  visitingDays: string;
  visitingHours: string;
  serialPhone: string;
  consultationFee?: string | null;
  upazila?: string | null;
}

export interface LlmsPartnerItem {
  id: string;
  slug?: string | null;
  name: string;
  nameEn?: string | null;
  category: string;
  address: string;
  addressEn?: string | null;
  discount: string;
  phone: string;
  emergencyPhone?: string | null;
  ambulancePhone?: string | null;
  facilities?: string | null;
  upazila?: string | null;
}

export interface LlmsSymptomTestItem {
  testNameBn: string;
  testNameEn: string;
  purposeBn: string;
  regularPriceRangeBn: string;
  memberDiscountBn: string;
}

export interface LlmsSymptomItem {
  id: string;
  slug: string;
  titleBn: string;
  titleEn: string;
  popularQueryBn?: string;
  bodyPartBn: string;
  bodyPartCategory: string;
  blufAnswerBn: string;
  specialtySlug: string;
  specialtyNameBn: string;
  specialtyNameEn: string;
  possibleCausesBn: string[];
  initialActionsBn: string[];
  redFlagsBn: string[];
  emergencyActionTextBn: string;
  relatedTests: LlmsSymptomTestItem[];
}

export interface LlmsFirstAidStep {
  stepNumber: number;
  titleBn: string;
  descriptionBn: string;
  isCritical?: boolean;
}

export interface LlmsFirstAidFacility {
  facilityNameBn: string;
  facilityTypeBn: string;
  addressBn: string;
  hotline: string;
  servicesBn: string;
}

export interface LlmsFirstAidTableRow {
  conditionFactorBn: string;
  doBn: string;
  dontBn: string;
}

export interface LlmsFirstAidItem {
  id: string;
  slug: string;
  category: string;
  titleBn: string;
  titleEn: string;
  badgeBn: string;
  severityLevel: string;
  voiceSearchQueryBn: string;
  searchAliases: string[];
  blufAnswerBn: string;
  blufAnswerEn: string;
  immediateActions: LlmsFirstAidStep[];
  prohibitedActions: string[];
  redFlagSymptoms: string[];
  localFacilityGuidance: LlmsFirstAidFacility;
  quickTableRows: LlmsFirstAidTableRow[];
}

export interface LlmsBlogPostItem {
  slug: string;
  titleBn: string;
  titleEn: string;
  category: string;
  publishedDate?: string;
}

export interface LlmsEmergencyItem {
  id: string;
  name: string;
  type: string;
  location: string;
  phone: string;
  availableHours: string;
}

export interface LlmsBloodDonorItem {
  id: string;
  name: string;
  bloodGroup: string;
  upazila: string;
  phone: string;
  lastDonated: string;
  isAvailable: boolean;
}

export interface LlmsKnowledgeData {
  doctors: LlmsDoctorItem[];
  partners: LlmsPartnerItem[];
  tests: LlmsTestItem[];
  symptoms: LlmsSymptomItem[];
  firstAidProtocols: LlmsFirstAidItem[];
  ambulances: LlmsEmergencyItem[];
  bloodDonors: LlmsBloodDonorItem[];
  blogPosts: LlmsBlogPostItem[];
  generatedAt: string;
}
