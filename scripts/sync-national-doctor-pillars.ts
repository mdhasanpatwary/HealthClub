import dotenv from "dotenv";
dotenv.config();
dotenv.config({ path: ".env.local", override: true });

import fs from "fs";
import path from "path";

const DATA_FILES = [
  "scripts/data/national-kidney-doctors-post.json",
  "scripts/data/national-cardiologists-post.json",
  "scripts/data/national-gynecologists-post.json",
  "scripts/data/national-medicine-doctors-post.json",
  "scripts/data/national-child-specialists-post.json",
  "scripts/data/national-orthopedic-doctors-post.json",
  "scripts/data/national-neurologists-post.json",
  "scripts/data/national-gastroenterologists-post.json",
  "scripts/data/national-pulmonologists-post.json",
  "scripts/data/national-endocrinologists-post.json",
  "scripts/data/national-dermatologists-post.json",
  "scripts/data/national-ent-specialists-post.json",
  "scripts/data/national-eye-specialists-post.json",
  "scripts/data/national-urologists-post.json",
  "scripts/data/national-oncologists-post.json",
  "scripts/data/national-psychiatrists-post.json",
  "scripts/data/national-general-surgeons-post.json",
  "scripts/data/national-neurosurgeons-post.json",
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
  console.log("Loading national doctor guide post payloads...");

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
        ...(post.doctorGroups ? { doctorGroups: post.doctorGroups } : {}),
        ...(post.chamberHubsBn ? { chamberHubsBn: post.chamberHubsBn } : {}),
        ...(post.geoAnswerCapsule
          ? { geoAnswerCapsule: post.geoAnswerCapsule }
          : {}),
        ...(post.reviewedBy ? { reviewedBy: post.reviewedBy } : {}),
        ...(post.clinicalSources
          ? { clinicalSources: post.clinicalSources }
          : {}),
        ...(post.kidneyCarePricingBn
          ? { kidneyCarePricingBn: post.kidneyCarePricingBn }
          : {}),
        ...(post.cardiacCarePricingBn
          ? { cardiacCarePricingBn: post.cardiacCarePricingBn }
          : {}),
        ...(post.maternityCarePricingBn
          ? { maternityCarePricingBn: post.maternityCarePricingBn }
          : {}),
        ...(post.pediatricCarePricingBn
          ? { pediatricCarePricingBn: post.pediatricCarePricingBn }
          : {}),
        ...(post.orthopedicCarePricingBn
          ? { orthopedicCarePricingBn: post.orthopedicCarePricingBn }
          : {}),
        ...(post.neurologyCarePricingBn
          ? { neurologyCarePricingBn: post.neurologyCarePricingBn }
          : {}),
        ...(post.skinCarePricingBn
          ? { skinCarePricingBn: post.skinCarePricingBn }
          : {}),
        ...(post.diabetesCarePricingBn
          ? { diabetesCarePricingBn: post.diabetesCarePricingBn }
          : {}),
        ...(post.entCarePricingBn
          ? { entCarePricingBn: post.entCarePricingBn }
          : {}),
        ...(post.eyeCarePricingBn
          ? { eyeCarePricingBn: post.eyeCarePricingBn }
          : {}),
        ...(post.surgicalCarePricingBn
          ? { surgicalCarePricingBn: post.surgicalCarePricingBn }
          : {}),
        ...(post.psychiatryCarePricingBn
          ? { psychiatryCarePricingBn: post.psychiatryCarePricingBn }
          : {}),
        ...(post.diagnosticTestPricingBn
          ? { diagnosticTestPricingBn: post.diagnosticTestPricingBn }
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
