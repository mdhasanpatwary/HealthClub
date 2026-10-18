import "dotenv/config";
import fs from "fs";
import path from "path";
import { prisma } from "../src/lib/prisma";
import { getPostFacilityMeta } from "../src/app/blog/utils/blogPagination";
import { BlogPost } from "../src/types/blog";

import { pcosGuidePost } from "./seedData/pcosGuide";
import { hepatitisGuidePost } from "./seedData/hepatitisGuide";
import { uricAcidGuidePost } from "./seedData/uricAcidGuide";
import { plidGuidePost } from "./seedData/plidGuide";
import { dentalGuidePost } from "./seedData/dentalGuide";

const newPosts: BlogPost[] = [
  pcosGuidePost,
  hepatitisGuidePost,
  uricAcidGuidePost,
  plidGuidePost,
  dentalGuidePost,
];

async function main() {
  console.log(`Starting insertion of ${newPosts.length} clinical disease and investigation guides into PostgreSQL...`);

  for (const post of newPosts) {
    const slug = post.slug.toLowerCase().trim();
    const facilityMeta = getPostFacilityMeta(post);
    const hospitalCount = post.hospitals?.length ?? 0;
    const facilityCount = post.facilityCount !== undefined ? post.facilityCount : facilityMeta.count;
    const facilityLabelBn = post.facilityLabelBn || facilityMeta.labelBn;
    const facilityLabelEn = post.facilityLabelEn || facilityMeta.labelEn;

    const data = {
      slug,
      titleBn: post.titleBn,
      titleEn: post.titleEn,
      excerptBn: post.excerptBn,
      excerptEn: post.excerptEn,
      category: post.category,
      categoryNameBn: post.categoryNameBn || "",
      categoryNameEn: post.categoryNameEn || "",
      publishedDate: post.publishedDate || "2026-10-18",
      modifiedDate: post.modifiedDate || "2026-10-18",
      readTimeBn: post.readTimeBn || "৮ মিনিট",
      readTimeEn: post.readTimeEn || "8 min read",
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

    const record = await prisma.blogPost.upsert({
      where: { slug },
      update: data,
      create: data,
    });

    console.log(`✅ Upserted guide: ${record.slug}`);
  }

  const allPosts = await prisma.blogPost.findMany({
    orderBy: { publishedDate: "desc" },
  });

  console.log(`📊 Total BlogPost count in database: ${allPosts.length}`);

  // Update backup file
  const backupFile = path.resolve(process.cwd(), "backups/blog_posts_backup_2026-10-18.json");
  fs.writeFileSync(backupFile, JSON.stringify(allPosts, null, 2), "utf-8");
  console.log(`💾 Backup synchronized at: ${backupFile} (${allPosts.length} posts)`);
}

main()
  .catch((err) => {
    console.error("❌ Seeding failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
