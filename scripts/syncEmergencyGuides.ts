import dotenv from "dotenv";
dotenv.config();
dotenv.config({ path: ".env.local", override: true });

import fs from "fs";
import path from "path";
import { FENI_BLOOD_BANK_AND_DONORS_GUIDE } from "../src/data/blog/posts/feniBloodBankAndDonorsGuide";
import { FENI_AMBULANCE_AND_OXYGEN_SERVICE_GUIDE } from "../src/data/blog/posts/feniAmbulanceAndOxygenServiceGuide";
import { FENI_EMERGENCY_SERVICES_GUIDE } from "../src/data/blog/posts/feniEmergencyServicesGuide";
import { FENI_EMERGENCY_FIRST_AID_GUIDE } from "../src/data/blog/posts/feniEmergencyFirstAidGuide";
import { FENI_SADAR_HOSPITAL_GUIDE } from "../src/data/blog/posts/feniSadarHospitalGuide";
import { FENI_NORMAL_DELIVERY_AND_CESAREAN_COST_GUIDE } from "../src/data/blog/posts/feniNormalDeliveryCesareanGuide";
import { BEST_10_HOSPITALS_IN_FENI } from "../src/data/blog/posts/best10HospitalsInFeni";
import { getPostFacilityMeta } from "../src/app/blog/utils/blogPagination";
import { BlogPost } from "../src/types/blog";

const TARGET_POSTS: BlogPost[] = [
  FENI_BLOOD_BANK_AND_DONORS_GUIDE,
  FENI_AMBULANCE_AND_OXYGEN_SERVICE_GUIDE,
  FENI_EMERGENCY_SERVICES_GUIDE,
  FENI_EMERGENCY_FIRST_AID_GUIDE,
  FENI_SADAR_HOSPITAL_GUIDE,
  FENI_NORMAL_DELIVERY_AND_CESAREAN_COST_GUIDE,
  BEST_10_HOSPITALS_IN_FENI,
];

async function main() {
  const backupFile = path.resolve(process.cwd(), "backups/blog_posts_backup_2026-10-18.json");
  console.log(`Reading backup file from: ${backupFile}`);

  if (!fs.existsSync(backupFile)) {
    throw new Error(`Backup file not found at ${backupFile}`);
  }

  const raw = fs.readFileSync(backupFile, "utf-8");
  const posts = JSON.parse(raw) as Array<Record<string, unknown>>;
  console.log(`Loaded ${posts.length} posts from backup.`);

  for (const post of TARGET_POSTS) {
    const slug = post.slug.toLowerCase().trim();
    const facilityMeta = getPostFacilityMeta(post);
    const hospitalCount = post.hospitals?.length ?? 0;
    const facilityCount = post.facilityCount !== undefined ? post.facilityCount : facilityMeta.count;
    const facilityLabelBn = post.facilityLabelBn || facilityMeta.labelBn;
    const facilityLabelEn = post.facilityLabelEn || facilityMeta.labelEn;

    const existingIndex = posts.findIndex((p) => (p.slug as string)?.toLowerCase().trim() === slug);
    const existingPost = existingIndex >= 0 ? posts[existingIndex] : null;
    const existingPayload = (existingPost?.contentPayload as Record<string, unknown>) || {};

    const contentPayload: Record<string, unknown> = {
      ...existingPayload,
      ...(post as unknown as Record<string, unknown>),
      slug,
      titleBn: post.titleBn,
      titleEn: post.titleEn,
      excerptBn: post.excerptBn,
      excerptEn: post.excerptEn,
      category: post.category,
      categoryNameBn: post.categoryNameBn || "",
      categoryNameEn: post.categoryNameEn || "",
      publishedDate: post.publishedDate || "2026-10-30",
      modifiedDate: post.modifiedDate || "2026-10-30",
      readTimeBn: post.readTimeBn,
      readTimeEn: post.readTimeEn,
      coverImage: post.coverImage,
      coverImageAlt: post.coverImageAlt,
      author: post.author,
      reviewedBy: post.reviewedBy,
      tags: post.tags,
      metaKeywords: post.metaKeywords,
      keyHighlightsBn: post.keyHighlightsBn,
      introParagraphsBn: post.introParagraphsBn,
      selectionGuideBn: post.selectionGuideBn,
      emergencyDirectoryBn: post.emergencyDirectoryBn,
      faqs: post.faqs,
      relatedSlugs: post.relatedSlugs,
      geoAnswerCapsule: post.geoAnswerCapsule,
      bloodBanks: post.bloodBanks || existingPayload.bloodBanks,
      bloodBankComparisonTable: post.bloodBankComparisonTable || existingPayload.bloodBankComparisonTable,
      bloodCarePricingBn: post.bloodCarePricingBn || existingPayload.bloodCarePricingBn,
      ambulances: post.ambulances || existingPayload.ambulances,
      ambulanceComparisonTable: post.ambulanceComparisonTable || existingPayload.ambulanceComparisonTable,
      ambulanceCarePricingBn: post.ambulanceCarePricingBn || existingPayload.ambulanceCarePricingBn,
      hospitals: post.hospitals || existingPayload.hospitals,
      comparisonTable: post.comparisonTable || existingPayload.comparisonTable,
      doctorGroups: post.doctorGroups || existingPayload.doctorGroups,
      chamberHubsBn: post.chamberHubsBn || existingPayload.chamberHubsBn,
      sadarHospitalPricingBn: post.sadarHospitalPricingBn || existingPayload.sadarHospitalPricingBn,
      maternityCarePricingBn: post.maternityCarePricingBn || existingPayload.maternityCarePricingBn,
    };

    const cleanPostRecord: Record<string, unknown> = {
      ...(existingPost || {}),
      slug,
      titleBn: post.titleBn,
      titleEn: post.titleEn,
      excerptBn: post.excerptBn,
      excerptEn: post.excerptEn,
      category: post.category,
      categoryNameBn: post.categoryNameBn || "",
      categoryNameEn: post.categoryNameEn || "",
      publishedDate: post.publishedDate || "2026-10-30",
      modifiedDate: post.modifiedDate || "2026-10-30",
      readTimeBn: post.readTimeBn,
      readTimeEn: post.readTimeEn,
      coverImage: post.coverImage,
      coverImageAlt: post.coverImageAlt,
      author: post.author,
      reviewedBy: post.reviewedBy,
      hospitalCount,
      facilityCount,
      facilityLabelBn,
      facilityLabelEn,
      keyHighlightsBn: post.keyHighlightsBn,
      introParagraphsBn: post.introParagraphsBn,
      diagnosticComparisonTable: post.diagnosticComparisonTable || existingPost?.diagnosticComparisonTable || null,
      diagnosticCenters: post.diagnosticCenters || existingPost?.diagnosticCenters || null,
      diagnosticTestPricingBn: post.diagnosticTestPricingBn || existingPost?.diagnosticTestPricingBn || null,
      bookingGuideBn: post.bookingGuideBn || existingPost?.bookingGuideBn || null,
      selectionGuideBn: post.selectionGuideBn || existingPost?.selectionGuideBn || null,
      faqs: post.faqs,
      relatedSlugs: post.relatedSlugs,
      metaKeywords: post.metaKeywords,
      tags: post.tags,
      contentPayload,
    };
    if (existingIndex >= 0) {
      posts[existingIndex] = {
        ...posts[existingIndex],
        ...cleanPostRecord,
        updatedAt: new Date().toISOString(),
      };
      console.log(`Updated post in backup: ${slug}`);
    } else {
      posts.push({
        id: `post-${slug}`,
        ...cleanPostRecord,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      console.log(`Appended new post to backup: ${slug}`);
    }
  }

  // Write updated backup JSON
  fs.writeFileSync(backupFile, JSON.stringify(posts, null, 2), "utf-8");
  console.log(`Successfully saved ${posts.length} posts to ${backupFile}`);

  // Attempt database sync
  try {
    const { prisma } = await import("../src/lib/prisma");
    console.log("Attempting database sync with Prisma...");

    const ALLOWED_COLUMNS = [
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
    ];

    for (const post of TARGET_POSTS) {
      const slug = post.slug.toLowerCase().trim();
      const backupPost = posts.find((p) => p.slug === slug);
      if (!backupPost) continue;

      const dataToSave: Record<string, unknown> = {};
      for (const col of ALLOWED_COLUMNS) {
        if (col in backupPost) {
          dataToSave[col] = backupPost[col];
        }
      }
      dataToSave.slug = slug;

      await prisma.blogPost.upsert({
        where: { slug },
        update: dataToSave,
        create: dataToSave as never,
      });
      console.log(`Synced DB record for: ${slug}`);
    }
    await prisma.$disconnect();
    console.log("Database sync completed successfully!");
  } catch (dbErr) {
    const errorWithCode = dbErr as { message?: string; code?: string };
    console.log("Note: Database direct connection skipped or blocked in sandbox (backup JSON updated):", errorWithCode.message, errorWithCode.code);
  }
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
