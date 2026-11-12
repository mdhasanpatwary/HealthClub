import dotenv from "dotenv";
dotenv.config();
dotenv.config({ path: ".env.local", override: true });

import fs from "fs";
import path from "path";
import { BLOG_POSTS } from "../src/data/blog/blogPosts";
import { getPostFacilityMeta } from "../src/app/blog/utils/blogPagination";

async function main() {
  const { prisma } = await import("../src/lib/prisma");
  // Check for the most recent complete backup file first (contains all 106 posts)
  const defaultBackup = path.resolve(process.cwd(), "backups/blog_posts_backup_2026-10-18.json");
  const fallbackBackup1 = path.resolve(process.cwd(), "backups/blog_posts_backup_2026-09-29.json");
  const fallbackBackup2 = path.resolve(process.cwd(), "backups/blog_posts_backup_2026-09-28.json");
  const backupPath = fs.existsSync(defaultBackup)
    ? defaultBackup
    : fs.existsSync(fallbackBackup1)
    ? fallbackBackup1
    : fs.existsSync(fallbackBackup2)
    ? fallbackBackup2
    : null;

  if (backupPath) {
    console.log(`Starting migration/seeding of all blog posts from complete backup (${path.basename(backupPath)})...`);
    const raw = fs.readFileSync(backupPath, "utf-8");
    const backupPosts = JSON.parse(raw) as Array<Record<string, unknown>>;
    console.log(`Found ${backupPosts.length} posts in backup file.`);

    const ALLOWED_FIELDS = new Set([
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

    let count = 0;
    for (const post of backupPosts) {
      const slug = (post.slug as string)?.toLowerCase().trim();
      if (!slug) continue;

      const payloadObj =
        typeof post.contentPayload === "object" && post.contentPayload !== null
          ? (post.contentPayload as Record<string, unknown>)
          : { ...post };

      const mergedPayload = {
        ...payloadObj,
        ...(post.geoAnswerCapsule ? { geoAnswerCapsule: post.geoAnswerCapsule } : {}),
        ...(post.reviewedBy ? { reviewedBy: post.reviewedBy } : {}),
        ...(post.clinicalSources ? { clinicalSources: post.clinicalSources } : {}),
        ...(post.doctorGroups ? { doctorGroups: post.doctorGroups } : {}),
      };

      const postData: Record<string, unknown> = {};
      for (const [key, val] of Object.entries(post)) {
        if (ALLOWED_FIELDS.has(key)) {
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

      count++;
      if (count % 20 === 0 || count === backupPosts.length) {
        console.log(`Synced ${count}/${backupPosts.length} posts...`);
      }
    }
  } else {
    console.log(`Backup file not found. Seeding ${BLOG_POSTS.length} static blog posts from code...`);
    let count = 0;
    for (const post of BLOG_POSTS) {
      const facilityMeta = getPostFacilityMeta(post);
      const hospitalCount = post.hospitals?.length ?? 0;
      const facilityCount = facilityMeta.count;
      const facilityLabelBn = facilityMeta.labelBn;
      const facilityLabelEn = facilityMeta.labelEn;

      const data = {
        slug: post.slug.toLowerCase().trim(),
        titleBn: post.titleBn,
        titleEn: post.titleEn,
        excerptBn: post.excerptBn,
        excerptEn: post.excerptEn,
        category: post.category,
        categoryNameBn: post.categoryNameBn || "",
        categoryNameEn: post.categoryNameEn || "",
        publishedDate: post.publishedDate,
        modifiedDate: post.modifiedDate || post.publishedDate,
        readTimeBn: post.readTimeBn,
        readTimeEn: post.readTimeEn,
        coverImage: post.coverImage,
        coverImageAlt: post.coverImageAlt || post.titleBn,
        author: JSON.parse(JSON.stringify(post.author)),
        hospitalCount,
        facilityCount,
        facilityLabelBn,
        facilityLabelEn,
        keyHighlightsBn: post.keyHighlightsBn ? JSON.parse(JSON.stringify(post.keyHighlightsBn)) : null,
        introParagraphsBn: post.introParagraphsBn ? JSON.parse(JSON.stringify(post.introParagraphsBn)) : null,
        diagnosticComparisonTable: post.diagnosticComparisonTable
          ? JSON.parse(JSON.stringify(post.diagnosticComparisonTable))
          : null,
        diagnosticCenters: post.diagnosticCenters ? JSON.parse(JSON.stringify(post.diagnosticCenters)) : null,
        diagnosticTestPricingBn: post.diagnosticTestPricingBn
          ? JSON.parse(JSON.stringify(post.diagnosticTestPricingBn))
          : null,
        bookingGuideBn: post.bookingGuideBn ? JSON.parse(JSON.stringify(post.bookingGuideBn)) : null,
        selectionGuideBn: post.selectionGuideBn ? JSON.parse(JSON.stringify(post.selectionGuideBn)) : null,
        faqs: post.faqs ? JSON.parse(JSON.stringify(post.faqs)) : null,
        relatedSlugs: post.relatedSlugs ? JSON.parse(JSON.stringify(post.relatedSlugs)) : null,
        metaKeywords: post.metaKeywords ? JSON.parse(JSON.stringify(post.metaKeywords)) : null,
        tags: post.tags ? JSON.parse(JSON.stringify(post.tags)) : null,
        contentPayload: JSON.parse(JSON.stringify(post)),
      };

      await prisma.blogPost.upsert({
        where: { slug: data.slug },
        update: data,
        create: data,
      });

      count++;
      if (count % 10 === 0 || count === BLOG_POSTS.length) {
        console.log(`Synced ${count}/${BLOG_POSTS.length} posts...`);
      }
    }
  }

  const totalInDb = await prisma.blogPost.count();
  console.log(`✅ Seeding complete! Total BlogPost rows in database: ${totalInDb}`);
  await prisma.$disconnect?.();
}

main()
  .catch((err) => {
    console.error("❌ Error seeding blog posts:", err);
    process.exit(1);
  })
  .then(() => {
    process.exit(0);
  });
