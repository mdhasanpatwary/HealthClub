import { prisma } from "../src/lib/prisma";
import { SYMPTOMS_DATA } from "../src/data/symptomsData";

async function main() {
  console.log(`Starting to seed ${SYMPTOMS_DATA.length} clinical symptoms into database...`);

  let count = 0;
  for (let i = 0; i < SYMPTOMS_DATA.length; i++) {
    const symptom = SYMPTOMS_DATA[i];
    await prisma.symptom.upsert({
      where: { slug: symptom.slug },
      update: {
        titleBn: symptom.titleBn,
        titleEn: symptom.titleEn,
        popularQueryBn: symptom.popularQueryBn,
        queryAliases: symptom.queryAliases,
        bodyPartBn: symptom.bodyPartBn,
        bodyPartCategory: symptom.bodyPartCategory,
        blufAnswerBn: symptom.blufAnswerBn,
        specialtySlug: symptom.specialtySlug,
        specialtyNameBn: symptom.specialtyNameBn,
        specialtyNameEn: symptom.specialtyNameEn,
        alternativeSpecialtySlug: symptom.alternativeSpecialtySlug || null,
        alternativeSpecialtyNameBn: symptom.alternativeSpecialtyNameBn || null,
        possibleCausesBn: symptom.possibleCausesBn,
        initialActionsBn: symptom.initialActionsBn,
        redFlagsBn: symptom.redFlagsBn,
        emergencyActionTextBn: symptom.emergencyActionTextBn,
        relatedTests: symptom.relatedTests as never,
        faqs: symptom.faqs as never,
        order: i + 1,
        isActive: true,
      },
      create: {
        id: symptom.id,
        slug: symptom.slug,
        titleBn: symptom.titleBn,
        titleEn: symptom.titleEn,
        popularQueryBn: symptom.popularQueryBn,
        queryAliases: symptom.queryAliases,
        bodyPartBn: symptom.bodyPartBn,
        bodyPartCategory: symptom.bodyPartCategory,
        blufAnswerBn: symptom.blufAnswerBn,
        specialtySlug: symptom.specialtySlug,
        specialtyNameBn: symptom.specialtyNameBn,
        specialtyNameEn: symptom.specialtyNameEn,
        alternativeSpecialtySlug: symptom.alternativeSpecialtySlug || null,
        alternativeSpecialtyNameBn: symptom.alternativeSpecialtyNameBn || null,
        possibleCausesBn: symptom.possibleCausesBn,
        initialActionsBn: symptom.initialActionsBn,
        redFlagsBn: symptom.redFlagsBn,
        emergencyActionTextBn: symptom.emergencyActionTextBn,
        relatedTests: symptom.relatedTests as never,
        faqs: symptom.faqs as never,
        order: i + 1,
        isActive: true,
      },
    });
    count++;
  }

  console.log(`Successfully seeded/upserted ${count} symptoms into database!`);
}

main()
  .catch((e) => {
    console.error("Error seeding symptoms:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
