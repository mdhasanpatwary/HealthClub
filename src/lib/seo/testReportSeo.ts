import type { Metadata } from "next";
import {
  SITE_URL,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import { getTestReportBySlug } from "@/data/diagnosticTestReportsData";
import { getDiagnosticTestBySlug } from "@/data/diagnosticTestsCatalog";
import { fitMetaDescription, fitMetaTitle } from "@/lib/seo/serpSnippetsHelper";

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
    name: "ডিডি ল্যাব ফেনী (DD Lab, Feni)",
    alternateName: "DD Lab",
    url: `${SITE_URL}/partner-hospitals/dd-lab-feni`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "হাসপাতাল রোড",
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

  // Derive concise English keyword for high-volume national search: [Test] Price in Bangladesh & Feni
  const parenMatch = nameEn.match(/\(([^)]+)\)/);
  const cleanEnName = parenMatch && parenMatch[1].length <= 10
    ? parenMatch[1]
    : nameEn.replace(/\s*\([^)]*\)/g, "").trim().split(" - ")[0].slice(0, 20).trim();

  // Concise 3-Part Title Formula strictly <= 60 characters:
  const candidate1 = `${nameBn} খরচ কত ২০২৬ | ${cleanEnName} Price in BD`;
  const candidate2 = `${nameBn} খরচ ২০২৬ | ${cleanEnName} Price in BD`;
  const candidate3 = `${nameBn} টেস্ট খরচ কত | ${cleanEnName} Price in BD`;
  const candidate4 = `${nameBn} খরচ ২০২৬ | ${cleanEnName} Price in Feni`;
  const candidate5 = `${nameBn} খরচ ও রিপোর্ট | ${cleanEnName} Price`;

  const title = candidate1.length <= 60
    ? candidate1
    : candidate2.length <= 60
    ? candidate2
    : candidate3.length <= 60
    ? candidate3
    : candidate4.length <= 60
    ? candidate4
    : candidate5.length <= 60
    ? candidate5
    : fitMetaTitle(`${nameBn} খরচ ২০২৬ | ${cleanEnName} Price`, 60);

  // Raw description containing all high-intent power phrases
  const rawDesc = report
    ? `${nameBn} (${cleanEnName} Price in Bangladesh & Feni): টেস্ট খরচ, স্বাভাবিক মান, ফলাফল বোঝার নিয়ম ও ল্যাব রেট। সরাসরি সিরিয়াল: 01886-763849। মেম্বার হলে ১০-৩০% ডিসকাউন্ট।`
    : `${nameBn} (${cleanEnName} Price in Bangladesh & Feni): ডায়াগনস্টিক পরীক্ষার সঠিক প্রস্তুতি, বাজারদর ও রিপোর্ট নির্দেশিকা। সরাসরি সিরিয়াল: 01886-763849। মেম্বার হলে ১০-৩০% ডিসকাউন্ট।`;

  // Strict 140-155 character constraint via fitMetaDescription
  const description = fitMetaDescription(rawDesc, 140, 155);

  const canonicalUrl = `${SITE_URL}/tests/${slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "bn-BD": canonicalUrl,
        "x-default": canonicalUrl,
      },
    },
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
        alternateName: `${nameEn} Normal Range & Report Interpretation Guide`,
        description: report?.blufBn || indication,
        inLanguage: "bn-BD",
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
