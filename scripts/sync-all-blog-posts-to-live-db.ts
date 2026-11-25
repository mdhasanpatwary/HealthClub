import dotenv from "dotenv";
dotenv.config();
dotenv.config({ path: ".env.local", override: true });

import fs from "fs";
import path from "path";

const ALLOWED_PRISMA_FIELDS = new Set([
  "slug",
  "titleBn",
  "titleEn",
  "excerptBn",
  "excerptEn",
  "category",
  "categoryNameBn",
  "categoryNameEn",
  "publishedDate",
  "modifiedDate",
  "readTimeBn",
  "readTimeEn",
  "coverImage",
  "coverImageAlt",
  "author",
  "hospitalCount",
  "facilityCount",
  "facilityLabelBn",
  "facilityLabelEn",
  "keyHighlightsBn",
  "introParagraphsBn",
  "diagnosticComparisonTable",
  "diagnosticCenters",
  "diagnosticTestPricingBn",
  "bookingGuideBn",
  "selectionGuideBn",
  "faqs",
  "relatedSlugs",
  "metaKeywords",
  "tags",
  "contentPayload",
]);

async function main() {
  console.log("Starting full sync of 296 blog posts to live PostgreSQL database...");

  const backupPath = path.resolve(
    process.cwd(),
    "backups/blog_posts_backup_2026-10-18.json"
  );
  if (!fs.existsSync(backupPath)) {
    throw new Error(`Backup file not found at: ${backupPath}`);
  }

  const posts = JSON.parse(fs.readFileSync(backupPath, "utf-8")) as Array<
    Record<string, unknown>
  >;
  console.log(`Loaded ${posts.length} blog posts from backup.`);

  const { prisma } = await import("../src/lib/prisma");

  let upsertedCount = 0;
  let errorCount = 0;

  for (let i = 0; i < posts.length; i++) {
    const post = posts[i];
    const slug = (post.slug as string).toLowerCase().trim();

    const payloadObj =
      typeof post.contentPayload === "object" && post.contentPayload !== null
        ? (post.contentPayload as Record<string, unknown>)
        : { ...post };

    const mergedPayload = {
      ...payloadObj,
      ...(post.hospitals ? { hospitals: post.hospitals } : {}),
      ...(post.comparisonTable ? { comparisonTable: post.comparisonTable } : {}),
      ...(post.emergencyDirectoryBn ? { emergencyDirectoryBn: post.emergencyDirectoryBn } : {}),
      ...(post.diagnosticTestPricingBn ? { diagnosticTestPricingBn: post.diagnosticTestPricingBn } : {}),
      ...(post.geoAnswerCapsule ? { geoAnswerCapsule: post.geoAnswerCapsule } : {}),
      ...(post.reviewedBy ? { reviewedBy: post.reviewedBy } : {}),
      ...(post.clinicalSources ? { clinicalSources: post.clinicalSources } : {}),
      ...(post.bookingGuideBn ? { bookingGuideBn: post.bookingGuideBn } : {}),
      ...(post.selectionGuideBn ? { selectionGuideBn: post.selectionGuideBn } : {}),
    };

    const postData: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(post)) {
      if (ALLOWED_PRISMA_FIELDS.has(key)) {
        postData[key] = val;
      }
    }
    postData.slug = slug;
    postData.contentPayload = mergedPayload;

    try {
      await prisma.blogPost.upsert({
        where: { slug },
        update: postData,
        create: {
          ...postData,
          slug,
        } as never,
      });
      upsertedCount++;
      if (upsertedCount % 50 === 0 || i === posts.length - 1) {
        console.log(`Progress: ${upsertedCount}/${posts.length} posts upserted...`);
      }
    } catch (err) {
      console.error(`Failed to upsert post: ${slug}`, err);
      errorCount++;
    }
  }

  const totalInDb = await prisma.blogPost.count();
  console.log(`\nSync Finished!`);
  console.log(`Successfully upserted: ${upsertedCount} posts`);
  console.log(`Errors encountered: ${errorCount}`);
  console.log(`Total BlogPost records in Live DB now: ${totalInDb}`);
}

main().catch((err) => {
  console.error("Execution failed:", err);
  process.exit(1);
});
