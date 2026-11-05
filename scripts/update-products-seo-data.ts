import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { Client } from "pg";
import { PRODUCTS_SEO_CATALOG } from "../src/data/productsSeoCatalog";

export async function updateLocalBackupFile(): Promise<number> {
  const backupPath = path.join(process.cwd(), "prisma", "products-backup.json");
  if (!fs.existsSync(backupPath)) {
    console.error("❌ prisma/products-backup.json not found!");
    return 0;
  }

  const existingProducts = JSON.parse(fs.readFileSync(backupPath, "utf8")) as Array<Record<string, unknown>>;
  let updatedCount = 0;

  const updatedProducts = existingProducts.map((p) => {
    const seoMatch = PRODUCTS_SEO_CATALOG.find((s) => s.slug === p.slug);
    if (!seoMatch) return p;

    updatedCount++;
    return {
      ...p,
      nameBn: seoMatch.nameBn,
      nameEn: seoMatch.nameEn,
      category: seoMatch.category,
      categoryBn: seoMatch.categoryBn,
      descriptionBn: seoMatch.descriptionBn,
      descriptionEn: seoMatch.descriptionEn,
      featuresBn: seoMatch.featuresBn,
      updatedAt: new Date().toISOString(),
    };
  });

  fs.writeFileSync(backupPath, JSON.stringify(updatedProducts, null, 2), "utf8");
  console.log(`✅ Successfully updated ${updatedCount} / ${existingProducts.length} products in prisma/products-backup.json`);
  return updatedCount;
}

export async function updateDatabaseTable(useRemote: boolean = false): Promise<number> {
  const envPath = useRemote ? ".env" : (fs.existsSync(".env.local") ? ".env.local" : ".env");
  const parsedEnv = dotenv.config({ path: envPath }).parsed || {};
  const dbUrl = parsedEnv.DIRECT_URL || parsedEnv.DATABASE_URL || process.env.DIRECT_URL || process.env.DATABASE_URL;

  if (!dbUrl) {
    console.log(`ℹ️ No DATABASE_URL found for ${useRemote ? "remote" : "local"} database update. Skipping.`);
    return 0;
  }

  const client = new Client({
    connectionString: dbUrl,
    ssl: dbUrl.includes("supabase") ? { rejectUnauthorized: false } : undefined,
  });

  let dbUpdated = 0;
  try {
    await client.connect();
    const maskedUrl = dbUrl.replace(/:[^:@]+@/, ":***@");
    console.log(`🔌 Connected to ${useRemote ? "Remote Supabase" : "Local Postgres"} DB: ${maskedUrl}`);

    for (const item of PRODUCTS_SEO_CATALOG) {
      const res = await client.query(
        `UPDATE "products"
         SET "name_bn" = $1,
             "name_en" = $2,
             "category" = $3,
             "category_bn" = $4,
             "description_bn" = $5,
             "description_en" = $6,
             "features_bn" = $7::jsonb,
             "updated_at" = NOW()
         WHERE "slug" = $8`,
        [
          item.nameBn,
          item.nameEn,
          item.category,
          item.categoryBn,
          item.descriptionBn,
          item.descriptionEn,
          JSON.stringify(item.featuresBn),
          item.slug,
        ]
      );
      if (res.rowCount && res.rowCount > 0) {
        dbUpdated++;
        console.log(`   ✔ Updated [${item.slug}] -> ${item.nameBn}`);
      }
    }
    console.log(`🎉 Successfully updated ${dbUpdated} products in ${useRemote ? "Remote Supabase" : "Local Postgres"}!`);
  } catch (error) {
    console.warn(`⚠️ ${useRemote ? "Remote" : "Local"} DB update warning:`, (error as Error).message);
  } finally {
    await client.end().catch(() => {});
  }

  return dbUpdated;
}

async function main() {
  const isRemote = process.argv.includes("--remote") || process.argv.includes("--all");
  console.log("=========================================================");
  console.log("🚀 HEALTH CLUB: PRODUCT SEO / AEO / GEO DATA UPDATE");
  console.log(`Target: Local Backup JSON + Local Postgres ${isRemote ? "+ Remote Supabase" : ""}`);
  console.log("=========================================================\n");

  await updateLocalBackupFile();
  await updateDatabaseTable(false);

  if (isRemote) {
    console.log("\n📡 Updating Remote Supabase database...");
    await updateDatabaseTable(true);
  }

  console.log("\n✨ Product catalog updates completed successfully!");
}

if (require.main === module) {
  main().catch(console.error);
}
