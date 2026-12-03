import { BlogPost } from "@/types/blog";
import { BLOG_FILTER_PILLS, BlogFilterPill } from "@/data/blog/blogCategories";
import {
  buildBilingualSearchIndex,
  scoreBilingualSearch,
} from "@/lib/search/bilingualSearchMatcher";

export interface PaginateBlogPostsOptions {
  page?: number;
  pageSize?: number;
  category?: string;
  search?: string;
  filterPills?: BlogFilterPill[];
}

export interface BlogFilterableItem {
  slug: string;
  category: string;
  titleBn: string;
  titleEn: string;
  excerptBn: string;
  excerptEn: string;
  tags?: string[];
  metaKeywords?: string[];
  searchIndex?: string;
}

export interface PaginatedBlogPostsResult<T = BlogPost> {
  posts: T[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
}

export const DEFAULT_BLOG_PAGE_SIZE = 9;

/**
 * Filter and paginate blog posts or cards deterministically with bilingual,
 * Banglish transliteration, Unicode NFC, and relevance ranking support.
 */
export function paginateBlogPosts<T extends BlogFilterableItem = BlogPost>(
  allPosts: T[],
  options: PaginateBlogPostsOptions = {}
): PaginatedBlogPostsResult<T> {
  const pageSize = Math.max(1, options.pageSize || DEFAULT_BLOG_PAGE_SIZE);
  const rawPage = Math.max(1, options.page || 1);
  const selectedCategory = options.category?.trim() || "all";
  const query = options.search?.trim() || "";
  const filterPills = options.filterPills || BLOG_FILTER_PILLS;

  // 1. Category Filter
  const categoryFiltered = allPosts.filter((post) => {
    if (selectedCategory !== "all") {
      const activePill = filterPills.find((p) => p.id === selectedCategory);
      if (activePill?.matchingCategories && activePill.matchingCategories.length > 0) {
        if (!activePill.matchingCategories.includes(post.category)) {
          return false;
        }
      } else if (post.category !== selectedCategory) {
        return false;
      }
    }
    return true;
  });

  // 2. Bilingual / Multi-Word / Banglish Search Filtering & Ranking
  let filtered: T[] = categoryFiltered;
  if (query) {
    const scored: Array<{ post: T; score: number }> = [];
    for (const post of categoryFiltered) {
      const searchIndexObj = buildBilingualSearchIndex({
        primary: [post.titleBn, post.titleEn],
        aliases: [
          post.slug.replace(/-/g, " "),
          ...(post.tags || []),
          ...(post.metaKeywords || []),
        ],
        secondary: [post.excerptBn, post.excerptEn, post.searchIndex || ""],
      });

      const score = scoreBilingualSearch(searchIndexObj, query);
      if (score > 0) {
        scored.push({ post, score });
      }
    }
    scored.sort((a, b) => b.score - a.score);
    filtered = scored.map((entry) => entry.post);
  }

  const totalItems = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const currentPage = Math.min(rawPage, totalPages);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const posts = filtered.slice(startIndex, endIndex);

  return {
    posts,
    totalItems,
    totalPages,
    currentPage,
    pageSize,
  };
}

/**
 * Extract verified facility or specialist count and localized label from a blog post.
 */
export function getPostFacilityMeta(post: BlogPost): {
  count: number;
  labelBn: string;
  labelEn: string;
} {
  if (post.hospitals && post.hospitals.length > 0) {
    return {
      count: post.hospitals.length,
      labelBn: "প্রতিষ্ঠান",
      labelEn: post.hospitals.length === 1 ? "Hospital" : "Hospitals",
    };
  }
  if (post.diagnosticCenters && post.diagnosticCenters.length > 0) {
    return {
      count: post.diagnosticCenters.length,
      labelBn: "ডায়াগনস্টিক",
      labelEn: post.diagnosticCenters.length === 1 ? "Center" : "Centers",
    };
  }
  if (post.dentalClinics && post.dentalClinics.length > 0) {
    return {
      count: post.dentalClinics.length,
      labelBn: "ক্লিনিক",
      labelEn: post.dentalClinics.length === 1 ? "Clinic" : "Clinics",
    };
  }
  if (post.physiotherapyCenters && post.physiotherapyCenters.length > 0) {
    return {
      count: post.physiotherapyCenters.length,
      labelBn: "সেন্টার",
      labelEn: post.physiotherapyCenters.length === 1 ? "Center" : "Centers",
    };
  }
  if (post.pharmacies && post.pharmacies.length > 0) {
    return {
      count: post.pharmacies.length,
      labelBn: "ফার্মেসি",
      labelEn: post.pharmacies.length === 1 ? "Pharmacy" : "Pharmacies",
    };
  }
  if (post.bloodBanks && post.bloodBanks.length > 0) {
    return {
      count: post.bloodBanks.length,
      labelBn: "ব্লাড ব্যাংক",
      labelEn: post.bloodBanks.length === 1 ? "Blood Bank" : "Blood Banks",
    };
  }
  if (post.ambulances && post.ambulances.length > 0) {
    return {
      count: post.ambulances.length,
      labelBn: "অ্যাম্বুলেন্স",
      labelEn: post.ambulances.length === 1 ? "Ambulance" : "Ambulances",
    };
  }
  if (post.doctorGroups && post.doctorGroups.length > 0) {
    const docCount = post.doctorGroups.flatMap((g) => g.doctors).length;
    if (docCount > 0) {
      return {
        count: docCount,
        labelBn: "বিশেষজ্ঞ",
        labelEn: docCount === 1 ? "Specialist" : "Specialists",
      };
    }
  }
  return { count: 0, labelBn: "প্রতিষ্ঠান", labelEn: "Facilities" };
}
