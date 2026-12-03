import type { Metadata } from "next";
import {
  SITE_URL,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import { getTestReportBySlug } from "@/data/diagnosticTestReportsData";
import { getDiagnosticTestBySlug } from "@/data/diagnosticTestsCatalog";
import { fitMetaDescription, fitMetaTitle } from "@/lib/seo/serpSnippetsHelper";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";

/**
 * Verified Feni Sadar Partner Diagnostic Labs for JSON-LD structured data.
 */
const FENI_SADAR_PARTNER_LABS = [
  {
    "@type": "DiagnosticLab",
    name: "লাইফ কেয়ার ডায়াগনস্টিক সেন্টার (Life Care Diagnostic Center, Feni)",
    alternateName: "Life Care Diagnostic Center",
    url: `${SITE_URL}/partner-hospitals/life-care-diagnostic-center`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "এসএসকে রোড",
      addressLocality: "ফেনী সদর",
      addressRegion: "ফেনী",
      addressCountry: "BD",
    },
    priceRange: "$$",
  },
  {
    "@type": "DiagnosticLab",
    name: "প্যাসিফিক হেলথ কেয়ার সেন্টার (Pacific Health Care Centre, Feni)",
    alternateName: "Pacific Health Care Centre",
    url: `${SITE_URL}/partner-hospitals/pacific-health-care-centre`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "গ্র্যান্ড ট্রাঙ্ক রোড",
      addressLocality: "ফেনী সদর",
      addressRegion: "ফেনী",
      addressCountry: "BD",
    },
    priceRange: "$$",
  },
  {
    "@type": "DiagnosticLab",
    name: "ফেনী ম্যাক্স ডায়াগনস্টিক সেন্টার (Feni Max Diagnostic Centre, Feni)",
    alternateName: "Feni Max Diagnostic Centre",
    url: `${SITE_URL}/partner-hospitals/feni-max-diagnostic-centre`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "ট্রাঙ্ক রোড",
      addressLocality: "ফেনী সদর",
      addressRegion: "ফেনী",
      addressCountry: "BD",
    },
    priceRange: "$$",
  },
];

/**
 * Generate Next.js Metadata strictly satisfying bilingual SERP & 3-part title rules.
 */
export function generateTestReportMetadata(slug: string): Metadata {
  const report = getTestReportBySlug(slug);
  const catalogItem = getDiagnosticTestBySlug(slug);

  const nameBn = report?.nameBn || catalogItem?.nameBn || "ডায়াগনস্টিক টেস্ট";
  const nameEn = report?.nameEn || catalogItem?.nameEn || "Diagnostic Test";

  // Derive concise Bangla base keyword
  const noParenBn = nameBn.replace(/\s*\([^)]*\)/g, "").trim();
  const cleanBnName = noParenBn.split(" ও ")[0].trim();
  const hasTestWord = cleanBnName.includes("টেস্ট") || cleanBnName.includes("পরীক্ষা");
  const bnBase = hasTestWord ? cleanBnName : `${cleanBnName} টেস্ট`;

  // Derive concise English keyword for high-volume national search: [Test] Price in Bangladesh & Feni
  const parenMatch = nameEn.match(/\(([^)]+)\)/);
  let cleanEnName = "";
  if (parenMatch) {
    const inside = parenMatch[1].trim();
    if (inside.includes("TSH")) cleanEnName = "TSH";
    else if (inside.includes("CBC")) cleanEnName = "CBC";
    else if (inside.includes("LFT")) cleanEnName = "LFT";
    else if (inside.includes("HbA1c")) cleanEnName = "HbA1c";
    else if (inside.includes("R/M/E")) cleanEnName = "Urine RME";
    else if (inside.length <= 12) cleanEnName = inside;
  }
  if (!cleanEnName) {
    const cleanEn = nameEn.replace(/\s*\([^)]*\)/g, "").trim();
    const firstSegment = cleanEn.split(" / ")[0].split(" - ")[0].split(" with ")[0];
    const words = firstSegment.split(" ");
    cleanEnName = words.length > 2 ? words.slice(0, 2).join(" ") : firstSegment.slice(0, 16).trim();
  }

  // High-CTR 3-Part Title Formula strictly <= 60 characters:
  const candidate0 = `${bnBase} খরচ কত ২০২৬ | ${cleanEnName} Price BD`;
  const candidate1 = `${bnBase} খরচ ২০২৬ | ${cleanEnName} Price in BD`;
  const candidate2 = `${bnBase} খরচ কত ২০২৬ | ${cleanEnName} Price`;
  const candidate3 = `${bnBase} টেস্ট খরচ ২০২৬ | ${cleanEnName} Price`;
  const candidate4 = `${bnBase} খরচ কত ২০২৬ | ${cleanEnName}`;
  const candidate5 = `${bnBase} খরচ কত ২০২৬`;

  const title = candidate0.length <= 60
    ? candidate0
    : candidate1.length <= 60
    ? candidate1
    : candidate2.length <= 60
    ? candidate2
    : candidate3.length <= 60
    ? candidate3
    : candidate4.length <= 60
    ? candidate4
    : candidate5.length <= 60
    ? candidate5
    : fitMetaTitle(`${bnBase} খরচ কত ২০২৬`, 60);

  // Concise bilingual description strictly within 140-155 chars so English search intent is never truncated
  const rawDesc = report
    ? `${bnBase} (${cleanEnName} Cost & Normal Range in BD): স্বাভাবিক মান, প্রস্তুতি ও রিপোর্ট গাইড। সিরিয়াল: 01886-763849। ১০-৩০% ছাড়।`
    : `${bnBase} (${cleanEnName} Price & Prep in Bangladesh/Feni): টেস্ট খরচ, প্রস্তুতি ও রিপোর্ট। সিরিয়াল: 01886-763849। ১০-৩০% ছাড়।`;

  // Strict 140-155 character constraint via fitMetaDescription
  const description = fitMetaDescription(rawDesc, 140, 155);

  const canonicalUrl = `${SITE_URL}/tests/${slug}`;
  const enUrl = `${SITE_URL}/en/tests/${slug}`;

  return {
    title,
    description,
    alternates: buildCanonicalAlternates(canonicalUrl, {
      bnUrl: canonicalUrl,
      enUrl,
    }),
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "হেলথ ক্লাব (Health Club)",
      type: "article",
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: DEFAULT_TWITTER_IMAGES,
    },
    keywords: [
      `${cleanEnName} price in bangladesh`,
      `${cleanEnName} test price in bangladesh`,
      `${cleanEnName} cost in bangladesh`,
      `${nameBn} খরচ কত`,
      `${nameBn} নরমাল রেঞ্জ`,
      `${nameEn} normal range bangla`,
      `${nameBn} রিপোর্ট পড়ার নিয়ম`,
      `${cleanEnName} price in feni`,
      "diagnostic test in feni",
      "ল্যাব টেস্ট খরচ ফেনী সদর",
      "ফেনী প্যাথলজি মেম্বার ছাড়",
      ...(report?.targetKeywords || []),
    ],
  };
}

/**
 * Generates comprehensive Schema.org JSON-LD graph for a single diagnostic test page.
 * Incorporates MedicalWebPage, MedicalTest, BreadcrumbList, FAQPage, DiagnosticLab,
 * and SpeakableSpecification with Organization reviewer attribution.
 */
export function generateTestReportJsonLd(slug: string) {
  const report = getTestReportBySlug(slug);
  const catalogItem = getDiagnosticTestBySlug(slug);

  const nameBn = report?.nameBn || catalogItem?.nameBn || "ডায়াগনস্টিক টেস্ট";
  const nameEn = report?.nameEn || catalogItem?.nameEn || "Diagnostic Test";
  const indication = report?.indicationOverviewBn || catalogItem?.indicationBn || "";
  const preparation = report?.samplePreparation.patientInstructionsBn || catalogItem?.preparationBn || "";
  const specimen = report?.samplePreparation.sampleTypeBn || catalogItem?.specimenTypeBn || "Blood / Specimen";

  const pageUrl = `${SITE_URL}/tests/${slug}`;

  // 1. Breadcrumbs
  const breadcrumbList = {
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
        name: "ডায়াগনস্টিক টেস্ট ক্যাটালগ",
        item: `${SITE_URL}/tests`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: nameBn,
        item: pageUrl,
      },
    ],
  };

  // 2. MedicalTest Entity
  const medicalTest = {
    "@type": "MedicalTest",
    name: nameBn,
    alternateName: nameEn,
    description: indication,
    preparation: preparation,
    sampleType: specimen,
    usedToDiagnose: {
      "@type": "MedicalCondition",
      name: indication,
    },
    hasNormalRange: report?.parameters.map((p) => ({
      "@type": "MedicalCondition",
      name: `${p.nameBn} (${p.nameEn})`,
      description: `স্বাভাবিক মাত্রা: ${p.maleRange} (পুরুষ), ${p.femaleRange} (নারী)`,
    })),
  };

  // 3. Organization Reviewer Attribution ('হেলথ ক্লাব এডিটোরিয়াল টিম')
  const reviewedByOrg = {
    "@type": "Organization",
    name: "হেলথ ক্লাব এডিটোরিয়াল টিম",
    alternateName: "Health Club Editorial Team",
    url: `${SITE_URL}/about-us`,
    logo: `${SITE_URL}/images/member-card-logo.webp`,
  };

  // 4. FAQs
  const allFaqs = [
    ...(report?.faqs || []),
    ...(catalogItem?.faqs || []),
  ];

  const faqPage =
    allFaqs.length > 0
      ? {
          "@type": "FAQPage",
          mainEntity: allFaqs.map((faq) => ({
            "@type": "Question",
            name: faq.qBn,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.aBn,
            },
          })),
        }
      : null;

  // 5. MedicalWebPage Root Graph
  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbList,
      medicalTest,
      {
        "@type": "MedicalWebPage",
        "@id": pageUrl,
        url: pageUrl,
        name: `${nameBn} নরমাল রেঞ্জ ও রিপোর্ট ইন্টারপ্রিটেশন নির্দেশিকা`,
        alternateName: `${nameEn} Normal Range, Cost & Report Interpretation Guide`,
        description: report?.blufBn || indication,
        inLanguage: ["bn-BD", "en-BD"],
        reviewedBy: reviewedByOrg,
        about: {
          "@type": "MedicalTest",
          name: nameBn,
        },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["#test-quick-summary", "#test-overview", "#faq-section"],
        },
      },
      ...FENI_SADAR_PARTNER_LABS,
      ...(faqPage ? [faqPage] : []),
    ],
  };
}
