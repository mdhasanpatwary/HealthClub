import { BlogPost, BlogPostCardItem } from "@/types/blog";
import { SITE_URL } from "@/lib/siteConfig";
import { getArticleIsoDate } from "@/lib/dateUtils";
import { resolveBlogReviewer, getReviewerSchema } from "./blogReviewerUtils";
import { getHighDensityBlogFaqs, SPEAKABLE_AEO_SELECTORS } from "./blogAeoFaqUtils";
import { getSemanticKnowledgeGraphForBlog } from "@/lib/seo/medicalEntityGraph";
import { getBlogClinicalSources } from "./blogClinicalSourcesUtils";
import { computeBlogDateModified } from "./blogDateFreshnessUtils";
import { formatBangladeshiPhoneIntl } from "@/lib/seo/doctorSchemaHelpers";
import type { Doctor } from "@/services/db";

function getFirstPhone(phone?: string | null): string {
  if (!phone) return "";
  const rawFirst = phone.split(/[,/|]+/)[0]?.trim() || "";
  return rawFirst ? formatBangladeshiPhoneIntl(rawFirst) : "";
}

function buildDynamicItemListName(
  post: BlogPost,
  defaultLabelBn: string,
  alreadyMentionedPattern: RegExp
): string {
  const cleanTitle = (post.titleBn || post.titleEn || "")
    .split("|")[0]
    .split(":")[0]
    .trim();
  if (!cleanTitle) return defaultLabelBn;
  if (alreadyMentionedPattern.test(cleanTitle)) return cleanTitle;
  return `${cleanTitle} — ${defaultLabelBn}`;
}

function getFacilityUrl(partnerStatus?: boolean, slug?: string, fallbackUrl?: string) {
  if (!slug) return fallbackUrl;
  if (slug.startsWith("/")) return `${SITE_URL}${slug}`;
  if (!partnerStatus) return fallbackUrl;
  return `${SITE_URL}/partner-hospitals/${encodeURIComponent(slug)}`;
}

export function generateBlogJsonLd(
  post: BlogPost,
  title: string,
  pageUrl: string,
  relatedPosts?: (BlogPost | BlogPostCardItem)[],
  options?: {
    liveDoctors?: Doctor[];
    latestFreshnessDate?: string | Date;
  }
): Record<string, unknown> {
  const freshDateModified = computeBlogDateModified(
    post,
    options?.liveDoctors,
    options?.latestFreshnessDate
  );
  const clinicalSources = getBlogClinicalSources(post);
  const coverImageUrl = post.coverImage.startsWith("http")
    ? post.coverImage
    : `${SITE_URL}${post.coverImage}`;

  const relatedUrls = (relatedPosts && relatedPosts.length > 0)
    ? relatedPosts.map((r) => `${SITE_URL}/blog/${r.slug}`)
    : (post.relatedSlugs || []).map((s) => `${SITE_URL}/blog/${s}`);

  const semanticGraph = getSemanticKnowledgeGraphForBlog(post, pageUrl);

  const graph: Record<string, unknown>[] = [
    // WebSite Entity
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "Health Club (হেলথ ক্লাব)",
      url: SITE_URL,
    },

    // WebPage Entity with AEO speakable selectors
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: title,
      alternateName: post.titleEn,
      description: post.excerptBn,
      inLanguage: ["bn-BD", "en-BD"],
      isPartOf: { "@id": `${SITE_URL}/#website` },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      ...(relatedUrls.length > 0 ? { relatedLink: relatedUrls } : {}),
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: SPEAKABLE_AEO_SELECTORS,
      },
    },

    // BreadcrumbList
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "হোম (Home)",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "ব্লগ ও স্বাস্থ্য গাইড (Healthcare Blog)",
          item: `${SITE_URL}/blog`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: post.titleEn ? `${title} (${post.titleEn})` : title,
          item: pageUrl,
        },
      ],
    },

    // Article & MedicalWebPage Schema
    {
      "@type": ["BlogPosting", "MedicalWebPage"],
      "@id": `${pageUrl}#article`,
      isPartOf: { "@id": `${pageUrl}#webpage` },
      headline: title,
      alternativeHeadline: post.titleEn,
      name: post.titleBn,
      alternateName: post.titleEn,
      description: post.excerptBn,
      abstract:
        post.introParagraphsEn && post.introParagraphsEn.length > 0
          ? `${post.excerptEn} ${post.introParagraphsEn
              .slice(0, 2)
              .map((p) => p.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"))
              .join(" ")}`.trim()
          : post.excerptEn,
      image: [coverImageUrl],
      datePublished: getArticleIsoDate(post.publishedDate),
      dateModified: freshDateModified,
      inLanguage: ["bn-BD", "en-BD"],
      isAccessibleForFree: true,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": pageUrl,
      },
      ...(relatedUrls.length > 0
        ? {
            relatedLink: relatedUrls,
            significantLink: relatedUrls,
          }
        : {}),
      author: {
        "@type": "Organization",
        name: post.author.nameBn,
        url: SITE_URL,
      },
      publisher: {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Health Club (হেলথ ক্লাব)",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/member-card-logo.webp`,
        },
      },
      articleSection: post.categoryNameBn,
      keywords: Array.from(
        new Set([
          ...(Array.isArray(post.metaKeywords) ? post.metaKeywords : typeof post.metaKeywords === "string" ? [post.metaKeywords] : []),
          ...(Array.isArray(post.tags) ? post.tags : typeof post.tags === "string" ? [post.tags] : []),
          post.titleEn,
          post.categoryNameEn,
        ])
      ).filter(Boolean).join(", "),
      medicalAudience: {
        "@type": "MedicalAudience",
        medicalAudienceType: "Patient",
      },
      reviewedBy: getReviewerSchema(resolveBlogReviewer(post), SITE_URL),
      lastReviewed: freshDateModified,
      timeRequired: `PT${post.readTimeEn ? (post.readTimeEn.match(/\d+/)?.[0] || "8") : "8"}M`,
      citation: [
        {
          "@type": "CreativeWork",
          name: `${post.titleBn} - হেলথ ক্লাব ফেনী স্বাস্থ্য গাইড`,
          headline: post.titleBn,
          author: { "@type": "Organization", name: "Health Club (হেলথ ক্লাব)", url: SITE_URL },
          datePublished: getArticleIsoDate(post.publishedDate),
          dateModified: freshDateModified,
          url: pageUrl,
        },
        ...clinicalSources.map((src) => ({
          "@type": "CreativeWork",
          name: src.titleBn,
          headline: src.titleBn,
          alternateName: src.titleEn,
          url: src.url,
          publisher: { "@type": "Organization", name: src.organization },
          ...(src.yearOrEdition ? { datePublished: src.yearOrEdition } : {}),
        })),
      ],
      copyrightHolder: {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Health Club (হেলথ ক্লাব)",
        url: SITE_URL,
      },
      copyrightYear: new Date(getArticleIsoDate(post.publishedDate) || "2026-01-01").getFullYear(),
      license: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
      ...(semanticGraph.aboutRefs.length > 0 ? { about: semanticGraph.aboutRefs } : {}),
      ...(semanticGraph.mentionsRefs.length > 0 ? { mentions: semanticGraph.mentionsRefs } : {}),
    },
  ];

  // Semantic Medical Entity Knowledge Graph (MedicalCondition & MedicalTest)
  if (semanticGraph.conditionNodes.length > 0) {
    graph.push(...semanticGraph.conditionNodes, ...semanticGraph.testNodes);
  }

  // Hospital structured data
  if (post.hospitals && post.hospitals.length > 0) {
    graph.push({
      "@type": "ItemList",
      "@id": `${pageUrl}#hospitals-list`,
      name: buildDynamicItemListName(
        post,
        "হাসপাতাল ও চিকিৎসাকেন্দ্র তালিকা",
        /(?:হাসপাতাল|ক্লিনিক|মেডিকেল|সেন্টার|হেলথকেয়ার)/i
      ),
      description: post.excerptBn,
      numberOfItems: post.hospitals.length,
      itemListElement: post.hospitals.map((h) => ({
        "@type": "ListItem",
        position: h.rank,
        item: {
          "@type": "Hospital",
          name: h.nameBn,
          ...(getFirstPhone(h.phone) ? { telephone: getFirstPhone(h.phone) } : {}),
          url: getFacilityUrl(h.partnerStatus, h.partnerProfileSlug, pageUrl),
        },
      })),
    });
  }

  // Doctor structured data
  if (post.doctorGroups && post.doctorGroups.length > 0) {
    const allDoctors = post.doctorGroups.flatMap((g) => g.doctors || []);
    graph.push({
      "@type": "ItemList",
      "@id": `${pageUrl}#doctors-list`,
      name: buildDynamicItemListName(
        post,
        "বিশেষজ্ঞ ডাক্তার তালিকা",
        /(?:ডাক্তার|বিশেষজ্ঞ|সার্জন|চিকিৎসক|নিউরোলজিস্ট|কার্ডিওলজিস্ট|ইউরোলজিস্ট|অর্থোপেডিক|গাইনি)/i
      ),
      description: post.excerptBn,
      numberOfItems: allDoctors.length,
      itemListElement: allDoctors.map((doc, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: doc.nameBn,
        url: doc.consultantProfileUrl
          ? `${SITE_URL}${doc.consultantProfileUrl}`
          : `${pageUrl}#doctor-${doc.id || idx}`,
      })),
    });
  }

  // Diagnostic Center structured data
  if (post.diagnosticCenters && post.diagnosticCenters.length > 0) {
    graph.push({
      "@type": "ItemList",
      "@id": `${pageUrl}#diagnostic-list`,
      name: buildDynamicItemListName(
        post,
        "ডায়াগনস্টিক সেন্টার ও ল্যাব তালিকা",
        /(?:ডায়াগনস্টিক|ল্যাব|হাসপাতাল|মেডিকেল\s*সেন্টার|টেস্ট)/i
      ),
      description: post.excerptBn,
      numberOfItems: post.diagnosticCenters.length,
      itemListElement: post.diagnosticCenters.map((diag) => ({
        "@type": "ListItem",
        position: diag.rank,
        name: diag.nameBn,
        url: getFacilityUrl(diag.partnerStatus, diag.partnerProfileSlug, pageUrl),
      })),
    });
  }

  // Diagnostic Tests structured data (for pure test price guides)
  const diagTests = post.diagnosticTestPricingBn?.tests || (post.diagnosticTestPricingBn as unknown as { items?: typeof post.diagnosticTestPricingBn extends { tests: infer T } ? T : never })?.items || [];
  if (!post.diagnosticCenters && post.diagnosticTestPricingBn && diagTests.length > 0) {
    graph.push({
      "@type": "ItemList",
      "@id": `${pageUrl}#medical-tests-list`,
      name:
        post.diagnosticTestPricingBn.titleBn?.trim() ||
        buildDynamicItemListName(post, "ডায়াগনস্টিক টেস্ট ও খরচ তালিকা", /(?:টেস্ট|পরীক্ষা|খরচ)/i),
      description: post.excerptBn,
      numberOfItems: diagTests.length,
      itemListElement: diagTests.slice(0, 30).map((test, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "MedicalTest",
          name: test.testNameBn,
          description: `${test.testNameBn} (${test.categoryBn || ""}). সাধারণ বাজারদর: ${test.regularPriceRangeBn || ""}, হেলথ ক্লাব মেম্বার ছাড়: ১০-৩০%।`,
          url: pageUrl,
        },
      })),
    });
  }

  // Dental Clinic structured data
  if (post.dentalClinics && post.dentalClinics.length > 0) {
    graph.push({
      "@type": "ItemList",
      "@id": `${pageUrl}#dental-list`,
      name: buildDynamicItemListName(post, "ডেন্টাল ক্লিনিক ও সার্জন তালিকা", /(?:ডেন্টাল|দাঁত)/i),
      description: post.excerptBn,
      numberOfItems: post.dentalClinics.length,
      itemListElement: post.dentalClinics.map((clinic) => ({
        "@type": "ListItem",
        position: clinic.rank,
        item: {
          "@type": "Dentist",
          name: clinic.nameBn,
          description: `${clinic.doctorInChargeBn} (${clinic.degreesBn}). ${clinic.descriptionBn}`,
          ...(getFirstPhone(clinic.phone) ? { telephone: getFirstPhone(clinic.phone) } : {}),
          medicalSpecialty: "Dentistry",
          url: getFacilityUrl(clinic.partnerStatus, clinic.partnerProfileSlug, pageUrl),
        },
      })),
    });
  }

  // Physiotherapy Center structured data
  if (post.physiotherapyCenters && post.physiotherapyCenters.length > 0) {
    graph.push({
      "@type": "ItemList",
      "@id": `${pageUrl}#physiotherapy-list`,
      name: buildDynamicItemListName(
        post,
        "ফিজিওথেরাপি সেন্টার তালিকা",
        /(?:ফিজিওথেরাপি|রিহ্যাব|ফিজিও)/i
      ),
      description: post.excerptBn,
      numberOfItems: post.physiotherapyCenters.length,
      itemListElement: post.physiotherapyCenters.map((center) => ({
        "@type": "ListItem",
        position: center.rank,
        item: {
          "@type": "MedicalClinic",
          name: center.nameBn,
          description: `${center.doctorInChargeBn} (${center.degreesBn}). ${center.descriptionBn}`,
          ...(getFirstPhone(center.phone) ? { telephone: getFirstPhone(center.phone) } : {}),
          medicalSpecialty: "Physiotherapy",
          url: getFacilityUrl(center.partnerStatus, center.partnerProfileSlug, pageUrl),
        },
      })),
    });
  }

  // 24/7 Pharmacy structured data
  if (post.pharmacies && post.pharmacies.length > 0) {
    graph.push({
      "@type": "ItemList",
      "@id": `${pageUrl}#pharmacy-list`,
      name: buildDynamicItemListName(post, "২৪ ঘণ্টা ফার্মেসি তালিকা", /(?:ফার্মেসি|ওষুধ|মেডিসিন)/i),
      description: post.excerptBn,
      numberOfItems: post.pharmacies.length,
      itemListElement: post.pharmacies.map((pharmacy) => ({
        "@type": "ListItem",
        position: pharmacy.rank,
        item: {
          "@type": "Pharmacy",
          name: pharmacy.nameBn,
          description: pharmacy.descriptionBn,
          ...(getFirstPhone(pharmacy.phone) ? { telephone: getFirstPhone(pharmacy.phone) } : {}),
          url: getFacilityUrl(pharmacy.partnerStatus, pharmacy.partnerProfileSlug, pageUrl),
        },
      })),
    });
  }

  // Blood Bank and Voluntary Donor Organization structured data
  if (post.bloodBanks && post.bloodBanks.length > 0) {
    graph.push({
      "@type": "ItemList",
      "@id": `${pageUrl}#blood-banks-list`,
      name: buildDynamicItemListName(
        post,
        "ব্লাড ব্যাংক ও রক্তদান সংগঠন তালিকা",
        /(?:ব্লাড|রক্ত)/i
      ),
      description: post.excerptBn,
      numberOfItems: post.bloodBanks.length,
      itemListElement: post.bloodBanks.map((bank) => ({
        "@type": "ListItem",
        position: bank.rank,
        item: {
          "@type": "MedicalOrganization",
          name: bank.nameBn,
          description: bank.descriptionBn,
          ...(getFirstPhone(bank.phone) ? { telephone: getFirstPhone(bank.phone) } : {}),
          url: getFacilityUrl(bank.partnerStatus, bank.partnerProfileSlug, pageUrl),
        },
      })),
    });
  }

  // 24/7 Ambulance and Emergency Transport structured data
  if (post.ambulances && post.ambulances.length > 0) {
    graph.push({
      "@type": "ItemList",
      "@id": `${pageUrl}#ambulance-list`,
      name: buildDynamicItemListName(post, "জরুরি অ্যাম্বুলেন্স তালিকা", /(?:অ্যাম্বুলেন্স|জরুরি)/i),
      description: post.excerptBn,
      numberOfItems: post.ambulances.length,
      itemListElement: post.ambulances.map((amb) => ({
        "@type": "ListItem",
        position: amb.rank,
        item: {
          "@type": "EmergencyService",
          name: amb.nameBn,
          description: amb.descriptionBn,
          ...(getFirstPhone(amb.phone) ? { telephone: getFirstPhone(amb.phone) } : {}),
          url: getFacilityUrl(amb.partnerStatus, amb.partnerProfileSlug, pageUrl),
        },
      })),
    });
  }

  // Surgical and Critical Care procedure structured data
  if (post.surgicalCarePricingBn?.packages?.length) {
    graph.push({
      "@type": "ItemList",
      "@id": `${pageUrl}#surgery-price-guide`,
      name: post.surgicalCarePricingBn.titleBn,
      numberOfItems: post.surgicalCarePricingBn.packages.length,
      itemListElement: post.surgicalCarePricingBn.packages.map((pkg, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "MedicalProcedure",
          name: pkg.procedureOrTestNameBn,
          description: `${pkg.procedureOrTestNameBn}. বাজারদর: ${pkg.regularPriceRangeBn}, মেম্বার ছাড়: ১০-৩০%।`,
          url: `${pageUrl}#surgery-price-guide`,
        },
      })),
    });
  }

  if (post.criticalCarePricingBn?.packages?.length) {
    graph.push({
      "@type": "ItemList",
      "@id": `${pageUrl}#critical-care-price-guide`,
      name: post.criticalCarePricingBn.titleBn,
      numberOfItems: post.criticalCarePricingBn.packages.length,
      itemListElement: post.criticalCarePricingBn.packages.map((pkg, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "MedicalProcedure",
          name: pkg.serviceOrBedNameBn,
          description: `${pkg.serviceOrBedNameBn}. বাজারদর: ${pkg.regularPriceRangeBn}, মেম্বার ছাড়: ১০-৩০%।`,
          url: `${pageUrl}#critical-care-price-guide`,
        },
      })),
    });
  }

  // FAQ structured data: ensure every article generates a high-density Schema.org FAQPage graph with 5–8 conversational questions and precise answers
  const highDensityFaqs = getHighDensityBlogFaqs(post);
  if (highDensityFaqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      isPartOf: { "@id": `${pageUrl}#webpage` },
      mainEntity: highDensityFaqs.map((faq) => {
        const questionName = faq.questionBn;
        const answerText = faq.answerBn;
        return {
          "@type": "Question",
          name: questionName,
          acceptedAnswer: {
            "@type": "Answer",
            text: answerText,
          },
        };
      }),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
