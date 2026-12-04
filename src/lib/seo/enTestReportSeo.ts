import type { Metadata } from "next";
import {
  SITE_URL,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import { getTestReportBySlug } from "@/data/diagnosticTestReportsData";
import { getDiagnosticTestBySlug, DiagnosticTestItem } from "@/data/diagnosticTestsCatalog";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";

const BN_TO_EN_DIGITS: Record<string, string> = {
  "০": "0",
  "১": "1",
  "২": "2",
  "৩": "3",
  "৪": "4",
  "৫": "5",
  "৬": "6",
  "৭": "7",
  "৮": "8",
  "৯": "9",
};

/**
 * Converts Bengali currency/digit strings (e.g. "৳৩৫০ - ৳৬০০") into clean English ("BDT 350 - 600").
 */
export function formatBdtRangeEn(raw?: string | null): string {
  if (!raw) return "Standard Market Rate";
  const ascii = raw.replace(/[০-৯]/g, (d) => BN_TO_EN_DIGITS[d] || d);
  const nums = ascii.match(/\d[\d,]*/g);
  if (!nums || nums.length === 0) return "Standard Market Rate";
  if (nums.length === 1) return `BDT ${nums[0]}`;
  return `BDT ${nums[0]} - ${nums[1]}`;
}

export interface EnDiagnosticTestCardItem {
  id: string;
  slug: string;
  nameEn: string;
  nameBn: string;
  aliases: string[];
  category: DiagnosticTestItem["category"];
  categoryNameEn: string;
  indicationEn: string;
  preparationEn: string;
  fastingRequired: boolean;
  regularPriceEn: string;
  relevantDepartmentSlug: string;
  popular: boolean;
  guideSlug?: string;
}

/**
 * Lightweight card DTO projection for `/en/tests` directory listing,
 * omitting unused Bengali copy and heavy FAQ/prep payloads from RSC serialization.
 */
export function toEnDiagnosticTestCardItem(test: DiagnosticTestItem): EnDiagnosticTestCardItem {
  const clampedIndication =
    test.indicationEn.length > 155
      ? `${test.indicationEn.slice(0, 152).trimEnd()}...`
      : test.indicationEn;
  const clampedPreparation =
    test.preparationEn.length > 160
      ? `${test.preparationEn.slice(0, 157).trimEnd()}...`
      : test.preparationEn;
  return {
    id: test.id,
    slug: test.slug,
    nameEn: test.nameEn,
    nameBn: test.nameBn,
    aliases: test.aliases,
    category: test.category,
    categoryNameEn: test.categoryNameEn,
    indicationEn: clampedIndication,
    preparationEn: clampedPreparation,
    fastingRequired: test.fastingRequired,
    regularPriceEn: formatBdtRangeEn(test.regularPriceRangeBn),
    relevantDepartmentSlug: test.relevantDepartmentSlug,
    popular: test.popular,
    guideSlug: test.guideSlug,
  };
}

/**
 * Fits an English meta title cleanly <= max chars at word boundaries.
 */
export function fitEnTitle(title: string, max = 60): string {
  const cleaned = title.replace(/\s+/g, " ").trim();
  if (cleaned.length <= max) return cleaned;
  const slice = cleaned.slice(0, max);
  const lastSep = Math.max(slice.lastIndexOf("|"), slice.lastIndexOf("-"));
  if (lastSep >= 32) return slice.slice(0, lastSep).trim();
  const lastSpace = slice.lastIndexOf(" ");
  return (lastSpace >= 28 ? slice.slice(0, lastSpace) : slice).trim();
}

/**
 * Fits an English meta description cleanly within [min, max] chars.
 */
export function fitEnDescription(raw: string, min = 140, max = 155): string {
  let text = raw.replace(/\s+/g, " ").trim();
  if (text.length < min) {
    const pads = [
      " Check clinical guidance, verified Feni Sadar directory details & 10-30% Health Club member discounts.",
      " View verified medical guidance, red flags & 10-30% member discounts in Feni.",
      " Verified healthcare guide from Health Club Feni.",
    ];
    for (const p of pads) {
      if ((text + p).length <= max) {
        text += p;
        break;
      }
    }
  }
  if (text.length <= max) return text;
  const slice = text.slice(0, max);
  const lastDot = slice.lastIndexOf(".");
  if (lastDot >= min - 10) return slice.slice(0, lastDot + 1).trim();
  const lastSpace = slice.lastIndexOf(" ");
  return slice.slice(0, lastSpace > 110 ? lastSpace : max).replace(/[,:; \-]+$/, "").trim() + ".";
}

function getShortEnTestName(nameEn: string): string {
  const parenMatch = nameEn.match(/\(([^)]+)\)/);
  if (parenMatch) {
    const inside = parenMatch[1].trim();
    if (inside.length <= 14 && /^[A-Za-z0-9/+\-\s]+$/.test(inside)) {
      return inside;
    }
  }
  const base = nameEn.replace(/\s*\([^)]*\)/g, "").split(" / ")[0].split(" - ")[0].trim();
  return base.length <= 24 ? base : base.split(" ").slice(0, 3).join(" ");
}

/**
 * Pure-English metadata generator for `/en/tests/[slug]` with bidirectional hreflang.
 */
export function generateEnTestMetadata(slug: string): Metadata {
  const report = getTestReportBySlug(slug);
  const catalogItem = getDiagnosticTestBySlug(slug);

  const nameEn = report?.nameEn || catalogItem?.nameEn || "Diagnostic Lab Test";
  const shortEn = getShortEnTestName(nameEn);
  const regularPriceEn = formatBdtRangeEn(report?.regularPriceRangeBn || catalogItem?.regularPriceRangeBn);

  const c0 = `${shortEn} Test Cost & Normal Range | Health Club BD`;
  const c1 = `${shortEn} Test Price in Bangladesh & Feni | Health Club`;
  const c2 = `${shortEn} Test Cost & Normal Range in BD`;
  const c3 = `${shortEn} Price, Normal Range & Prep | Health Club`;

  const title =
    c0.length <= 60
      ? c0
      : c1.length <= 60
      ? c1
      : c2.length <= 60
      ? c2
      : c3.length <= 60
      ? c3
      : fitEnTitle(`${shortEn} Test Cost & Normal Range`, 60);

  const rawDesc = `${nameEn} (${regularPriceEn} in Feni & BD): Check normal reference ranges, fasting prep, report time & 10-30% Health Club member discounts.`;
  const description = fitEnDescription(rawDesc);

  const enUrl = `${SITE_URL}/en/tests/${slug}`;
  const bnUrl = `${SITE_URL}/tests/${slug}`;

  return {
    title,
    description,
    alternates: buildCanonicalAlternates(enUrl, { bnUrl, enUrl }),
    openGraph: {
      title,
      description,
      url: enUrl,
      siteName: "Health Club Feni",
      type: "article",
      locale: "en_BD",
      alternateLocale: ["bn_BD"],
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: DEFAULT_TWITTER_IMAGES,
    },
    keywords: [
      `${shortEn} test cost in bangladesh`,
      `${shortEn} test price in feni`,
      `${shortEn} normal range`,
      `${nameEn} preparation`,
      "diagnostic lab test price bangladesh",
      "Health Club Feni",
    ],
  };
}

/**
 * Pure-English Schema.org JSON-LD graph for `/en/tests/[slug]`.
 */
export function generateEnTestJsonLd(slug: string) {
  const report = getTestReportBySlug(slug);
  const catalogItem = getDiagnosticTestBySlug(slug);

  const nameEn = report?.nameEn || catalogItem?.nameEn || "Diagnostic Lab Test";
  const indicationEn =
    report?.blufEn || catalogItem?.indicationEn || `Clinical diagnostic investigation for ${nameEn}.`;
  const preparationEn = catalogItem?.preparationEn || "Follow standard diagnostic lab sample collection instructions.";
  const pageUrl = `${SITE_URL}/en/tests/${slug}`;

  const allFaqs = [...(report?.faqs || []), ...(catalogItem?.faqs || [])].filter(
    (f) => f.qEn && f.aEn
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
          { "@type": "ListItem", position: 2, name: "Diagnostic Tests (EN)", item: `${SITE_URL}/en/tests` },
          { "@type": "ListItem", position: 3, name: nameEn, item: pageUrl },
        ],
      },
      {
        "@type": "MedicalTest",
        name: nameEn,
        description: indicationEn,
        preparation: preparationEn,
        usedToDiagnose: { "@type": "MedicalCondition", name: indicationEn },
      },
      {
        "@type": "MedicalWebPage",
        "@id": pageUrl,
        url: pageUrl,
        name: `${nameEn} — Normal Range, Cost & Preparation Guide`,
        description: indicationEn,
        inLanguage: "en-BD",
        reviewedBy: {
          "@type": "Organization",
          name: "Health Club Editorial Team",
          url: `${SITE_URL}/about-us`,
        },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["#en-test-quick-summary", "#en-faq-section"],
        },
      },
      ...(allFaqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: allFaqs.map((faq) => ({
                "@type": "Question",
                name: faq.qEn,
                acceptedAnswer: { "@type": "Answer", text: faq.aEn },
              })),
            },
          ]
        : []),
    ],
  };
}

/**
 * Pure-English JSON-LD for `/en/tests` hub page.
 */
export function generateEnTestsHubJsonLd(tests: DiagnosticTestItem[]) {
  const pageUrl = `${SITE_URL}/en/tests`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en` },
          { "@type": "ListItem", position: 2, name: "Diagnostic Tests Directory (EN)", item: pageUrl },
        ],
      },
      {
        "@type": "MedicalWebPage",
        name: "Diagnostic Lab Test Prices, Normal Ranges & Preparation in Bangladesh & Feni",
        url: pageUrl,
        inLanguage: "en-BD",
        reviewedBy: {
          "@type": "Organization",
          name: "Health Club Editorial Team",
          url: `${SITE_URL}/about-us`,
        },
      },
      {
        "@type": "ItemList",
        name: "Diagnostic Tests Catalog in Feni & Bangladesh",
        numberOfItems: tests.length,
        itemListElement: tests.slice(0, 30).map((t, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "MedicalTest",
            name: t.nameEn,
            url: `${SITE_URL}/en/tests/${t.slug}`,
          },
        })),
      },
    ],
  };
}
