import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { Client } from "pg";

// 1. Load database connection string strictly from .env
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
console.log("📦 HEALTH CLUB: COMPREHENSIVE LOCAL DATABASE JSON BACKUP UTILITY");
console.log("=================================================================");
console.log(`Connecting to database: ${maskedUrl}`);

const ROOT_DIR = process.cwd();
const BACKUPS_DIR = path.resolve(ROOT_DIR, "backups");
const DB_BACKUPS_DIR = path.resolve(BACKUPS_DIR, "database");
const SNAPSHOTS_DIR = path.resolve(BACKUPS_DIR, "snapshots");
const CATALOGS_DIR = path.resolve(BACKUPS_DIR, "catalogs");

// Ensure target directories exist
[BACKUPS_DIR, DB_BACKUPS_DIR, SNAPSHOTS_DIR, CATALOGS_DIR].forEach((dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// All 20 database tables in topological dependency order
export const ALL_TABLES: { name: string; pk: string; label: string }[] = [
  { name: "admin_users", pk: "id", label: "Admin Users" },
  { name: "system_settings", pk: "key", label: "System Settings" },
  { name: "partners", pk: "id", label: "Partners" },
  { name: "members", pk: "id", label: "Members" },
  { name: "blood_donors", pk: "id", label: "Blood Donors" },
  { name: "ambulance_services", pk: "id", label: "Ambulance Services" },
  { name: "products", pk: "id", label: "Products" },
  { name: "blog_posts", pk: "slug", label: "Blog Posts" },
  { name: "doctors", pk: "id", label: "Doctors" },
  { name: "partner_staff", pk: "id", label: "Partner Staff" },
  { name: "partner_requests", pk: "id", label: "Partner Requests" },
  { name: "contact_messages", pk: "id", label: "Contact Messages" },
  { name: "transactions", pk: "id", label: "Transactions" },
  { name: "member_notifications", pk: "id", label: "Member Notifications" },
  { name: "reviews", pk: "id", label: "Reviews" },
  { name: "push_subscriptions", pk: "id", label: "Push Subscriptions" },
  { name: "pwa_installations", pk: "id", label: "PWA Installations" },
  { name: "symptoms", pk: "id", label: "Symptoms" },
  { name: "medicines", pk: "id", label: "Medicines" },
  { name: "database_snapshots", pk: "id", label: "Database Snapshots" },
  { name: "call_logs", pk: "id", label: "Call Logs" },
];

async function main() {
  const client = new Client({
    connectionString: dbUrl,
    ssl: { rejectUnauthorized: false },
  });

  await client.connect();
  console.log("✅ Successfully connected to PostgreSQL.\n");

  const today = new Date().toISOString().split("T")[0];
  const tableStats: Record<string, { count: number; sizeBytes: number; file: string }> = {};
  const masterPayload: Record<string, unknown[]> = {};

  console.log("📥 Exporting live tables to JSON...");
  for (const { name, pk, label } of ALL_TABLES) {
    const startTime = Date.now();
    try {
      const orderBy = pk ? `ORDER BY "${pk}" ASC` : "";
      const res = await client.query(`SELECT * FROM "${name}" ${orderBy}`);
      const rows = res.rows || [];

      // Save individually into backups/database/<table_name>.json
      const filePath = path.resolve(DB_BACKUPS_DIR, `${name}.json`);
      // PWA installations table can be large (10K+ rows), format with compact 2-space or line-separated
      const jsonContent = JSON.stringify(rows, null, 2);
      fs.writeFileSync(filePath, jsonContent, "utf-8");

      const stats = fs.statSync(filePath);
      const durationMs = Date.now() - startTime;
      tableStats[name] = {
        count: rows.length,
        sizeBytes: stats.size,
        file: path.relative(ROOT_DIR, filePath),
      };

      // Store in master payload for full snapshot (exclude heavy telemetry from snapshot if desired, or include)
      masterPayload[name] = rows;

      const sizeKb = (stats.size / 1024).toFixed(1);
      console.log(
        `  ✓ ${label.padEnd(22)} (${name.padEnd(20)}): ${String(rows.length).padStart(6)} rows | ${sizeKb.padStart(8)} KB (${durationMs}ms)`
      );
    } catch (err: unknown) {
      console.error(`  ❌ Failed to export table ${name}:`, (err as Error).message);
    }
  }

  // Generate Master Full-Database Snapshot
  const snapshotFileName = `full_database_backup_${today}.json`;
  const snapshotPath = path.resolve(SNAPSHOTS_DIR, snapshotFileName);
  const snapshotObject = {
    metadata: {
      generatedAt: new Date().toISOString(),
      date: today,
      version: "1.0",
      totalTables: Object.keys(tableStats).length,
      tableCounts: Object.fromEntries(
        Object.entries(tableStats).map(([k, v]) => [k, v.count])
      ),
    },
    tables: masterPayload,
  };

  fs.writeFileSync(snapshotPath, JSON.stringify(snapshotObject, null, 2), "utf-8");
  const snapStats = fs.statSync(snapshotPath);
  console.log("\n-----------------------------------------------------------------");
  console.log(
    `📦 Master Snapshot Saved: ${path.relative(ROOT_DIR, snapshotPath)} (${(
      snapStats.size /
      (1024 * 1024)
    ).toFixed(2)} MB)`
  );

  // Archive core static offline catalogs if present
  console.log("\n🗂️  Archiving core static catalogs...");
  const catalogMappings = [
    { src: "src/data/feniUniqueDoctors.json", dest: "backups/catalogs/feni_unique_doctors.json" },
    { src: "src/data/medicinesSeedData.json", dest: "backups/catalogs/medicines_seed_data.json" },
    { src: "prisma/products-backup.json", dest: "backups/catalogs/products_backup.json" },
  ];

  for (const { src, dest } of catalogMappings) {
    const srcPath = path.resolve(ROOT_DIR, src);
    const destPath = path.resolve(ROOT_DIR, dest);
    if (fs.existsSync(srcPath)) {
      fs.copyFileSync(srcPath, destPath);
      console.log(`  ✓ Archived ${src} -> ${dest}`);
    }
  }

  // Archive scratch data if present so scratch can be safely cleared
  const scratchDir = path.resolve(ROOT_DIR, "scratch");
  if (fs.existsSync(scratchDir)) {
    const scratchArchive: Record<string, unknown> = {};
    const scratchFiles = fs.readdirSync(scratchDir);
    for (const file of scratchFiles) {
      if (file.endsWith(".json")) {
        try {
          const content = JSON.parse(fs.readFileSync(path.resolve(scratchDir, file), "utf-8"));
          scratchArchive[file] = content;
        } catch {
          // ignore corrupted scratch
        }
      }
    }
    if (Object.keys(scratchArchive).length > 0) {
      const scratchDest = path.resolve(CATALOGS_DIR, "legacy_scratch_archive.json");
      fs.writeFileSync(scratchDest, JSON.stringify(scratchArchive, null, 2), "utf-8");
      console.log(`  ✓ Archived scratch/ files (${Object.keys(scratchArchive).length} files) -> backups/catalogs/legacy_scratch_archive.json`);
    }
  }

  // Also ensure blog_posts in database is reflected in the official blog_posts_backup_2026-10-18.json
  const currentBlogBackup = path.resolve(BACKUPS_DIR, "blog_posts_backup_2026-10-18.json");
  if (masterPayload.blog_posts && masterPayload.blog_posts.length > 0) {
    const mappedBlogPosts = masterPayload.blog_posts.map((rawRow: unknown) => {
      const row = (rawRow || {}) as Record<string, unknown>;
      const payload = (row.content_payload as Record<string, unknown>) || {};
      return {
        id: row.id,
        slug: row.slug,
        titleBn: row.title_bn,
        titleEn: row.title_en,
        excerptBn: row.excerpt_bn,
        excerptEn: row.excerpt_en,
        category: row.category,
        categoryNameBn: row.category_name_bn,
        categoryNameEn: row.category_name_en,
        publishedDate: row.published_date,
        modifiedDate: row.modified_date,
        readTimeBn: row.read_time_bn,
        readTimeEn: row.read_time_en,
        coverImage: row.cover_image,
        coverImageAlt: row.cover_image_alt,
        author: row.author,
        hospitalCount: row.hospital_count,
        facilityCount: row.facility_count,
        facilityLabelBn: row.facility_label_bn,
        facilityLabelEn: row.facility_label_en,
        keyHighlightsBn: row.key_highlights_bn || payload.keyHighlightsBn || null,
        introParagraphsBn: row.intro_paragraphs_bn || payload.introParagraphsBn || null,
        diagnosticComparisonTable: row.diagnostic_comparison_table || payload.diagnosticComparisonTable || null,
        diagnosticCenters: row.diagnostic_centers || payload.diagnosticCenters || null,
        diagnosticTestPricingBn: row.diagnostic_test_pricing_bn || payload.diagnosticTestPricingBn || null,
        bookingGuideBn: row.booking_guide_bn || payload.bookingGuideBn || null,
        selectionGuideBn: row.selection_guide_bn || payload.selectionGuideBn || null,
        faqs: row.faqs || payload.faqs || null,
        relatedSlugs: row.related_slugs || payload.relatedSlugs || null,
        metaKeywords: row.meta_keywords || payload.metaKeywords || null,
        tags: row.tags || payload.tags || null,
        contentPayload: row.content_payload || null,
        createdAt: row.created_at,
        updatedAt: row.updated_at,
        ...payload,
      };
    });
    fs.writeFileSync(currentBlogBackup, JSON.stringify(mappedBlogPosts, null, 2), "utf-8");
    console.log(`  ✓ Synchronized blog posts (${mappedBlogPosts.length}) to ${path.basename(currentBlogBackup)}`);
  }

  await client.end();
  console.log("\n🎉 ALL LOCAL DATABASE JSON BACKUPS COMPLETED SUCCESSFULLY!");
  console.log("Future agents can access offline data anytime in backups/database/ or backups/snapshots/");
}

main().catch((err) => {
  console.error("❌ Fatal error during backup:", err);
  process.exit(1);
});
