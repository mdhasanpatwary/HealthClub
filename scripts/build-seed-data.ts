import fs from "fs";
import path from "path";
import { MedicineGuideItem } from "../src/types/medicineGuide";

import { batch1Medicines } from "./data/batch1";
import { batch2Medicines } from "./data/batch2";
import { batch3Medicines } from "./data/batch3";
import { batch4Medicines } from "./data/batch4";
import { batch5Medicines } from "./data/batch5";
import { batch6Medicines } from "./data/batch6";
import { batch7Medicines } from "./data/batch7";
import { batch8Medicines } from "./data/batch8";
import { batch9Medicines } from "./data/batch9";
import { batch10Medicines } from "./data/batch10";
import { batch11Medicines } from "./data/batch11";

async function main() {
  const jsonPath = path.join(process.cwd(), "src/data/medicinesSeedData.json");
  const rawExisting = fs.readFileSync(jsonPath, "utf-8");
  const existingMedicines: MedicineGuideItem[] = JSON.parse(rawExisting);

  const existingSlugs = new Set(existingMedicines.map((m) => m.slug));
  console.log(`Existing medicines count: ${existingMedicines.length}`);

  const allNewBatches = [
    ...batch1Medicines,
    ...batch2Medicines,
    ...batch3Medicines,
    ...batch4Medicines,
    ...batch5Medicines,
    ...batch6Medicines,
    ...batch7Medicines,
    ...batch8Medicines,
    ...batch9Medicines,
    ...batch10Medicines,
    ...batch11Medicines,
  ];

  console.log(`New batches total: ${allNewBatches.length}`);

  const combinedMedicines: MedicineGuideItem[] = [...existingMedicines];

  for (const item of allNewBatches) {
    if (existingSlugs.has(item.slug)) {
      console.warn(`Duplicate slug detected, replacing: ${item.slug}`);
      const idx = combinedMedicines.findIndex((m) => m.slug === item.slug);
      combinedMedicines[idx] = item;
    } else {
      existingSlugs.add(item.slug);
      combinedMedicines.push(item);
    }
  }

  console.log(`Combined medicines count: ${combinedMedicines.length}`);

  fs.writeFileSync(jsonPath, JSON.stringify(combinedMedicines, null, 2), "utf-8");
  console.log(`Successfully written ${combinedMedicines.length} medicines to ${jsonPath}!`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

