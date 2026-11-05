export interface HighSearchMedicineItem {
  id: number;
  slug: string;
  genericNameBn: string;
  genericNameEn: string;
  brandNamesBn: string[];
  brandNamesEn: string[];
  category: string;
  categoryNameBn: string;
  primaryIndicationBn: string;
  popularSearchQueries: string[];
  timingSummaryBn: string;
  otcStatusBn: string;
  prescriptionRequired: boolean;
  pregnancyCategory: string;
  highlightBn: string;
}

