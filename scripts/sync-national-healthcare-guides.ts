import dotenv from "dotenv";
dotenv.config();
dotenv.config({ path: ".env.local", override: true });

import fs from "fs";
import path from "path";

const DATA_FILES = [
  "scripts/data/national-emergency-drugs-post.json",
  "scripts/data/national-top-10-hospitals-post.json",
  "scripts/data/national-specialized-hospitals-post.json",
  "scripts/data/national-government-hospitals-category-post.json",
];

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
  console.log("Loading national healthcare guide post payloads...");

  const newPosts: Array<Record<string, unknown>> = [];
  for (const relPath of DATA_FILES) {
    const fullPath = path.resolve(process.cwd(), relPath);
    if (!fs.existsSync(fullPath)) {
      throw new Error(`Data file not found: ${fullPath}`);
    }
    const raw = fs.readFileSync(fullPath, "utf-8");
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    newPosts.push(parsed);
    console.log(`✓ Loaded: ${parsed.slug} (${parsed.titleBn})`);
  }

  // 1. Sync to backups/blog_posts_backup_2026-10-18.json
  const backupPath = path.resolve(
    process.cwd(),
    "backups/blog_posts_backup_2026-10-18.json"
  );
  if (!fs.existsSync(backupPath)) {
    throw new Error(`Backup file not found: ${backupPath}`);
  }

  const rawBackup = fs.readFileSync(backupPath, "utf-8");
  const backupList = JSON.parse(rawBackup) as Array<Record<string, unknown>>;
  console.log(`Current backup contains ${backupList.length} posts.`);

  const backupMap = new Map<string, Record<string, unknown>>();
  for (const p of backupList) {
    if (typeof p.slug === "string") {
      backupMap.set(p.slug.toLowerCase().trim(), p);
    }
  }

  for (const post of newPosts) {
    const slug = (post.slug as string).toLowerCase().trim();
    backupMap.set(slug, post);
    console.log(`✓ Upserted into backup map: ${slug}`);
  }

  const updatedBackupList = Array.from(backupMap.values());
  fs.writeFileSync(
    backupPath,
    JSON.stringify(updatedBackupList, null, 2),
    "utf-8"
  );
  console.log(
    `✓ Successfully saved ${updatedBackupList.length} posts to ${path.basename(
      backupPath
    )}`
  );

  // 2. Sync to PostgreSQL Database via Prisma
  try {
    const { prisma } = await import("../src/lib/prisma");

    if (!prisma?.blogPost) {
      console.warn("Prisma blogPost client not available. Skipping DB upsert.");
      return;
    }

    console.log("Connecting to PostgreSQL to upsert blog posts...");
    for (const post of newPosts) {
      const slug = (post.slug as string).toLowerCase().trim();
      const payloadObj =
        typeof post.contentPayload === "object" && post.contentPayload !== null
          ? (post.contentPayload as Record<string, unknown>)
          : { ...post };

      const mergedPayload = {
        ...payloadObj,
        ...(post.hospitals ? { hospitals: post.hospitals } : {}),
        ...(post.comparisonTable
          ? { comparisonTable: post.comparisonTable }
          : {}),
        ...(post.emergencyDirectoryBn
          ? { emergencyDirectoryBn: post.emergencyDirectoryBn }
          : {}),
        ...(post.pharmacyCarePricingBn
          ? { pharmacyCarePricingBn: post.pharmacyCarePricingBn }
          : {}),
        ...(post.geoAnswerCapsule
          ? { geoAnswerCapsule: post.geoAnswerCapsule }
          : {}),
        ...(post.reviewedBy ? { reviewedBy: post.reviewedBy } : {}),
        ...(post.clinicalSources
          ? { clinicalSources: post.clinicalSources }
          : {}),
      };

      const postData: Record<string, unknown> = {};
      for (const [key, val] of Object.entries(post)) {
        if (ALLOWED_PRISMA_FIELDS.has(key)) {
          postData[key] = val;
        }
      }
      postData.slug = slug;
      postData.contentPayload = mergedPayload;

      await prisma.blogPost.upsert({
        where: { slug },
        update: postData,
        create: {
          ...postData,
          slug,
        } as never,
      });

      console.log(`✓ DB Upserted: ${slug}`);
    }

    const totalCount = await prisma.blogPost.count();
    console.log(`Total blog posts in DB now: ${totalCount}`);
  } catch (err) {
    console.error("Database sync error:", err);
    throw err;
  }
}

main().catch((err) => {
  console.error("Execution failed:", err);
  process.exit(1);
});
