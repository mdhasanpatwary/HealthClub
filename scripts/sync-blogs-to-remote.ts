import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { Client } from "pg";
import { randomUUID } from "crypto";

// Load remote credentials strictly from .env (NEVER from .env.local)
const envConfig = dotenv.config({ path: ".env" }).parsed || {};
const dbUrl =
  envConfig.DIRECT_URL ||
  envConfig.DATABASE_URL ||
  process.env.DIRECT_URL ||
  process.env.DATABASE_URL;

if (!dbUrl) {
  console.error("❌ No database URL found in .env (DIRECT_URL or DATABASE_URL).");
  process.exit(1);
}

const maskedUrl = dbUrl.replace(/:[^:@]+@/, ":***@");
console.log("=================================================================");
console.log("🚀 HEALTH CLUB: SYNC BLOG POSTS TO REMOTE SUPABASE PRODUCTION");
console.log("=================================================================");
console.log(`Connecting to remote database: ${maskedUrl}`);

const backupFile = path.resolve(process.cwd(), "backups/blog_posts_backup_2026-10-18.json");
if (!fs.existsSync(backupFile)) {
  console.error(`❌ Backup file not found at ${backupFile}`);
  process.exit(1);
}

const raw = fs.readFileSync(backupFile, "utf-8");
const backupPosts = JSON.parse(raw) as Array<Record<string, unknown>>;
console.log(`Loaded ${backupPosts.length} posts from ${path.basename(backupFile)}.`);

const UPSERT_SQL = `
INSERT INTO "blog_posts" (
  "id",
  "slug",
  "title_bn",
  "title_en",
  "excerpt_bn",
  "excerpt_en",
  "category",
  "category_name_bn",
  "category_name_en",
  "published_date",
  "modified_date",
  "read_time_bn",
  "read_time_en",
  "cover_image",
  "cover_image_alt",
  "author",
  "hospital_count",
  "facility_count",
  "facility_label_bn",
  "facility_label_en",
  "key_highlights_bn",
  "intro_paragraphs_bn",
  "diagnostic_comparison_table",
  "diagnostic_centers",
  "diagnostic_test_pricing_bn",
  "booking_guide_bn",
  "selection_guide_bn",
  "faqs",
  "related_slugs",
  "meta_keywords",
  "tags",
  "content_payload",
  "created_at",
  "updated_at"
) VALUES (
  $1, $2, $3, $4, $5, $6, $7, $8, $9, $10,
  $11, $12, $13, $14, $15, $16, $17, $18, $19, $20,
  $21, $22, $23, $24, $25, $26, $27, $28, $29, $30,
  $31, $32, NOW(), NOW()
)
ON CONFLICT ("slug") DO UPDATE SET
  "title_bn" = EXCLUDED."title_bn",
  "title_en" = EXCLUDED."title_en",
  "excerpt_bn" = EXCLUDED."excerpt_bn",
  "excerpt_en" = EXCLUDED."excerpt_en",
  "category" = EXCLUDED."category",
  "category_name_bn" = EXCLUDED."category_name_bn",
  "category_name_en" = EXCLUDED."category_name_en",
  "published_date" = EXCLUDED."published_date",
  "modified_date" = EXCLUDED."modified_date",
  "read_time_bn" = EXCLUDED."read_time_bn",
  "read_time_en" = EXCLUDED."read_time_en",
  "cover_image" = EXCLUDED."cover_image",
  "cover_image_alt" = EXCLUDED."cover_image_alt",
  "author" = EXCLUDED."author",
  "hospital_count" = EXCLUDED."hospital_count",
  "facility_count" = EXCLUDED."facility_count",
  "facility_label_bn" = EXCLUDED."facility_label_bn",
  "facility_label_en" = EXCLUDED."facility_label_en",
  "key_highlights_bn" = EXCLUDED."key_highlights_bn",
  "intro_paragraphs_bn" = EXCLUDED."intro_paragraphs_bn",
  "diagnostic_comparison_table" = EXCLUDED."diagnostic_comparison_table",
  "diagnostic_centers" = EXCLUDED."diagnostic_centers",
  "diagnostic_test_pricing_bn" = EXCLUDED."diagnostic_test_pricing_bn",
  "booking_guide_bn" = EXCLUDED."booking_guide_bn",
  "selection_guide_bn" = EXCLUDED."selection_guide_bn",
  "faqs" = EXCLUDED."faqs",
  "related_slugs" = EXCLUDED."related_slugs",
  "meta_keywords" = EXCLUDED."meta_keywords",
  "tags" = EXCLUDED."tags",
  "content_payload" = EXCLUDED."content_payload",
  "updated_at" = NOW();
`;

async function main() {
  const client = new Client({
    connectionString: dbUrl,
    ssl: { rejectUnauthorized: false },
  });

  try {
    await client.connect();
    console.log("✅ Connected to Remote Supabase DB successfully.\n");

    const preRes = await client.query("SELECT COUNT(*) FROM blog_posts");
    console.log(`📊 Initial Remote blog_posts count: ${preRes.rows[0].count}`);

    let inserted = 0;
    const batchSize = 25;

    for (let i = 0; i < backupPosts.length; i += batchSize) {
      const batch = backupPosts.slice(i, i + batchSize);
      await client.query("BEGIN");

      try {
        for (const post of batch) {
          const slug = (post.slug as string)?.toLowerCase().trim();
          if (!slug) continue;

          const id = (post.id as string) || randomUUID();
          const titleBn = String(post.titleBn || "");
          const titleEn = String(post.titleEn || "");
          const excerptBn = String(post.excerptBn || "");
          const excerptEn = String(post.excerptEn || "");
          const category = String(post.category || "health-guides");
          const categoryNameBn = String(post.categoryNameBn || "");
          const categoryNameEn = String(post.categoryNameEn || "");
          const publishedDate = String(post.publishedDate || new Date().toISOString().split("T")[0]);
          const modifiedDate = String(post.modifiedDate || publishedDate);
          const readTimeBn = String(post.readTimeBn || "৫ মিনিট");
          const readTimeEn = String(post.readTimeEn || "5 min read");
          const coverImage = String(post.coverImage || "/images/blog/default-blog.webp");
          const coverImageAlt = String(post.coverImageAlt || titleBn);
          const author = JSON.stringify(post.author || { nameBn: "হেলথ ক্লাব মেডিকেল টিম", roleBn: "মেডিকেল রিভিউয়ার" });
          const hospitalCount = typeof post.hospitalCount === "number" ? post.hospitalCount : 0;
          const facilityCount = typeof post.facilityCount === "number" ? post.facilityCount : 0;
          const facilityLabelBn = post.facilityLabelBn ? String(post.facilityLabelBn) : null;
          const facilityLabelEn = post.facilityLabelEn ? String(post.facilityLabelEn) : null;

          const keyHighlightsBn = post.keyHighlightsBn ? JSON.stringify(post.keyHighlightsBn) : null;
          const introParagraphsBn = post.introParagraphsBn ? JSON.stringify(post.introParagraphsBn) : null;
          const diagnosticComparisonTable = post.diagnosticComparisonTable
            ? JSON.stringify(post.diagnosticComparisonTable)
            : null;
          const diagnosticCenters = post.diagnosticCenters ? JSON.stringify(post.diagnosticCenters) : null;
          const diagnosticTestPricingBn = post.diagnosticTestPricingBn
            ? JSON.stringify(post.diagnosticTestPricingBn)
            : null;
          const bookingGuideBn = post.bookingGuideBn ? JSON.stringify(post.bookingGuideBn) : null;
          const selectionGuideBn = post.selectionGuideBn ? JSON.stringify(post.selectionGuideBn) : null;
          const faqs = post.faqs ? JSON.stringify(post.faqs) : null;
          const relatedSlugs = post.relatedSlugs ? JSON.stringify(post.relatedSlugs) : null;
          const metaKeywords = post.metaKeywords ? JSON.stringify(post.metaKeywords) : null;
          const tags = post.tags ? JSON.stringify(post.tags) : null;

          // Assemble comprehensive content_payload preserving rich components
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
            ...(Array.isArray(post.introParagraphsEn) && post.introParagraphsEn.length > 0
              ? { introParagraphsEn: post.introParagraphsEn }
              : {}),
            ...(post.bookingGuideEn ? { bookingGuideEn: post.bookingGuideEn } : {}),
            ...(post.selectionGuideEn ? { selectionGuideEn: post.selectionGuideEn } : {}),
          };

          const contentPayload = JSON.stringify(mergedPayload);

          const values = [
            id,
            slug,
            titleBn,
            titleEn,
            excerptBn,
            excerptEn,
            category,
            categoryNameBn,
            categoryNameEn,
            publishedDate,
            modifiedDate,
            readTimeBn,
            readTimeEn,
            coverImage,
            coverImageAlt,
            author,
            hospitalCount,
            facilityCount,
            facilityLabelBn,
            facilityLabelEn,
            keyHighlightsBn,
            introParagraphsBn,
            diagnosticComparisonTable,
            diagnosticCenters,
            diagnosticTestPricingBn,
            bookingGuideBn,
            selectionGuideBn,
            faqs,
            relatedSlugs,
            metaKeywords,
            tags,
            contentPayload,
          ];

          await client.query(UPSERT_SQL, values);
          inserted++;
        }

        await client.query("COMMIT");
        console.log(`  ⏳ Synced ${inserted}/${backupPosts.length} posts...`);
      } catch (batchErr) {
        await client.query("ROLLBACK");
        console.error(`❌ Batch error around index ${i}:`, batchErr);
        throw batchErr;
      }
    }

    const postRes = await client.query("SELECT COUNT(*) FROM blog_posts");
    console.log("\n=================================================================");
    console.log(`🎉 Sync Completed Successfully!`);
    console.log(`📊 Final Remote blog_posts count: ${postRes.rows[0].count}`);
    console.log("=================================================================");

    // Single surgical cache invalidation after batch upsert (never inside loop)
    const revalidateSecret = process.env.REVALIDATE_SECRET;
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.healthclubfeni.com";
    if (revalidateSecret) {
      try {
        const res = await fetch(`${siteUrl.replace(/\/$/, "")}/api/revalidate?tag=blog-posts-data`, {
          method: "POST",
          headers: { "x-revalidate-token": revalidateSecret },
        });
        console.log(`🔄 Triggered single 'blog-posts-data' tag revalidation (HTTP ${res.status}).`);
      } catch (revalErr) {
        console.warn("⚠️ Revalidation call skipped/failed:", (revalErr as Error).message);
      }
    }
  } catch (err) {
    console.error("❌ Migration failed:", err);
    process.exit(1);
  } finally {
    await client.end().catch(() => {});
  }
}

main();
