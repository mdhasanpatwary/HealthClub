export interface RegionalCorridorTransitOption {
  vehicleBn: string;
  vehicleEn: string;
  durationBn: string;
  fareRangeBn: string;
  routeDescBn: string;
  availabilityBn: string;
}

export interface RegionalCorridorHospital {
  nameBn: string;
  nameEn: string;
  locationBn: string;
  specialtyBn: string;
  isPartner: boolean;
  benefitBadgeBn?: string;
  slug?: string;
}

export interface RegionalCorridorDiagnostic {
  testNameBn: string;
  testNameEn: string;
  reasonToFeniBn: string;
  turnaroundBn: string;
  discountBadgeBn: string;
  testSlug?: string;
}

export interface RegionalCorridorReferralProtocol {
  conditionBn: string;
  urgencyLevelBn: "জরুরি (তাৎক্ষণিক স্থানান্তর)" | "উচ্চ অগ্রাধিকার" | "পরিকল্পিত চেকআপ";
  localLimitationsBn: string;
  feniActionBn: string;
}

export interface RegionalCorridorItem {
  slug: string;
  corridorId: "senbag-begumganj" | "chauddagram-gunabati" | "mirsharai-baraiyarhat" | "companiganj-basurhat";
  corridorNameBn: string;
  corridorNameEn: string;
  regionBn: string;
  originHubsBn: string[];
  destinationHubBn: string;
  primaryHighwayBn: string;
  distanceKmBn: string;
  travelTimeBn: string;
  targetKeywords: string[];
  blufDirectAnswerBn: string;
  blufDirectAnswerEn: string;
  quickTakeawaysBn: string[];
  transitOptions: RegionalCorridorTransitOption[];
  feniHubLocationsBn: string[];
  topHospitalsInFeni: RegionalCorridorHospital[];
  priorityDiagnosticServices: RegionalCorridorDiagnostic[];
  referralProtocols: RegionalCorridorReferralProtocol[];
  fridaySpecialistGuideBn: {
    titleBn: string;
    descriptionBn: string;
    keySpecialtiesBn: string[];
    bookingHotline: string;
  };
  emergencyHelplines: Array<{
    titleBn: string;
    phone: string;
    note?: string;
    noteBn?: string;
  }>;
  verifiedPartnerNoticeBn: string;
}
