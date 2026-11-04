import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { Client } from "pg";

// 1. Read remote config from .env (Remote Supabase)
const remoteEnv = dotenv.config({ path: ".env" }).parsed || {};
// 2. Read local config from .env.local (Local Postgres)
const localEnv = dotenv.config({ path: ".env.local" }).parsed || {};

const remoteUrl =
  remoteEnv.DIRECT_URL ||
  remoteEnv.DATABASE_URL ||
  process.env.DIRECT_URL ||
  process.env.DATABASE_URL ||
  "";

const localUrl =
  localEnv.DIRECT_URL ||
  localEnv.DATABASE_URL ||
  "postgresql://patwary@localhost:5432/healthclub?sslmode=disable";

// CRITICAL SAFETY CHECK 1: Ensure localUrl is strictly localhost
const isLocal =
  localUrl.includes("localhost") ||
  localUrl.includes("127.0.0.1") ||
  localUrl.includes("::1");

if (!isLocal) {
  console.error("❌ CRITICAL SAFETY ERROR: Destination database MUST be localhost!");
  console.error("Destination URL:", localUrl.replace(/:[^:@]+@/, ":***@"));
  process.exit(1);
}

// CRITICAL SAFETY CHECK 2: Ensure source and destination are not identical
if (!remoteUrl || remoteUrl === localUrl) {
  console.error("❌ CRITICAL ERROR: Source remote database URL not found or identical to local.");
  process.exit(1);
}

// CRITICAL SAFETY CHECK 3: Ensure remoteUrl is remote (e.g. supabase)
if (remoteUrl.includes("localhost") || remoteUrl.includes("127.0.0.1")) {
  console.error("❌ Source URL points to localhost instead of remote Supabase!");
  process.exit(1);
}

console.log("=================================================================");
console.log("🛒 HEALTH CLUB: SYNC PRODUCTS FROM SUPABASE (READ-ONLY) -> LOCAL");
console.log("=================================================================");
console.log("📥 Source (Remote Supabase): ", remoteUrl.replace(/:[^:@]+@/, ":***@"));
console.log("💻 Destination (Local):      ", localUrl.replace(/:[^:@]+@/, ":***@"));
console.log("🔒 Safety Guarantee: Remote connection is locked to READ-ONLY mode.");
console.log("=================================================================\n");

async function main() {
  const remote = new Client({
    connectionString: remoteUrl,
    ssl: { rejectUnauthorized: false },
  });

  const local = new Client({
    connectionString: localUrl,
  });

  try {
    await remote.connect();
    // Enforce READ ONLY on remote session to guarantee zero changes can occur on Supabase
    await remote.query("SET SESSION CHARACTERISTICS AS TRANSACTION READ ONLY");
    console.log("✅ [1/5] Connected to Remote Supabase DB (READ-ONLY transaction mode enabled)");

    await local.connect();
    console.log("✅ [2/5] Connected to Local Postgres DB\n");

    // Check pre-sync counts
    const remoteCountRes = await remote.query('SELECT count(*) FROM "products"');
    const remoteTotal = parseInt(remoteCountRes.rows[0].count, 10);

    let localTotalBefore = 0;
    try {
      const localCountRes = await local.query('SELECT count(*) FROM "products"');
      localTotalBefore = parseInt(localCountRes.rows[0].count, 10);
    } catch {
      console.log("⚠️  Local 'products' table might not exist yet or is empty.");
    }

    console.log(`📊 Current Status:`);
    console.log(`   - Remote Supabase Products : ${remoteTotal}`);
    console.log(`   - Local Database Products  : ${localTotalBefore}\n`);

    if (remoteTotal === 0) {
      console.log("ℹ️ No products found in remote Supabase database. Nothing to sync.");
      return;
    }

    // Fetch all products from remote
    console.log(`⏳ [3/5] Fetching ${remoteTotal} products from Remote Supabase...`);
    const { rows: remoteProducts } = await remote.query(
      'SELECT * FROM "products" ORDER BY "order" ASC, "created_at" ASC'
    );
    console.log(`✅ Successfully retrieved ${remoteProducts.length} product records from remote.`);

    // Upsert into local database
    console.log(`⏳ [4/5] Upserting products into Local Postgres database...`);
    let syncedCount = 0;

    for (const row of remoteProducts) {
      const cols = Object.keys(row);
      const colNames = cols.map((c) => `"${c}"`).join(", ");
      const placeholders = cols.map((_, idx) => `$${idx + 1}`).join(", ");
      const updateClauses = cols
        .filter((c) => c !== "id")
        .map((c) => `"${c}" = EXCLUDED."${c}"`)
        .join(", ");

      const values = cols.map((c) => {
        const val = row[c];
        if (val !== null && typeof val === "object" && !(val instanceof Date)) {
          return JSON.stringify(val);
        }
        return val;
      });

      const sql = updateClauses.length > 0
        ? `INSERT INTO "products" (${colNames}) VALUES (${placeholders}) ON CONFLICT ("id") DO UPDATE SET ${updateClauses}`
        : `INSERT INTO "products" (${colNames}) VALUES (${placeholders}) ON CONFLICT ("id") DO NOTHING`;

      await local.query(sql, values);
      syncedCount++;
      console.log(`   ✔ Synced: [${row.slug}] ${row.name_bn || row.name_en} (৳${row.price})`);
    }

    // Update prisma/products-backup.json as well so file backup is consistent
    try {
      const backupPath = path.join(process.cwd(), "prisma", "products-backup.json");
      // Map row column names from snake_case to camelCase for the json backup
      const formattedForBackup = remoteProducts.map((p) => ({
        id: p.id,
        slug: p.slug,
        nameBn: p.name_bn,
        nameEn: p.name_en,
        price: p.price,
        regularPrice: p.regular_price,
        discountBadge: p.discount_badge,
        category: p.category,
        categoryBn: p.category_bn,
        descriptionBn: p.description_bn,
        descriptionEn: p.description_en,
        featuresBn: typeof p.features_bn === "string" ? JSON.parse(p.features_bn) : p.features_bn,
        imageUrl: p.image_url,
        inStock: p.in_stock,
        featured: p.featured,
        isActive: p.is_active,
        order: p.order,
        createdAt: p.created_at,
        updatedAt: p.updated_at,
      }));
      fs.writeFileSync(backupPath, JSON.stringify(formattedForBackup, null, 2), "utf8");
      console.log(`\n💾 Saved updated backup to prisma/products-backup.json (${remoteProducts.length} items)`);
    } catch (err: unknown) {
      console.warn("⚠️  Could not update products-backup.json:", (err as Error).message);
    }

    // Verification
    console.log(`\n⏳ [5/5] Verifying local sync result...`);
    const finalLocalRes = await local.query('SELECT count(*) FROM "products"');
    const localTotalAfter = parseInt(finalLocalRes.rows[0].count, 10);

    const remoteVerifyRes = await remote.query('SELECT count(*) FROM "products"');
    const remoteTotalAfter = parseInt(remoteVerifyRes.rows[0].count, 10);

    console.log("\n=================================================================");
    console.log("📊 SYNC VERIFICATION REPORT");
    console.log("=================================================================");
    console.log(`Remote Supabase products count (Unchanged): ${remoteTotalAfter}`);
    console.log(`Local Postgres products count (Before)   : ${localTotalBefore}`);
    console.log(`Local Postgres products count (After)    : ${localTotalAfter}`);
    console.log(`Total Products Synced                    : ${syncedCount}`);
    console.log("=================================================================");
    console.log("🎉 Products successfully synchronized from Remote Supabase to Local DB!");
  } catch (error) {
    console.error("\n❌ Product sync failed:", error);
    process.exit(1);
  } finally {
    await remote.end().catch(() => { });
    await local.end().catch(() => { });
  }
}

main();

