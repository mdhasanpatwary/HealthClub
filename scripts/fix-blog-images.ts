import dotenv from "dotenv";
dotenv.config();
dotenv.config({ path: ".env.local", override: true });

import fs from "fs";
import path from "path";

// Exact mapping from blog post slug to highly relevant, topic-specific cover image
export const IMAGE_REPLACEMENTS: Record<string, string> = {
  // 1. Diagnostic test posts previously defaulting to generic best-diagnostic-centers-in-feni.webp
  "feni-blood-test-cbc-cost-guide": "complete-blood-count-cbc-report-parameters-guide.webp",
  "feni-cardiac-ecg-echo-ett-test-guide": "echocardiogram-echo-ecg-heart-test-cost-guide.webp",
  "feni-endoscopy-colonoscopy-test-cost-guide": "endoscopy-colonoscopy-cost-bangladesh-guide.webp",
  "feni-hba1c-diabetes-test-guide": "hba1c-diabetes-test-cost-bangladesh-guide.webp",
  "feni-kidney-creatinine-urea-test-guide": "kidney-function-test-creatinine-egfr-urea-report-guide.webp",
  "feni-lipid-profile-cholesterol-test-guide": "lipid-profile-test-cost-bangladesh-guide.webp",
  "feni-liver-function-sgpt-test-guide": "liver-function-lft-sgpt-jaundice-test-cost-guide.webp",
  "feni-semen-analysis-infertility-test-guide": "semen-analysis-test-cost-bangladesh-guide.webp",
  "feni-thyroid-tsh-test-cost-guide": "thyroid-tsh-test-cost-bangladesh-guide.webp",
  "feni-thyroid-swelling-goiter-treatment-guide": "thyroid-panel-tsh-ft3-ft4-anti-tpo-report-guide.webp",
  "feni-urine-re-culture-test-guide": "urine-rme-culture-sensitivity-test-cost-guide.webp",
  "feni-x-ray-digital-dr-cost-guide": "digital-xray-vs-opg-dental-xray-guide.webp",
  "fatty-liver-grade-1-2-diet-guide": "fatty-liver-grade-1-2-diet-cure-guide.webp",
  "feni-allergy-asthma-test-guide": "asthma-copd-inhaler-proper-usage-emergency-guide.webp",
  "feni-allergy-skin-rash-eczema-treatment-guide": "best-skin-specialists-feni.webp",
  "feni-biopsy-fnac-tumor-test-guide": "best-surgeons-feni.webp",
  "feni-hepatitis-b-c-virus-jaundice-liver-test-guide": "liver-cirrhosis-causes-ascites-prevention-guide.webp",
  "feni-hormone-test-fertility-guide": "irregular-periods-unmarried-girls-hormonal-guide.webp",
  "feni-pap-smear-cervical-cancer-screening-guide": "pap-smear-hpv-cervical-screening-report-guide.webp",
  "uric-acid-symptoms-diet-chart-guide": "serum-uric-acid-test-report-danger-levels-guide.webp",

  // 2. National Specialized & Medical College posts previously defaulting to bsmmu-pg-hospital...
  "national-institute-of-cardiovascular-diseases-nicvd-guide": "national-heart-foundation-nicvd-cardiologist-guide.webp",
  "national-institute-of-neurosciences-nins-guide": "brain-mri-mra-scan-headache-stroke-guide.webp",
  "national-institute-of-kidney-diseases-nikdu-guide": "dialysis-patient-nutrition-fluid-management-guide.webp",
  "sheikh-hasina-national-burn-plastic-surgery-institute-guide": "feni-burn-injury-emergency-first-aid-hospital-guide.webp",
  "national-institute-of-cancer-research-hospital-nicrh-guide": "mammogram-breast-cancer-screening-cost-guide.webp",
  "bangladesh-shishu-hospital-and-institute-guide": "baby-fever-management-febrile-seizure-safety-guide.webp",
  "national-institute-of-ophthalmology-nio-guide": "cataract-eye-surgery-phaco-iol-lens-types-guide.webp",
  "national-institute-of-diseases-of-chest-nidch-guide": "chest-hrct-scan-lung-infection-guide.webp",
  "national-institute-of-mental-health-nimh-guide": "feni-mental-health-counseling.webp",
  "national-institute-of-ent-guide": "tonsil-surgery-tonsillectomy-adult-child-guide.webp",
  "dhaka-medical-college-hospital-dmch-guide": "feni-sadar-hospital-guide.webp",
  "shaheed-suhrawardy-medical-college-hospital-guide": "feni-emergency-services-guide.webp",
  "sir-salimullah-medical-college-mitford-hospital-guide": "feni-trauma-center-emergency-highway-accident-guide.webp",
  "mugda-medical-college-hospital-guide": "best-10-hospitals-feni.webp",
  "chittagong-medical-college-hospital-cmch-guide": "feni-icu-ccu-nicu-bed-charges.webp",
  "sylhet-mag-osmani-medical-college-hospital-somch-guide": "feni-ambulance-and-oxygen-service-guide.webp",
  "rajshahi-medical-college-hospital-rmch-guide": "feni-hospital-road-ss-k-road-chamber-hub-guide.webp",
  "mymensingh-medical-college-hospital-mmch-guide": "feni-trunk-road-mizan-road-clinic-pharmacy-hub-guide.webp",
  "sher-e-bangla-medical-college-hospital-barisal-guide": "feni-blood-bank-and-donors-guide.webp",
  "rangpur-medical-college-hospital-rpmch-guide": "feni-emergency-first-aid-guide.webp",
  "top-10-best-hospitals-in-bangladesh-guide": "best-10-hospitals-in-feni.webp",
  "specialized-hospitals-list-and-guide-bangladesh": "feni-sadar-hospital-guide.webp",

  // 3. National Doctor Listings previously using diet/surgery/emergency images
  "best-medicine-doctors-in-bangladesh": "best-medicine-doctors-feni.webp",
  "best-child-specialists-in-bangladesh": "best-child-specialists-feni.webp",
  "best-orthopedic-doctors-in-bangladesh": "best-orthopedic-doctors-feni.webp",
  "best-neurologists-in-bangladesh": "best-neurologists-feni.webp",
  "best-psychiatrists-in-bangladesh": "best-psychiatrists-feni.webp",
  "best-general-surgeons-in-bangladesh": "best-surgeons-feni.webp",
  "best-kidney-doctors-in-bangladesh": "best-kidney-doctors-feni.webp",
  "best-dermatologists-in-bangladesh": "best-skin-specialists-feni.webp",
  "best-ent-specialists-in-bangladesh": "best-ent-doctors-feni.webp",
  "best-eye-specialists-in-bangladesh": "best-eye-specialists-feni.webp",
  "best-cardiologists-in-bangladesh": "best-cardiologists-feni.webp",
  "best-endocrinologists-diabetes-doctors-in-bangladesh": "best-diabetes-doctors-feni.webp",
  "best-gynecologists-in-bangladesh": "best-gynecologists-feni.webp",

  // 4. Clinical, surgical & specialist chamber guides reusing generic doctor images
  "chest-pain-palpitation-cardiologist-or-medicine-guide": "heart-failure-early-warning-signs-survival-guide.webp",
  "high-blood-pressure-dash-diet-chart-bangla-guide": "cardiac-diet-chart-heart-block-stent-patients-guide.webp",
  "lower-triglycerides-cholesterol-scientifically-guide": "lipid-profile-hdl-ldl-triglyceride-report-guide.webp",
  "feni-tonsil-adenoid-surgery-cost-guide": "tonsil-surgery-tonsillectomy-adult-child-guide.webp",
  "feni-vertigo-dizziness-imbalance-treatment-guide": "sudden-vertigo-dizziness-stroke-warning-guide.webp",
  "thyroid-nodule-goiter-swelling-causes-treatment-guide": "thyroid-panel-tsh-ft3-ft4-anti-tpo-report-guide.webp",
  "feni-gastric-ulcer-acidity-treatment-guide": "gerd-acidity-gastric-ulcer-permanent-relief-guide.webp",
  "feni-uric-acid-gout-joint-pain-treatment-guide": "gout-uric-acid-flare-up-prevention-management-guide.webp",
  "jaundice-causes-bilirubin-liver-care-guide": "liver-function-test-lft-sgpt-sgot-bilirubin-report-guide.webp",
  "feni-appendix-appendectomy-surgery-cost-guide": "appendix-laparoscopic-appendectomy-recovery-guide.webp",
  "gallbladder-sludge-vs-stone-treatment-guide": "laparoscopic-gallstone-and-hernia-surgery-guide-feni.webp",
  "stomach-pain-acidity-gastroenterologist-or-surgeon-guide": "gastric-ulcer-acid-reflux-healing-diet-guide.webp",
  "feni-knee-pain-osteoarthritis-treatment-guide": "knee-osteoarthritis-pain-relief-without-surgery-guide.webp",
  "feni-orthopedic-fracture-bone-surgery-cost-guide": "knee-replacement-surgery-tkr-indications-recovery-guide.webp",
  "child-frequent-cough-breathing-pediatrician-guide": "child-pneumonia-respiratory-distress-warning-guide.webp",
  "feni-pediatric-child-fever-convulsion-emergency-guide": "baby-fever-management-febrile-seizure-safety-guide.webp",
  "feni-headache-migraine-treatment-guide": "migraine-headache-symptoms-relief-bangladesh-guide.webp",
  "hand-tremor-shaking-parkinsons-early-signs-guide": "eeg-electroencephalogram-test-cost-bangladesh-guide.webp",
  "feni-cataract-phaco-eye-surgery-cost-guide": "cataract-eye-surgery-phaco-iol-lens-types-guide.webp",
  "feni-pcos-ovarian-cyst-irregular-period-guide": "pcos-low-gi-diet-hormone-balance-meal-guide.webp",
  "feni-infertility-treatment-ivf-iui-guide": "semen-analysis-sperm-count-motility-report-guide.webp",
  "feni-plid-sciatica-cervical-disc-physiotherapy-guide": "post-stroke-rehabilitation-paralysis-recovery-guide.webp",
  "feni-back-pain-spine-slip-disc-treatment-guide": "best-physiotherapy-feni.webp",
  "piles-fissure-bleeding-colorectal-surgeon-laser-guide": "piles-fissure-fistula-laser-vs-open-surgery-guide.webp",
  "chronic-constipation-relief-bowel-cleansing-guide": "child-constipation-hard-stool-relief-guide.webp",
  "where-to-do-normal-delivery-in-feni-hospitals-guide": "normal-delivery-exercises-perineal-massage-guide.webp",
  "feni-hysterectomy-uterus-removal-surgery-guide": "endometriosis-adenomyosis-pelvic-pain-treatment-guide.webp",
  "feni-dental-root-canal-scaling-implant-cost-guide": "digital-xray-vs-opg-dental-xray-guide.webp",
  "best-dental-specialists-in-feni": "best-dental-clinics-feni.webp",
  "diabetes-diet-chart-bangladesh-guide": "gestational-diabetes-gdm-meal-plan-control-guide.webp",
  "diabetic-foot-ulcer-prevention-wound-care-guide": "best-diabetes-doctors-feni.webp",
  "prediabetes-reversal-lifestyle-diet-plan-guide": "intermittent-fasting-bangladeshi-diet-weight-loss-guide.webp",
  "ckd-chronic-kidney-disease-prevention-stages-guide": "dialysis-patient-nutrition-fluid-management-guide.webp",
  "frothy-urine-proteinuria-kidney-warning-guide": "urine-routine-culture-report-interpretation-guide.webp",
  "kidney-disease-renal-diet-bangla-guide": "feni-dialysis-guide.webp",
  "chhagalnaiya-patient-guide": "daganbhuiyan-chagalnaiya-sonagazi-healthcare.webp",
  "fulgazi-patient-guide": "parshuram-fulgazi-healthcare.webp",
  "feni-hospital-and-clinic-list": "feni-sadar-hospital-guide.webp",
  "feni-private-hospital-doctor-list": "best-doctors-feni.webp",
  "insomnia-sleep-apnea-treatment-tips-guide": "feni-depression-anxiety-mental-health-counseling-guide.webp",
  "chronic-dry-cough-bronchitis-allergy-treatment-guide": "chest-hrct-scan-lung-infection-guide.webp",
  "feni-gamca-wafid-medical-center-abroad-test-guide": "feni-medical-test-prices.webp",
  "feni-hydrocele-varicocele-surgery-cost-guide": "feni-kidney-stone-laser-urology.webp",
  "feni-doctor-serial-appointment-guide": "best-doctors-feni.webp"
};

async function main() {
  console.log("Starting Blog Post Cover Image Fix...");

  const blogImgDir = path.resolve(process.cwd(), "public/images/blog");
  const availableImages = new Set(
    fs.readdirSync(blogImgDir).filter((f) => f.endsWith(".webp"))
  );

  // 1. Validate image files
  for (const [slug, imgFile] of Object.entries(IMAGE_REPLACEMENTS)) {
    if (!availableImages.has(imgFile)) {
      throw new Error(`Replacement image does not exist: ${imgFile} (slug: ${slug})`);
    }
  }
  console.log(`✓ All ${Object.keys(IMAGE_REPLACEMENTS).length} replacement images verified on disk.`);

  // 2. Update backups/blog_posts_backup_2026-10-18.json
  const backupPath = path.resolve(
    process.cwd(),
    "backups/blog_posts_backup_2026-10-18.json"
  );
  const backupList = JSON.parse(fs.readFileSync(backupPath, "utf-8")) as Array<
    Record<string, unknown>
  >;

  let updatedCount = 0;
  for (const post of backupList) {
    const slug = (post.slug as string).toLowerCase().trim();
    if (IMAGE_REPLACEMENTS[slug]) {
      const newImg = `/images/blog/${IMAGE_REPLACEMENTS[slug]}`;
      if (post.coverImage !== newImg) {
        post.coverImage = newImg;
        updatedCount++;
      }
    }
  }

  fs.writeFileSync(backupPath, JSON.stringify(backupList, null, 2), "utf-8");
  console.log(`✓ Updated ${updatedCount} blog posts in ${path.basename(backupPath)}.`);

  // 3. Update scripts/data/*.json files
  const scriptsDataDir = path.resolve(process.cwd(), "scripts/data");
  if (fs.existsSync(scriptsDataDir)) {
    const jsonFiles = fs.readdirSync(scriptsDataDir).filter((f) => f.endsWith(".json"));
    let dataFilesUpdated = 0;
    for (const jsonFile of jsonFiles) {
      const fullPath = path.join(scriptsDataDir, jsonFile);
      const postData = JSON.parse(fs.readFileSync(fullPath, "utf-8")) as Record<string, unknown>;
      const slug = (postData.slug as string)?.toLowerCase()?.trim();
      if (slug && IMAGE_REPLACEMENTS[slug]) {
        const newImg = `/images/blog/${IMAGE_REPLACEMENTS[slug]}`;
        if (postData.coverImage !== newImg) {
          postData.coverImage = newImg;
          fs.writeFileSync(fullPath, JSON.stringify(postData, null, 2), "utf-8");
          dataFilesUpdated++;
          console.log(`✓ Updated data file: ${jsonFile} -> ${newImg}`);
        }
      }
    }
    console.log(`✓ Updated ${dataFilesUpdated} JSON files in scripts/data/.`);
  }

  // 4. Try syncing with PostgreSQL database if available
  try {
    const { prisma } = await import("../src/lib/prisma");
    if (prisma?.blogPost) {
      console.log("Connecting to PostgreSQL to sync updated cover images...");
      let dbUpdated = 0;
      for (const [slug, imgFile] of Object.entries(IMAGE_REPLACEMENTS)) {
        try {
          await prisma.blogPost.update({
            where: { slug },
            data: {
              coverImage: `/images/blog/${imgFile}`,
            },
          });
          dbUpdated++;
        } catch {
          // Ignore if post does not exist yet in DB or offline
        }
      }
      console.log(`✓ Updated ${dbUpdated} records in PostgreSQL database.`);
    }
  } catch (err) {
    console.warn("PostgreSQL sync skipped or failed (safe in sandboxed/offline environment):", err);
  }

  console.log("\nCover Image Fix complete!");
}

main().catch((err) => {
  console.error("Execution failed:", err);
  process.exit(1);
});
