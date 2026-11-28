import { BlogPost } from "@/types/blog";
import {
  SerpAnalysisResult,
  evaluateTitleMetric,
  evaluateSnippetMetric,
} from "./serpMetrics";
import {
  SERP_RULE_EVALUATORS,
  SerpContext,
  toCleanStringArray,
} from "./serpRules";

export * from "./serpMetrics";
export { SERP_RULE_EVALUATORS, type SerpContext, type SerpRuleEvaluator } from "./serpRules";

const FALLBACK_SERP_RESULT: SerpAnalysisResult = {
  score: 0,
  grade: "F",
  statusColor: "text-destructive",
  rules: [],
  titleBnMetric: evaluateTitleMetric(""),
  titleEnMetric: evaluateTitleMetric(""),
  descBnMetric: evaluateSnippetMetric(""),
  descEnMetric: evaluateSnippetMetric(""),
  summary: { passedCount: 0, warnCount: 0, failCount: 0 },
};

/**
 * Analyzes a blog post against SERP snippet, title length, description,
 * bilingual tags, and rich schema best practices.
 */
export function analyzeBlogPostSerp(post: Partial<BlogPost> | null): SerpAnalysisResult {
  if (!post) return FALLBACK_SERP_RESULT;

  try {
    const titleBn = (post.titleBn || "").trim();
    const titleEn = (post.titleEn || "").trim();
    const excerptBn = (post.excerptBn || "").trim();
    const excerptEn = (post.excerptEn || "").trim();
    const slug = (post.slug || "").trim();
    const coverImage = (post.coverImage || "").trim();
    const coverImageAlt = (post.coverImageAlt || "").trim();

    const metaKeywords = toCleanStringArray(post.metaKeywords);
    const tags = toCleanStringArray(post.tags);

    const rawFaqs = Array.isArray(post.faqs)
      ? post.faqs
      : typeof post.faqs === "string"
      ? (() => {
          try {
            const parsed = JSON.parse(post.faqs as string);
            return Array.isArray(parsed) ? parsed : [];
          } catch {
            return [];
          }
        })()
      : [];

    const authorName =
      typeof post.author === "string"
        ? post.author
        : typeof post.author === "object" && post.author
        ? (post.author.nameBn || (post.author as unknown as { name?: string })?.name || "")
        : "";
    const authorRole =
      typeof post.author === "object" && post.author
        ? (post.author.roleBn || (post.author as unknown as { role?: string })?.role || "")
        : "";

    const reviewerName =
      typeof post.reviewedBy === "string"
        ? post.reviewedBy
        : typeof post.reviewedBy === "object" && post.reviewedBy
        ? (post.reviewedBy.doctorNameBn || (post.reviewedBy as unknown as { name?: string })?.name || "")
        : "";

    const titleBnMetric = evaluateTitleMetric(titleBn);
    const titleEnMetric = evaluateTitleMetric(titleEn);
    const descBnMetric = evaluateSnippetMetric(excerptBn);
    const descEnMetric = evaluateSnippetMetric(excerptEn);

    const ctx: SerpContext = {
      titleBn,
      titleEn,
      excerptBn,
      excerptEn,
      slug,
      coverImage,
      coverImageAlt,
      metaKeywords,
      tags,
      faqs: rawFaqs,
      authorName,
      authorRole,
      reviewerName,
      titleBnMetric,
      titleEnMetric,
      descBnMetric,
      descEnMetric,
    };

    const rules = SERP_RULE_EVALUATORS.map((evaluate) => evaluate(ctx));

    let maxPossibleScore = 0;
    let earnedScore = 0;
    let passedCount = 0;
    let warnCount = 0;
    let failCount = 0;

    for (const r of rules) {
      maxPossibleScore += r.scoreWeight;
      if (r.status === "pass") {
        earnedScore += r.scoreWeight;
        passedCount++;
      } else if (r.status === "warn") {
        earnedScore += Math.round(r.scoreWeight * 0.55);
        warnCount++;
      } else {
        failCount++;
      }
    }

    const finalScore = maxPossibleScore > 0 ? Math.round((earnedScore / maxPossibleScore) * 100) : 0;
    const grade: "A+" | "A" | "B" | "C" | "F" =
      finalScore >= 95 ? "A+" : finalScore >= 85 ? "A" : finalScore >= 75 ? "B" : finalScore >= 60 ? "C" : "F";
    const statusColor =
      finalScore >= 85
        ? "text-emerald-600 dark:text-emerald-400"
        : finalScore >= 60
        ? "text-amber-600 dark:text-amber-400"
        : "text-destructive";

    return {
      score: finalScore,
      grade,
      statusColor,
      rules,
      titleBnMetric,
      titleEnMetric,
      descBnMetric,
      descEnMetric,
      summary: {
        passedCount,
        warnCount,
        failCount,
      },
    };
  } catch (err) {
    console.warn("Error running analyzeBlogPostSerp:", err);
    return FALLBACK_SERP_RESULT;
  }
}
