import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { Client } from "pg";
import { randomUUID } from "crypto";

// Load remote credentials strictly from .env
const envConfig = dotenv.config({ path: ".env" }).parsed || {};
const dbUrl = envConfig.DIRECT_URL || envConfig.DATABASE_URL || process.env.DIRECT_URL || process.env.DATABASE_URL;

if (!dbUrl) {
  console.error("❌ No database URL found in .env (DIRECT_URL or DATABASE_URL).");
  process.exit(1);
}

const maskedUrl = dbUrl.replace(/:[^:@]+@/, ":***@");
console.log(`Connecting to remote database: ${maskedUrl}`);

const CREATE_TABLE_SQL = `
CREATE TABLE IF NOT EXISTS "medicines" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "generic_name_bn" TEXT NOT NULL,
    "generic_name_en" TEXT NOT NULL,
    "brand_names_bn" JSONB NOT NULL,
    "brand_names_en" JSONB NOT NULL,
    "category" TEXT NOT NULL,
    "category_name_bn" TEXT NOT NULL,
    "food_timing_bn" TEXT,
    "therapeutic_class_bn" TEXT NOT NULL,
    "therapeutic_class_en" TEXT NOT NULL,
    "available_forms_bn" JSONB NOT NULL,
    "prescription_required" BOOLEAN NOT NULL DEFAULT false,
    "otc_status_bn" TEXT NOT NULL,
    "pregnancy_category" TEXT NOT NULL,
    "pregnancy_lactation_safety_bn" TEXT NOT NULL,
    "read_time_bn" TEXT NOT NULL,
    "published_date" TEXT NOT NULL,
    "last_updated_date" TEXT NOT NULL,
    "bluf_answer_bn" TEXT NOT NULL,
    "bluf_answer_en" TEXT,
    "indications_bn" JSONB NOT NULL,
    "indications_en" JSONB,
    "dosage_guidelines" JSONB NOT NULL,
    "administration_rules_bn" JSONB NOT NULL,
    "missed_dose_guidance_bn" TEXT NOT NULL,
    "overdose_warning_bn" TEXT NOT NULL,
    "side_effects" JSONB NOT NULL,
    "safety_warnings_bn" JSONB NOT NULL,
    "mandatory_medical_warning_bn" TEXT NOT NULL,
    "contraindications_bn" JSONB NOT NULL,
    "drug_interactions_bn" JSONB NOT NULL,
    "storage_instructions_bn" TEXT NOT NULL,
    "faqs" JSONB NOT NULL,
    "reviewer_bn" TEXT NOT NULL DEFAULT 'হেলথ ক্লাব এডিটোরিয়াল টিম',
    "reviewer_role_bn" TEXT NOT NULL DEFAULT 'মেডিকেল রিভিউ ও কোয়ালিটি অ্যাসিউরেন্স টিম',
    "order" INTEGER NOT NULL DEFAULT 0,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "medicines_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "medicines_slug_key" ON "medicines"("slug");
CREATE INDEX IF NOT EXISTS "medicines_slug_idx" ON "medicines"("slug");
CREATE INDEX IF NOT EXISTS "medicines_category_idx" ON "medicines"("category");
CREATE INDEX IF NOT EXISTS "medicines_is_active_idx" ON "medicines"("is_active");
CREATE INDEX IF NOT EXISTS "medicines_order_idx" ON "medicines"("order");
ALTER TABLE "medicines" ADD COLUMN IF NOT EXISTS "bluf_answer_en" TEXT;
ALTER TABLE "medicines" ADD COLUMN IF NOT EXISTS "indications_en" JSONB;
`;

async function main() {
  const client = new Client({
    connectionString: dbUrl,
    ssl: { rejectUnauthorized: false },
    connectionTimeoutMillis: 30000,
  });

  try {
    await client.connect();
    console.log("Connected to PostgreSQL successfully.");

    console.log("Ensuring 'medicines' table and indexes exist...");
    await client.query(CREATE_TABLE_SQL);
    console.log("Table and indexes verified.");

    const seedPath = path.join(process.cwd(), "src/data/medicinesSeedData.json");
    const raw = fs.readFileSync(seedPath, "utf-8");
    const medicines = JSON.parse(raw);
    console.log(`Loaded ${medicines.length} medicines from seed file.`);

    const UPSERT_SQL = `
      INSERT INTO "medicines" (
        "id", "slug", "generic_name_bn", "generic_name_en", "brand_names_bn", "brand_names_en",
        "category", "category_name_bn", "food_timing_bn", "therapeutic_class_bn", "therapeutic_class_en",
        "available_forms_bn", "prescription_required", "otc_status_bn", "pregnancy_category",
        "pregnancy_lactation_safety_bn", "read_time_bn", "published_date", "last_updated_date",
        "bluf_answer_bn", "bluf_answer_en", "indications_bn", "indications_en", "dosage_guidelines", "administration_rules_bn",
        "missed_dose_guidance_bn", "overdose_warning_bn", "side_effects", "safety_warnings_bn",
        "mandatory_medical_warning_bn", "contraindications_bn", "drug_interactions_bn",
        "storage_instructions_bn", "faqs", "reviewer_bn", "reviewer_role_bn",
        "order", "is_active", "updated_at"
      ) VALUES (
        $1, $2, $3, $4, $5, $6,
        $7, $8, $9, $10, $11,
        $12, $13, $14, $15,
        $16, $17, $18, $19,
        $20, $21, $22, $23, $24,
        $25, $26, $27, $28,
        $29, $30, $31,
        $32, $33, $34, $35,
        $36, $37, $38, CURRENT_TIMESTAMP
      )
      ON CONFLICT ("slug") DO UPDATE SET
        "generic_name_bn" = EXCLUDED."generic_name_bn",
        "generic_name_en" = EXCLUDED."generic_name_en",
        "brand_names_bn" = EXCLUDED."brand_names_bn",
        "brand_names_en" = EXCLUDED."brand_names_en",
        "category" = EXCLUDED."category",
        "category_name_bn" = EXCLUDED."category_name_bn",
        "food_timing_bn" = EXCLUDED."food_timing_bn",
        "therapeutic_class_bn" = EXCLUDED."therapeutic_class_bn",
        "therapeutic_class_en" = EXCLUDED."therapeutic_class_en",
        "available_forms_bn" = EXCLUDED."available_forms_bn",
        "prescription_required" = EXCLUDED."prescription_required",
        "otc_status_bn" = EXCLUDED."otc_status_bn",
        "pregnancy_category" = EXCLUDED."pregnancy_category",
        "pregnancy_lactation_safety_bn" = EXCLUDED."pregnancy_lactation_safety_bn",
        "read_time_bn" = EXCLUDED."read_time_bn",
        "published_date" = EXCLUDED."published_date",
        "last_updated_date" = EXCLUDED."last_updated_date",
        "bluf_answer_bn" = EXCLUDED."bluf_answer_bn",
        "bluf_answer_en" = EXCLUDED."bluf_answer_en",
        "indications_bn" = EXCLUDED."indications_bn",
        "indications_en" = EXCLUDED."indications_en",
        "dosage_guidelines" = EXCLUDED."dosage_guidelines",
        "administration_rules_bn" = EXCLUDED."administration_rules_bn",
        "missed_dose_guidance_bn" = EXCLUDED."missed_dose_guidance_bn",
        "overdose_warning_bn" = EXCLUDED."overdose_warning_bn",
        "side_effects" = EXCLUDED."side_effects",
        "safety_warnings_bn" = EXCLUDED."safety_warnings_bn",
        "mandatory_medical_warning_bn" = EXCLUDED."mandatory_medical_warning_bn",
        "contraindications_bn" = EXCLUDED."contraindications_bn",
        "drug_interactions_bn" = EXCLUDED."drug_interactions_bn",
        "storage_instructions_bn" = EXCLUDED."storage_instructions_bn",
        "faqs" = EXCLUDED."faqs",
        "reviewer_bn" = EXCLUDED."reviewer_bn",
        "reviewer_role_bn" = EXCLUDED."reviewer_role_bn",
        "order" = EXCLUDED."order",
        "is_active" = EXCLUDED."is_active",
        "updated_at" = CURRENT_TIMESTAMP;
    `;

    let count = 0;
    for (const med of medicines) {
      const values = [
        randomUUID(),
        med.slug,
        med.genericNameBn,
        med.genericNameEn,
        JSON.stringify(med.brandNamesBn || []),
        JSON.stringify(med.brandNamesEn || []),
        med.category,
        med.categoryNameBn,
        med.foodTimingBn ?? null,
        med.therapeuticClassBn,
        med.therapeuticClassEn,
        JSON.stringify(med.availableFormsBn || []),
        Boolean(med.prescriptionRequired),
        med.otcStatusBn,
        med.pregnancyCategory,
        med.pregnancyLactationSafetyBn,
        med.readTimeBn,
        med.publishedDate,
        med.lastUpdatedDate,
        med.blufAnswerBn,
        med.blufAnswerEn ?? null,
        JSON.stringify(med.indicationsBn || []),
        JSON.stringify(med.indicationsEn || []),
        JSON.stringify(med.dosageGuidelines || []),
        JSON.stringify(med.administrationRulesBn || []),
        med.missedDoseGuidanceBn,
        med.overdoseWarningBn,
        JSON.stringify(med.sideEffects || { commonBn: [], rareOrSevereBn: [] }),
        JSON.stringify(med.safetyWarningsBn || []),
        med.mandatoryMedicalWarningBn,
        JSON.stringify(med.contraindicationsBn || []),
        JSON.stringify(med.drugInteractionsBn || []),
        med.storageInstructionsBn,
        JSON.stringify(med.faqs || []),
        med.reviewerBn || "হেলথ ক্লাব এডিটোরিয়াল টিম",
        med.reviewerRoleBn || "মেডিকেল রিভিউ ও কোয়ালিটি অ্যাসিউরেন্স টিম",
        count,
        true,
      ];

      await client.query(UPSERT_SQL, values);
      count++;
    }

    const { rows } = await client.query('SELECT COUNT(*)::int as count FROM "medicines" WHERE "is_active" = true');
    console.log(`Successfully synced and verified ${rows[0].count} active medicines in remote database!`);
  } finally {
    await client.end();
  }
}

main().catch((err) => {
  console.error("Migration/seed error:", err);
  process.exit(1);
});

