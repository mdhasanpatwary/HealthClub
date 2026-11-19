import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { Client } from "pg";

// 1. Read database connection string
const envConfig = dotenv.config({ path: ".env" }).parsed || {};
const localEnvConfig = dotenv.config({ path: ".env.local" }).parsed || {};

const dbUrl =
  process.env.TARGET_DATABASE_URL ||
  envConfig.DIRECT_URL ||
  envConfig.DATABASE_URL ||
  localEnvConfig.DIRECT_URL ||
  localEnvConfig.DATABASE_URL ||
  process.env.DIRECT_URL ||
  process.env.DATABASE_URL;

if (!dbUrl) {
  console.error("❌ No database URL found for restore operation.");
  process.exit(1);
}

const maskedUrl = dbUrl.replace(/:[^:@]+@/, ":***@");
console.log("=================================================================");
console.log("🔄 HEALTH CLUB: COMPREHENSIVE LOCAL DATABASE RESTORE UTILITY");
console.log("=================================================================");
console.log(`Target Database: ${maskedUrl}`);

const ROOT_DIR = process.cwd();
const DB_BACKUPS_DIR = path.resolve(ROOT_DIR, "backups/database");

// Topological order respecting foreign key constraints
const RESTORE_ORDER: { name: string; pk: string }[] = [
  { name: "admin_users", pk: "id" },
  { name: "system_settings", pk: "key" },
  { name: "partners", pk: "id" },
  { name: "members", pk: "id" },
  { name: "blood_donors", pk: "id" },
  { name: "ambulance_services", pk: "id" },
  { name: "products", pk: "id" },
  { name: "blog_posts", pk: "slug" },
  { name: "doctors", pk: "id" },
  { name: "partner_staff", pk: "id" },
  { name: "partner_requests", pk: "id" },
  { name: "contact_messages", pk: "id" },
  { name: "transactions", pk: "id" },
  { name: "member_notifications", pk: "id" },
  { name: "reviews", pk: "id" },
  { name: "push_subscriptions", pk: "id" },
  { name: "pwa_installations", pk: "id" },
  { name: "symptoms", pk: "id" },
  { name: "medicines", pk: "id" },
  { name: "database_snapshots", pk: "id" },
  { name: "call_logs", pk: "id" },
];

const args = process.argv.slice(2);
const isDryRun = args.includes("--dry-run");
const tableFilterArg = args.find((a) => a.startsWith("--table="));
const targetTable = tableFilterArg ? tableFilterArg.split("=")[1] : null;

async function restoreTable(client: Client, tableName: string, pk: string, rows: Record<string, unknown>[]) {
  if (rows.length === 0) {
    return { count: 0, restored: 0 };
  }

  const BATCH_SIZE = 50;
  let restored = 0;

  for (let i = 0; i < rows.length; i += BATCH_SIZE) {
    const batch = rows.slice(i, i + BATCH_SIZE);
    for (const row of batch) {
      const cols = Object.keys(row);
      const colNames = cols.map((c) => `"${c}"`).join(", ");
      const placeholders = cols.map((_, idx) => `$${idx + 1}`).join(", ");
      const updateClauses = cols
        .filter((c) => c !== pk)
        .map((c) => `"${c}" = EXCLUDED."${c}"`)
        .join(", ");

      const values = cols.map((c) => {
        const val = row[c];
        if (val !== null && typeof val === "object" && !(val instanceof Date)) {
          return JSON.stringify(val);
        }
        return val;
      });

      const sql =
        updateClauses.length > 0
          ? `INSERT INTO "${tableName}" (${colNames}) VALUES (${placeholders}) ON CONFLICT ("${pk}") DO UPDATE SET ${updateClauses}`
          : `INSERT INTO "${tableName}" (${colNames}) VALUES (${placeholders}) ON CONFLICT ("${pk}") DO NOTHING`;

      if (!isDryRun) {
        await client.query(sql, values);
      }
      restored++;
    }
  }

  return { count: rows.length, restored };
}

async function main() {
  if (!fs.existsSync(DB_BACKUPS_DIR)) {
    console.error(`❌ Backup directory not found at ${DB_BACKUPS_DIR}`);
    process.exit(1);
  }

  if (isDryRun) {
    console.log("🔍 DRY-RUN MODE: Verifying backup JSON files without executing DB writes...\n");
  }

  const targetUrl = dbUrl as string;
  const client = new Client({
    connectionString: targetUrl,
    ssl:
      targetUrl.includes("supabase.co") || targetUrl.includes("pooler.supabase.com")
        ? { rejectUnauthorized: false }
        : undefined,
  });

  if (!isDryRun) {
    await client.connect();
    console.log("✅ Connected to target database.\n");
  }

  const tablesToProcess = targetTable
    ? RESTORE_ORDER.filter((t) => t.name === targetTable)
    : RESTORE_ORDER;

  if (tablesToProcess.length === 0) {
    console.error(`❌ Table "${targetTable}" is not recognized.`);
    process.exit(1);
  }

  console.log(`Processing ${tablesToProcess.length} tables...`);
  for (const { name, pk } of tablesToProcess) {
    const filePath = path.resolve(DB_BACKUPS_DIR, `${name}.json`);
    if (!fs.existsSync(filePath)) {
      console.log(`  ⚠️  File not found for ${name}, skipping.`);
      continue;
    }

    try {
      const content = fs.readFileSync(filePath, "utf-8");
      const rows = JSON.parse(content) as Record<string, unknown>[];
      process.stdout.write(`  ⏳ Restoring ${name.padEnd(24)} (${String(rows.length).padStart(5)} rows) `);

      const { count, restored } = await restoreTable(client, name, pk, rows);
      console.log(`-> ${isDryRun ? "VERIFIED" : "RESTORED"} ${restored}/${count} rows`);
    } catch (err: unknown) {
      console.log(`\n  ❌ Failed to restore ${name}: ${(err as Error).message}`);
    }
  }

  if (!isDryRun) {
    await client.end();
  }

  console.log("\n=================================================================");
  console.log(`🎉 RESTORE OPERATION ${isDryRun ? "VERIFICATION" : "COMPLETED"} SUCCESSFULLY!`);
  console.log("=================================================================");
}

main().catch((err) => {
  console.error("❌ Fatal error during restore:", err);
  process.exit(1);
});
