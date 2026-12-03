import { BlogPost, BlogReviewer } from "@/types/blog";
import { formatArticleDate } from "@/lib/dateUtils";

/**
 * Health Club Editorial Team.
 * Sole authoritative reviewer for medical guides, diet charts, test price comparisons, and health articles.
 * Ensures zero individual doctor attribution while maintaining high clinical accuracy and E-E-A-T transparency.
 */
export const EDITORIAL_REVIEWER: BlogReviewer = {
  doctorNameBn: "হেলথ ক্লাব এডিটোরিয়াল টিম",
  doctorNameEn: "Health Club Editorial Team",
  degreesBn: "মেডিকেল কনটেন্ট, ডায়াগনস্টিক তথ্য ও স্বাস্থ্যসেবা যাচাইকরণ টিম",
  specialtyBn: "স্বাস্থ্যসেবা তথ্য সংকলন ও এডিটোরিয়াল রিভিউ",
  reviewDateBn: "",
  profileSlug: undefined,
};

/**
 * Resolves the authoritative reviewer for a blog post.
 * Always resolves strictly to the Health Club Editorial Team across all content
 * to eliminate individual doctor attribution.
 */
export function resolveBlogReviewer(post: BlogPost): BlogReviewer {
  const defaultDate = formatArticleDate(post.modifiedDate || post.publishedDate);
  const reviewDate =
    post.reviewedBy && typeof post.reviewedBy === "object" && post.reviewedBy.reviewDateBn
      ? post.reviewedBy.reviewDateBn
      : defaultDate;

  return {
    ...EDITORIAL_REVIEWER,
    reviewDateBn: reviewDate,
  };
}

/**
 * Generates Schema.org `reviewedBy` structured data for MedicalWebPage and BlogPosting.
 * Always outputs `Organization` typed for the Health Club Editorial Team.
 */
export function getReviewerSchema(reviewer: BlogReviewer, siteUrl: string) {
  return {
    "@type": "Organization",
    name: reviewer.doctorNameBn || "হেলথ ক্লাব এডিটোরিয়াল টিম",
    alternateName: reviewer.doctorNameEn || "Health Club Editorial Team",
    description:
      reviewer.degreesBn || "মেডিকেল কনটেন্ট, ডায়াগনস্টিক তথ্য ও স্বাস্থ্যসেবা যাচাইকরণ টিম",
    url: `${siteUrl}/about-us`,
  };
}
