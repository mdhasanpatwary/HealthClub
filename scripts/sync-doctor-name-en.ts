import dotenv from "dotenv";
import fs from "node:fs";
import path from "node:path";
import { Client } from "pg";

dotenv.config({ path: ".env" });
dotenv.config({ path: ".env.local" });

const VERIFIED_DOCTOR_NAME_EN_OVERRIDES: Record<string, string> = {
  doc_e65d3812: "Asst. Prof. Dr. A K M Shahriar Kabir",
  doc_bfdee884: "Dr. Rajib Dutta",
  doc_252a6ea4: "Asst. Prof. Dr. Ismail Hossain Ripon",
  doc_88630aba: "Dr. Fatamatuz Zohura Antora",
  doc_ed01e1e1: "Prof. Dr. Md. Ayub Al Mamun",
};

/**
 * One-time / idempotent sync script for Doctor.name_en (snake_case DB column).
 * Backfills missing `name_en` values across live PostgreSQL rows from verified
 * `backups/database/doctors.json` and `src/data/feniUniqueDoctors.json`,
 * then triggers a single surgical cache tag revalidation (`doctors`) at the end.
 */
async function syncDoctorNameEn() {
  const dbUrl =
    process.env.TARGET_DATABASE_URL ||
    process.env.DIRECT_URL ||
    process.env.DATABASE_URL;

  if (!dbUrl) {
    console.error("Missing DATABASE_URL / DIRECT_URL in environment.");
    process.exit(1);
  }

  const backupPath = path.resolve(process.cwd(), "backups/database/doctors.json");
  const uniquePath = path.resolve(process.cwd(), "src/data/feniUniqueDoctors.json");

  const backupRows = JSON.parse(fs.readFileSync(backupPath, "utf8")) as Array<{
    id: string;
    name: string;
    name_en?: string | null;
  }>;
  const uniqueRows = JSON.parse(fs.readFileSync(uniquePath, "utf8")) as Array<{
    id: string;
    name: string;
    nameEn?: string | null;
  }>;

  const enById = new Map<string, string>();
  const enByName = new Map<string, string>();

  for (const row of backupRows) {
    const cleanEn = row.name_en?.trim();
    if (cleanEn) {
      enById.set(row.id, cleanEn);
      enByName.set(row.name.trim(), cleanEn);
    }
  }
  for (const row of uniqueRows) {
    const cleanEn = row.nameEn?.trim();
    if (cleanEn && !enById.has(row.id)) {
      enById.set(row.id, cleanEn);
      enByName.set(row.name.trim(), cleanEn);
    }
  }

  const client = new Client({ connectionString: dbUrl, connectionTimeoutMillis: 15000 });
  await client.connect();

  try {
    const { rows: dbDoctors } = await client.query<{
      id: string;
      name: string;
      name_en: string | null;
    }>("SELECT id, name, name_en FROM doctors");

    const updates: Array<{ id: string; nameEn: string }> = [];
    const unresolved: Array<{ id: string; name: string }> = [];

    for (const doc of dbDoctors) {
      if (doc.name_en && doc.name_en.trim()) continue;
      const resolved =
        VERIFIED_DOCTOR_NAME_EN_OVERRIDES[doc.id] ||
        enById.get(doc.id) ||
        enByName.get(doc.name.trim());
      if (resolved) {
        updates.push({ id: doc.id, nameEn: resolved });
      } else {
        unresolved.push({ id: doc.id, name: doc.name });
      }
    }

    if (updates.length > 0) {
      await client.query("BEGIN");
      const ids = updates.map((u) => u.id);
      const namesEn = updates.map((u) => u.nameEn);
      await client.query(
        `
        UPDATE doctors AS d
        SET name_en = v.name_en
        FROM UNNEST($1::text[], $2::text[]) AS v(id, name_en)
        WHERE d.id = v.id
          AND (d.name_en IS NULL OR BTRIM(d.name_en) = '')
        `,
        [ids, namesEn]
      );
      await client.query("COMMIT");
    }

    const { rows: verifyRows } = await client.query<{ missing_count: string }>(
      "SELECT COUNT(*)::text AS missing_count FROM doctors WHERE name_en IS NULL OR BTRIM(name_en) = ''"
    );

    console.log({
      dbTotal: dbDoctors.length,
      updatedCount: updates.length,
      remainingMissingCount: Number(verifyRows[0]?.missing_count ?? 0),
      unresolved,
    });

    // Trigger single surgical revalidation after batch DB update (never inside loop)
    const revalidateSecret = process.env.REVALIDATE_SECRET;
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.healthclubfeni.com";
    if (updates.length > 0 && revalidateSecret) {
      try {
        const res = await fetch(`${siteUrl.replace(/\/$/, "")}/api/revalidate?tag=doctors`, {
          method: "POST",
          headers: { "x-revalidate-token": revalidateSecret },
        });
        console.log("Revalidated 'doctors' tag:", res.status);
      } catch (err) {
        console.warn("Revalidate request skipped/failed:", (err as Error).message);
      }
    }
  } catch (err) {
    await client.query("ROLLBACK").catch(() => {});
    throw err;
  } finally {
    await client.end();
  }
}

syncDoctorNameEn().catch((err) => {
  console.error("Failed to sync Doctor.name_en:", err);
  process.exit(1);
});
