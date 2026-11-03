import dotenv from "dotenv";
dotenv.config();
if (process.env.TARGET_ENV !== "remote" && process.env.REMOTE !== "true") {
  dotenv.config({ path: ".env.local", override: true });
}

import fs from "fs";
import path from "path";
import { MedicineGuideItem } from "../src/types/medicineGuide";
import type { Prisma } from "../src/generated/client/client";

async function main() {
  const { prisma } = await import("../src/lib/prisma");

  const jsonPath = path.join(process.cwd(), "src/data/medicinesSeedData.json");
  const rawData = fs.readFileSync(jsonPath, "utf-8");
  const medicines: MedicineGuideItem[] = JSON.parse(rawData);

  console.log(`Starting medicine seed: ${medicines.length} medicines...`);

  let count = 0;
  for (const med of medicines) {
    const payload = {
      genericNameBn: med.genericNameBn,
      genericNameEn: med.genericNameEn,
      brandNamesBn: med.brandNamesBn as unknown as Prisma.InputJsonValue,
      brandNamesEn: med.brandNamesEn as unknown as Prisma.InputJsonValue,
      category: med.category,
      categoryNameBn: med.categoryNameBn,
      foodTimingBn: med.foodTimingBn ?? null,
      therapeuticClassBn: med.therapeuticClassBn,
      therapeuticClassEn: med.therapeuticClassEn,
      availableFormsBn: med.availableFormsBn as unknown as Prisma.InputJsonValue,
      prescriptionRequired: med.prescriptionRequired,
      otcStatusBn: med.otcStatusBn,
      pregnancyCategory: med.pregnancyCategory,
      pregnancyLactationSafetyBn: med.pregnancyLactationSafetyBn,
      readTimeBn: med.readTimeBn,
      publishedDate: med.publishedDate,
      lastUpdatedDate: med.lastUpdatedDate,
      blufAnswerBn: med.blufAnswerBn,
      indicationsBn: med.indicationsBn as unknown as Prisma.InputJsonValue,
      dosageGuidelines: med.dosageGuidelines as unknown as Prisma.InputJsonValue,
      administrationRulesBn: med.administrationRulesBn as unknown as Prisma.InputJsonValue,
      missedDoseGuidanceBn: med.missedDoseGuidanceBn,
      overdoseWarningBn: med.overdoseWarningBn,
      sideEffects: med.sideEffects as unknown as Prisma.InputJsonValue,
      safetyWarningsBn: med.safetyWarningsBn as unknown as Prisma.InputJsonValue,
      mandatoryMedicalWarningBn: med.mandatoryMedicalWarningBn,
      contraindicationsBn: med.contraindicationsBn as unknown as Prisma.InputJsonValue,
      drugInteractionsBn: med.drugInteractionsBn as unknown as Prisma.InputJsonValue,
      storageInstructionsBn: med.storageInstructionsBn,
      faqs: med.faqs as unknown as Prisma.InputJsonValue,
      reviewerBn: med.reviewerBn,
      reviewerRoleBn: med.reviewerRoleBn,
      order: count,
      isActive: true,
    };

    await prisma.medicine.upsert({
      where: { slug: med.slug },
      update: payload,
      create: {
        slug: med.slug,
        ...payload,
      },
    });
    count++;
    console.log(`[${count}/${medicines.length}] Seeded ${med.slug}`);
  }

  console.log(`Successfully seeded ${count} medicines to database!`);
  await prisma.$disconnect();
}

main().catch((err) => {
  console.error("Error seeding medicines:", err);
  process.exit(1);
});
