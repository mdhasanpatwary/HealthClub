import { Doctor, Partner } from "@/services/db";
import { SITE_URL } from "@/lib/siteConfig";
import { CLINICAL_FOCUS_MAP } from "@/components/consultants/consultantData";
import {
  generateDoctorProfileFaqs,
  generateDoctorQuickSummary,
} from "@/data/doctorFaqData";

import {
  SCHEMA_SPECIALTY_MAP,
  getSemanticKnowledgeGraphForDoctor,
} from "./medicalEntityGraph";
import { generateDoctorSeoAliases } from "./doctorTransliteration";

export { SCHEMA_SPECIALTY_MAP } from "./medicalEntityGraph";

type SchemaDayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

/**
 * Parses Bangladeshi visiting days into Schema.org DayOfWeek values
 */
function parseDaysToSchemaDays(visitingDays?: string): SchemaDayOfWeek[] {
  if (!visitingDays) {
    return ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"];
  }

  const lower = visitingDays.toLowerCase();

  // Everyday / প্রতিদিন
  if (lower.includes("প্রতিদিন") || lower.includes("দৈনিক") || lower.includes("daily") || lower.includes("everyday")) {
    return ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  }

  // Saturday to Thursday / শনি - বৃহস্পতি
  if (
    (lower.includes("শনি") && lower.includes("বৃহস্পতি")) ||
    (lower.includes("sat") && lower.includes("thu"))
  ) {
    return ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"];
  }

  // Friday only / শুক্রবার
  if (
    (lower.includes("শুক্র") || lower.includes("fri")) &&
    !lower.includes("শনি") &&
    !lower.includes("সোম")
  ) {
    return ["Friday"];
  }

  const days: SchemaDayOfWeek[] = [];
  if (lower.includes("শনি") || lower.includes("sat")) days.push("Saturday");
  if (lower.includes("রবি") || lower.includes("sun")) days.push("Sunday");
  if (lower.includes("সোম") || lower.includes("mon")) days.push("Monday");
  if (lower.includes("মঙ্গল") || lower.includes("tue")) days.push("Tuesday");
  if (lower.includes("বুধ") || lower.includes("wed")) days.push("Wednesday");
  if (lower.includes("বৃহস্পতি") || lower.includes("thu")) days.push("Thursday");
  if (lower.includes("শুক্র") || lower.includes("fri")) days.push("Friday");

  return days.length > 0
    ? days
    : ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"];
}

/**
 * Converts Bengali digits to English digits
 */
function convertBnDigitsToEn(str: string): string {
  const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return str.replace(/[০-৯]/g, (d) => String(bnDigits.indexOf(d)));
}

/**
 * Normalizes Bangladeshi phone numbers into Google & schema standard +880 format
 */
function formatBangladeshiPhoneIntl(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, "");
  if (digits.startsWith("+880")) return digits;
  if (digits.startsWith("880")) return `+${digits}`;
  if (digits.startsWith("01")) return `+88${digits}`;
  return phone.trim();
}

/**
 * Extracts Bangladesh Medical & Dental Council (BMDC) registration number from degrees or designation.
 * Matches patterns like "BMDC Reg No-A 63047", "BMDC REG NO: A-24759", "BMDC-13513", "রেজিস্ট্রেশন নং A-55649"
 */
function extractBmdcRegistrationNumber(text?: string | null): string | null {
  if (!text) return null;
  const match = text.match(/(?:bmdc\s*(?:reg(?:istration)?\.?\s*(?:no\.?)?|রেজিস্ট্রেশন\s*(?:নং)?)\s*[:\-]?\s*([a-zA-Z]?\s*[-]?\s*\d{3,6}))/i);
  if (match && match[1]) {
    return match[1].replace(/\s+/g, "").toUpperCase();
  }
  return null;
}

/**
 * Parses visiting hours string into opens/closes times for OpeningHoursSpecification
 */
function parseVisitingHoursToTimes(visitingHours?: string): { opens: string; closes: string } {
  if (!visitingHours) {
    return { opens: "16:00", closes: "21:00" };
  }

  const normalized = convertBnDigitsToEn(visitingHours.toLowerCase());

  // Extract explicit time intervals like "4:00 - 8:00" or "4 - 8 PM" or "বিকাল ৪টা - রাত ৮টা"
  const timeRegex = /(?:(সকাল|দুপুর|বিকাল|সন্ধ্যা|রাত)\s*)?(\d{1,2})(?::(\d{2}))?\s*(am|pm|টা|টার)?\s*[-–toথেকে]+\s*(?:(সকাল|দুপুর|বিকাল|সন্ধ্যা|রাত)\s*)?(\d{1,2})(?::(\d{2}))?\s*(am|pm|টা|টার)?/i;
  const match = normalized.match(timeRegex);

  if (match) {
    const startPeriod = match[1] || match[4] || "";
    let startHour = parseInt(match[2], 10);
    const startMin = match[3] || "00";

    const endPeriod = match[5] || match[8] || "";
    let endHour = parseInt(match[6], 10);
    const endMin = match[7] || "00";

    const isEveningStart = /বিকাল|সন্ধ্যা|রাত|pm/i.test(startPeriod);
    const isEveningEnd = /বিকাল|সন্ধ্যা|রাত|pm/i.test(endPeriod);

    if (isEveningStart && startHour < 12) startHour += 12;
    if (isEveningEnd && endHour < 12) endHour += 12;

    if (!startPeriod && isEveningEnd && startHour < 12) {
      startHour += 12;
    }

    if (startHour >= 0 && startHour <= 23 && endHour >= 0 && endHour <= 23) {
      return {
        opens: `${String(startHour).padStart(2, "0")}:${startMin}`,
        closes: `${String(endHour).padStart(2, "0")}:${endMin}`,
      };
    }
  }

  if (normalized.includes("সকাল") || normalized.includes("am") || normalized.includes("morning")) {
    return { opens: "09:00", closes: "14:00" };
  }

  if (normalized.includes("বিকাল") || normalized.includes("রাত") || normalized.includes("pm") || normalized.includes("evening")) {
    return { opens: "16:00", closes: "21:00" };
  }

  return { opens: "16:00", closes: "20:00" };
}

/**
 * Generate Google-compliant Schema.org JSON-LD structured data for doctor profile pages.
 */
export function generateDoctorJsonLd(
  doctor: Doctor & { partner?: Partner | null }
): Record<string, unknown>[] {
  const doctorSlugOrId = doctor.slug ? encodeURIComponent(doctor.slug) : doctor.id;
  const profileUrl = `${SITE_URL}/consultants/${doctorSlugOrId}`;
  const specialtyInfo = SCHEMA_SPECIALTY_MAP[doctor.department] || SCHEMA_SPECIALTY_MAP.other;
  const clinicalFocus = CLINICAL_FOCUS_MAP[doctor.department] || CLINICAL_FOCUS_MAP.other;
  const semanticGraph = getSemanticKnowledgeGraphForDoctor(doctor);
  const transliterationAliases = generateDoctorSeoAliases(doctor.name, doctor.nameEn);

  // Format absolute image URL
  const rawImage = doctor.imageUrl?.trim();
  const imageUrl = rawImage
    ? rawImage.startsWith("http")
      ? rawImage
      : `${SITE_URL}${rawImage.startsWith("/") ? "" : "/"}${rawImage}`
    : `${SITE_URL}/og-image.png`;

  // Parse phone numbers with international prefix
  const phoneList = (doctor.serialPhone || "01898221111")
    .split(/[,/|]+/)
    .map((p: string) => p.trim())
    .filter(Boolean);
  const primaryPhoneIntl = formatBangladeshiPhoneIntl(phoneList[0] || "01898221111");
  const allPhonesIntl = phoneList.map(formatBangladeshiPhoneIntl);

  const hospitalAffiliationName = doctor.partner?.name || doctor.chamberName || "ফেনী স্বাস্থ্যসেবা প্রতিষ্ঠান";

  const alumniOfValue = doctor.degrees
    ? [
        {
          "@type": "CollegeOrUniversity",
          name: `Medical education credentials: ${doctor.degrees}`,
        },
      ]
    : undefined;

  // Parse consultation fee for numerical price offer
  const numericFeeMatch = doctor.consultationFee?.match(/(\d+[\d,]*)/);
  const numericFee = numericFeeMatch ? numericFeeMatch[1].replace(/,/g, "") : undefined;

  // Parse opening hours specification
  const schemaDays = parseDaysToSchemaDays(doctor.visitingDays);
  const { opens, closes } = parseVisitingHoursToTimes(doctor.visitingHours);

  // Format rich street address with room number and chamber building
  const chamberBuilding = doctor.chamberName ? doctor.chamberName.trim() : "";
  const roomInfo = doctor.roomNo ? `রুম নং: ${doctor.roomNo.trim()}` : "";
  const chamberDetail = doctor.chamberAddress ? doctor.chamberAddress.trim() : "";
  const fullStreetAddress = [chamberBuilding, roomInfo, chamberDetail].filter(Boolean).join(", ") || "Feni Sadar, Feni";

  const partnerUrl = doctor.partner?.slug
    ? `${SITE_URL}/partner-hospitals/${encodeURIComponent(doctor.partner.slug)}`
    : doctor.partner?.id
      ? `${SITE_URL}/partner-hospitals/${encodeURIComponent(doctor.partner.id)}`
      : undefined;

  const affiliatedHospitalNode: Record<string, unknown> = {
    "@type": doctor.partner?.category === "diagnostic" ? "DiagnosticLab" : "Hospital",
    ...(partnerUrl ? { "@id": `${partnerUrl}#organization` } : {}),
    name: hospitalAffiliationName,
    ...(doctor.partner?.logoText ? { alternateName: doctor.partner.logoText } : {}),
    ...(partnerUrl ? { url: partnerUrl } : {}),
    telephone: doctor.partner?.phone ? formatBangladeshiPhoneIntl(doctor.partner.phone) : primaryPhoneIntl,
    address: {
      "@type": "PostalAddress",
      streetAddress: doctor.chamberAddress || doctor.partner?.address || "Feni Sadar, Feni",
      addressLocality: "Feni Sadar",
      addressRegion: "Chittagong Division",
      postalCode: "3900",
      addressCountry: "BD",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "23.0159",
      longitude: "91.3976",
    },
  };

  const bmdcRegNo =
    extractBmdcRegistrationNumber(doctor.degrees) ||
    extractBmdcRegistrationNumber(doctor.designation);

  // 1. Breadcrumb Schema
  const breadcrumbsSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "হোম",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "বিশেষজ্ঞ ডাক্তারগণ",
        item: `${SITE_URL}/consultants`,
      },
      ...(doctor.department && doctor.department !== "other" && doctor.department !== "all"
        ? [
            {
              "@type": "ListItem",
              position: 3,
              name: specialtyInfo.nameBn,
              item: `${SITE_URL}/consultants/department/${doctor.department}`,
            },
            {
              "@type": "ListItem",
              position: 4,
              name: doctor.nameEn ? `${doctor.name} (${doctor.nameEn})` : doctor.name,
              item: profileUrl,
            },
          ]
        : [
            {
              "@type": "ListItem",
              position: 3,
              name: doctor.nameEn ? `${doctor.name} (${doctor.nameEn})` : doctor.name,
              item: profileUrl,
            },
          ]),
    ],
  };

  // 2. Comprehensive Physician Schema (Google Rich Snippets & LocalBusiness compliant)
  const physicianSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": `${profileUrl}#physician`,
    name: doctor.nameEn ? `${doctor.name} (${doctor.nameEn})` : doctor.name,
    alternateName: Array.from(
      new Set(
        [
          doctor.name,
          ...(doctor.nameEn ? [doctor.nameEn] : []),
          ...transliterationAliases,
        ].filter((item): item is string => Boolean(item && item.trim().length > 0))
      )
    ),
    url: profileUrl,
    image: imageUrl,
    telephone: primaryPhoneIntl,
    jobTitle: doctor.designation || doctor.specialty,
    description: generateDoctorQuickSummary(doctor),
    priceRange: doctor.consultationFee || "৳৳",
    feesAndCommissionsSpecification: doctor.consultationFee
      ? `নতুন রোগী ও ফলোআপ কনসালটেশন ফি: ${doctor.consultationFee}`
      : "চেম্বারের নিয়মিত নির্ধারিত ভিজিট ফি প্রযোজ্য",
    currenciesAccepted: "BDT",
    paymentAccepted: "Cash, bKash, Nagad, Rocket, Mobile Banking",
    isAcceptingNewPatients: doctor.isActive !== false,
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Feni Sadar, Feni District, Chittagong Division, Bangladesh",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: fullStreetAddress,
      addressLocality: "Feni Sadar",
      addressRegion: "Chittagong Division",
      postalCode: "3900",
      addressCountry: "BD",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "23.0159",
      longitude: "91.3976",
    },
    ...(bmdcRegNo
      ? {
          identifier: {
            "@type": "PropertyValue",
            name: "BMDC Registration Number",
            propertyID: "https://www.bmdc.org.bd",
            value: bmdcRegNo,
          },
        }
      : {}),
    // Schema.org MedicalSpecialty linkage
    medicalSpecialty: [
      specialtyInfo.uri,
      {
        "@type": "MedicalSpecialty",
        name: specialtyInfo.nameEn,
        alternateName: [doctor.specialty, specialtyInfo.nameBn],
        description: clinicalFocus.bn,
        relevantSpecialty: specialtyInfo.uri,
        sameAs: specialtyInfo.uri,
      },
    ],
    recognizingAuthority: [semanticGraph.recognizingAuthority],
    knowsAbout: semanticGraph.knowsAbout,
    ...(alumniOfValue ? { alumniOf: alumniOfValue } : {}),
    // Hospital Affiliations & Parent Organizations (TODO-337)
    hospitalAffiliation: [affiliatedHospitalNode],
    parentOrganization: affiliatedHospitalNode,
    worksFor: affiliatedHospitalNode,
    memberOf: {
      "@type": "MedicalOrganization",
      "@id": `${SITE_URL}/#organization`,
      name: "Health Club (হেলথ ক্লাব)",
      alternateName: "Health Club Feni",
      url: SITE_URL,
    },
    // Educational Credentials
    ...(doctor.degrees
      ? {
          hasCredential: [
            {
              "@type": "EducationalOccupationalCredential",
              credentialCategory: "degree",
              name: doctor.degrees,
              recognizedBy: {
                "@type": "Organization",
                name: "Bangladesh Medical and Dental Council (BMDC)",
              },
            },
          ],
        }
      : {}),
    // Opening Hours Specification (TODO-337)
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: schemaDays,
        opens,
        closes,
        description: `${doctor.visitingDays} (${doctor.visitingHours})`,
      },
    ],
    // Available Medical Consultation Service & Pricing Offer
    availableService: [
      {
        "@type": "MedicalProcedure",
        name: `${doctor.specialty} বিশেষজ্ঞ স্বাস্থ্য পরামর্শ ও কনসাল্টেশন`,
        serviceType: doctor.department || doctor.specialty,
        description: `${doctor.name} (${doctor.degrees}) কর্তৃক ${doctor.specialty} বিশেষজ্ঞ চিকিৎসা ও স্বাস্থ্য পরামর্শ সেবা। চেম্বার: ${doctor.chamberName}, ${doctor.chamberAddress}। রোগী দেখার সময়: ${doctor.visitingDays} (${doctor.visitingHours})।`,
        provider: {
          "@id": `${profileUrl}#physician`,
        },
        areaServed: "Feni District, Bangladesh",
        ...(numericFee
          ? {
              offers: {
                "@type": "Offer",
                price: numericFee,
                priceCurrency: "BDT",
                description: doctor.consultationFee
                  ? `Consultation fee: ${doctor.consultationFee}`
                  : "Doctor consultation fee",
                availability:
                  doctor.isActive !== false
                    ? "https://schema.org/InStock"
                    : "https://schema.org/OutOfStock",
                validFrom: "2026-01-01",
                seller: {
                  "@type": "Organization",
                  name: hospitalAffiliationName,
                  ...(partnerUrl ? { url: partnerUrl } : {}),
                },
              },
            }
          : {}),
      },
      ...semanticGraph.availableService,
    ],
    // Contact Point for serial booking with all hotline lines
    contactPoint: allPhonesIntl.map((phone, idx) => ({
      "@type": "ContactPoint",
      telephone: phone,
      contactType: idx === 0 ? "Appointment and Serial Booking" : "Alternative Serial Desk",
      areaServed: "Feni Sadar, Feni District, Bangladesh",
      availableLanguage: ["bn", "en"],
    })),
  };

  // 3. MedicalWebPage Schema (High relevance for Google AI & Medical search)
  const medicalWebPageSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": profileUrl,
    url: profileUrl,
    image: imageUrl,
    name: `${doctor.name} - ${doctor.specialty} (Feni) | Health Club`,
    description: generateDoctorQuickSummary(doctor),
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [
        "#doctor-quick-summary",
        ".geo-answer-capsule",
        "#when-to-consult-bluf",
        "#faq-section",
        ".faq-answer",
        "#doctor-profile-header",
      ],
    },
    mainEntity: {
      "@id": `${profileUrl}#physician`,
    },
    about: {
      "@id": `${profileUrl}#physician`,
    },
    aspect: [
      "Consultation",
      "Doctor Profile",
      "Chamber Schedule",
      "Serial Phone",
      "Prescription & Medical Services",
    ],
  };

  // 4. Doctor-Specific High-Density FAQPage Schema for Direct Google & Voice SERP Answers
  const doctorFaqs = generateDoctorProfileFaqs(doctor);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: doctorFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return [breadcrumbsSchema, physicianSchema, medicalWebPageSchema, faqSchema];
}

