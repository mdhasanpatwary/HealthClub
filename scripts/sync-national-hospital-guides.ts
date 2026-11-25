import dotenv from "dotenv";
dotenv.config();
dotenv.config({ path: ".env.local", override: true });

import fs from "fs";
import path from "path";

const DATA_FILES = [
  "scripts/data/national-dmch-post.json",
  "scripts/data/national-suhrawardy-post.json",
  "scripts/data/national-mitford-post.json",
  "scripts/data/national-mugda-post.json",
  "scripts/data/national-nicvd-post.json",
  "scripts/data/national-nins-post.json",
  "scripts/data/national-nikdu-post.json",
  "scripts/data/national-burn-institute-post.json",
  "scripts/data/national-nicrh-post.json",
  "scripts/data/national-shishu-hospital-post.json",
  "scripts/data/national-nio-post.json",
  "scripts/data/national-nidch-post.json",
  "scripts/data/national-nimh-post.json",
  "scripts/data/national-ent-institute-post.json",
  "scripts/data/national-cmch-post.json",
  "scripts/data/national-somch-post.json",
  "scripts/data/national-rmch-post.json",
  "scripts/data/national-mmch-post.json",
  "scripts/data/national-sbmch-post.json",
  "scripts/data/national-rpmch-post.json",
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
  console.log("Loading national government hospital guide payloads...");

  const newPosts: Array<Record<string, unknown>> = [];
  for (const relPath of DATA_FILES) {
    const fullPath = path.resolve(process.cwd(), relPath);
    if (!fs.existsSync(fullPath)) {
      console.warn(`Data file not found (skipping): ${fullPath}`);
      continue;
    }
    const raw = fs.readFileSync(fullPath, "utf-8");
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    newPosts.push(parsed);
    console.log(`✓ Loaded: ${parsed.slug} (${parsed.titleBn})`);
  }

  if (newPosts.length === 0) {
    console.log("No new hospital posts to sync. Exiting.");
    return;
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

    console.log("Connecting to PostgreSQL to upsert hospital blog posts...");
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
        ...(post.diagnosticTestPricingBn
          ? { diagnosticTestPricingBn: post.diagnosticTestPricingBn }
          : {}),
        ...(post.geoAnswerCapsule
          ? { geoAnswerCapsule: post.geoAnswerCapsule }
          : {}),
        ...(post.reviewedBy ? { reviewedBy: post.reviewedBy } : {}),
        ...(post.clinicalSources
          ? { clinicalSources: post.clinicalSources }
          : {}),
        ...(post.bookingGuideBn ? { bookingGuideBn: post.bookingGuideBn } : {}),
        ...(post.selectionGuideBn
          ? { selectionGuideBn: post.selectionGuideBn }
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
    console.error("Database sync error (non-fatal if offline/remote DB):", err);
  }
}

main().catch((err) => {
  console.error("Execution failed:", err);
  process.exit(1);
});
