import dotenv from "dotenv";

const isRemote = process.argv.includes("--remote");
if (isRemote) {
  dotenv.config({ path: ".env" });
} else {
  dotenv.config({ path: ".env.local" });
  dotenv.config();
}

import { SYMPTOMS_DATA } from "../src/data/symptomsData";

async function main() {
  const { prisma } = await import("../src/lib/prisma");
  const target = isRemote ? "REMOTE SUPABASE" : "LOCAL POSTGRES";
  console.log(`Starting seeding of ${SYMPTOMS_DATA.length} symptoms to ${target} database...`);

  let count = 0;
  for (let index = 0; index < SYMPTOMS_DATA.length; index++) {
    const item = SYMPTOMS_DATA[index];
    const slug = item.slug.toLowerCase().trim();

    await prisma.symptom.upsert({
      where: { slug },
      update: {
        titleBn: item.titleBn,
        titleEn: item.titleEn,
        popularQueryBn: item.popularQueryBn,
        queryAliases: item.queryAliases,
        bodyPartBn: item.bodyPartBn,
        bodyPartCategory: item.bodyPartCategory,
        blufAnswerBn: item.blufAnswerBn,
        specialtySlug: item.specialtySlug,
        specialtyNameBn: item.specialtyNameBn,
        specialtyNameEn: item.specialtyNameEn,
        alternativeSpecialtySlug: item.alternativeSpecialtySlug || null,
        alternativeSpecialtyNameBn: item.alternativeSpecialtyNameBn || null,
        possibleCausesBn: item.possibleCausesBn,
        initialActionsBn: item.initialActionsBn,
        redFlagsBn: item.redFlagsBn,
        emergencyActionTextBn: item.emergencyActionTextBn,
        relatedTests: item.relatedTests as never,
        faqs: item.faqs as never,
        order: index + 1,
        isActive: true,
      },
      create: {
        id: item.id,
        slug,
        titleBn: item.titleBn,
        titleEn: item.titleEn,
        popularQueryBn: item.popularQueryBn,
        queryAliases: item.queryAliases,
        bodyPartBn: item.bodyPartBn,
        bodyPartCategory: item.bodyPartCategory,
        blufAnswerBn: item.blufAnswerBn,
        specialtySlug: item.specialtySlug,
        specialtyNameBn: item.specialtyNameBn,
        specialtyNameEn: item.specialtyNameEn,
        alternativeSpecialtySlug: item.alternativeSpecialtySlug || null,
        alternativeSpecialtyNameBn: item.alternativeSpecialtyNameBn || null,
        possibleCausesBn: item.possibleCausesBn,
        initialActionsBn: item.initialActionsBn,
        redFlagsBn: item.redFlagsBn,
        emergencyActionTextBn: item.emergencyActionTextBn,
        relatedTests: item.relatedTests as never,
        faqs: item.faqs as never,
        order: index + 1,
        isActive: true,
      },
    });

    count++;
    console.log(`[${count}/${SYMPTOMS_DATA.length}] Upserted: ${item.slug}`);
  }

  console.log(`✅ Successfully seeded ${count} symptoms to database!`);
  await prisma.$disconnect();
}

main().catch((e) => {
  console.error("Failed to seed symptoms:", e);
  process.exit(1);
});
