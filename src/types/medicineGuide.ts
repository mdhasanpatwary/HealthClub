export interface MedicineDosageGuideline {
  targetGroupBn: string; // e.g., "প্রাপ্তবয়স্ক ও ১২ বছর+", "শিশু (১ থেকে ৫ বছর)"
  standardDoseBn: string; // e.g., "৫০০ মিগ্রা - ১,০০০ মিগ্রা"
  frequencyBn: string; // e.g., "প্রতি ৪ থেকে ৬ ঘণ্টা পরপর (প্রয়োজনে)"
  maxDailyDoseBn: string; // e.g., "২৪ ঘণ্টায় সর্বোচ্চ ৪,০০০ মিগ্রা"
  specialNoteBn?: string; // e.g., "খাবারের পরে খাওয়া ভালো"
  targetGroupEn?: string;
  standardDoseEn?: string;
  frequencyEn?: string;
  maxDailyDoseEn?: string;
  specialNoteEn?: string;
}

export interface MedicineSideEffects {
  commonBn: string[]; // সাধারণ বা মৃদু পার্শ্বপ্রতিক্রিয়া
  rareOrSevereBn: string[]; // জরুরি বা মারাত্মক পার্শ্বপ্রতিক্রিয়া (যখন ডাক্তার দেখাতে হবে)
  commonEn?: string[];
  rareOrSevereEn?: string[];
}

export interface MedicineFaq {
  questionBn: string;
  answerBn: string;
  questionEn?: string;
  answerEn?: string;
}

/**
 * Lightweight card projection DTO for /medicines directory listing.
 * Strips heavy clinical text (dosage guidelines, side effects, precautions, FAQs)
 * to slash RSC flight serialization payload by ~96%.
 */
export interface MedicineCardItem {
  slug: string;
  genericNameBn: string;
  genericNameEn: string;
  brandNamesBn: string[];
  brandNamesEn: string[];
  category: MedicineGuideItem["category"];
  categoryNameBn: string;
  foodTimingBn?: string;
  therapeuticClassBn: string;
  therapeuticClassEn: string;
  prescriptionRequired: boolean;
  pregnancyCategory: MedicineGuideItem["pregnancyCategory"];
  readTimeBn: string;
  blufAnswerBn: string;
  indicationsBn: string[];
}

export interface MedicineGuideItem {
  slug: string;
  genericNameBn: string;
  genericNameEn: string;
  brandNamesBn: string[];
  brandNamesEn: string[];
  category:
    | "fever-pain"
    | "gastric-acid"
    | "respiratory-allergy"
    | "hydration"
    | "antibiotic"
    | "diabetes"
    | "hypertension"
    | "vitamins-minerals"
    | "digestive-nausea"
    | "skin-antifungal"
    | "neuro-psychiatric"
    | "hormone-endocrine"
    | "eye-ent"
    | "mens-urology"
    | "womens-health";
  categoryNameBn: string;
  foodTimingBn?: string; // e.g., "খাবারের ৩০-৬০ মিনিট পূর্বে খালি পেটে" | "ভরা পেটে খাবারের পরে"
  therapeuticClassBn: string;
  therapeuticClassEn: string;
  availableFormsBn: string[];
  prescriptionRequired: boolean;
  otcStatusBn: string;
  pregnancyCategory: "A" | "B" | "C" | "D" | "X" | "Safe with caution";
  pregnancyLactationSafetyBn: string;
  readTimeBn: string;
  publishedDate: string;
  lastUpdatedDate: string;
  blufAnswerBn: string; // 40-60 words concise answer for GEO/AEO snippet
  blufAnswerEn?: string;
  indicationsBn: string[];
  indicationsEn?: string[];
  dosageGuidelines: MedicineDosageGuideline[];
  administrationRulesBn: string[];
  missedDoseGuidanceBn: string;
  overdoseWarningBn: string;
  sideEffects: MedicineSideEffects;
  safetyWarningsBn: string[];
  mandatoryMedicalWarningBn: string;
  contraindicationsBn: string[];
  drugInteractionsBn: string[];
  storageInstructionsBn: string;
  faqs: MedicineFaq[];
  reviewerBn: string; // Strictly "হেলথ ক্লাব এডিটোরিয়াল টিম"
  reviewerRoleBn: string; // "মেডিকেল রিভিউ ও কোয়ালিটি অ্যাসিউরেন্স টিম"
}

