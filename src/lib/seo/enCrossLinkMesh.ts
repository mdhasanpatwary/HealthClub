import { SYMPTOMS_DATA, getSymptomBySlug, type SymptomItem } from "@/data/symptomsData";
import {
  ALL_DIAGNOSTIC_TESTS,
  getDiagnosticTestBySlug,
  type DiagnosticTestCategory,
} from "@/data/diagnosticTestsCatalog";
import {
  DIAGNOSTIC_TEST_GUIDE_MAP,
  type DiagnosticGuideLink,
} from "@/data/diagnosticTests/diagnosticGuideMapping";
import { getDepartmentSeoConfig } from "@/data/doctorSeoData";
import {
  EN_HEALTH_TOOLS,
  getEnHealthToolBySlug,
  type EnHealthToolConfig,
  type EnHealthToolSlug,
} from "@/lib/seo/enHealthToolsData";

export interface EnCrossLinkItem {
  href: string;
  label: string;
  badge: string;
  description: string;
}

interface DepartmentMeshTarget {
  deptSlug: string;
  deptNameEn: string;
  symptomSlug: string;
  testSlug: string;
  toolSlug: EnHealthToolSlug;
  medicineSlug: string;
  medicineLabel: string;
  blogSlug: string;
  blogTitleEn: string;
}

/**
 * Normalizes specialty/department slugs from symptom and test catalogs into valid
 * `/en/consultants/department/[slug]` route slugs.
 */
const DEPARTMENT_ALIAS_MAP: Record<string, string> = {
  pediatric: "pediatrics",
  ophthalmology: "eye",
  endocrinology: "diabetes",
  "internal-medicine": "medicine",
  neurology: "medicine",
  neuromedicine: "medicine",
  hematology: "medicine",
  gastroenterology: "hepatology",
  urology: "nephrology",
};

const VALID_DEPARTMENT_SLUGS = new Set([
  "medicine",
  "pediatrics",
  "diabetes",
  "nutrition",
  "gynecology",
  "orthopedics",
  "eye",
  "ent",
  "surgery",
  "dental",
  "cardiology",
  "dermatology",
  "nephrology",
  "psychiatry",
  "hepatology",
  "rheumatology",
  "physical-medicine",
]);

export function resolveCanonicalEnDepartmentSlug(rawSlug?: string | null): string {
  const normalized = (rawSlug || "medicine").trim().toLowerCase();
  if (VALID_DEPARTMENT_SLUGS.has(normalized)) return normalized;
  return DEPARTMENT_ALIAS_MAP[normalized] || "medicine";
}

const DEPARTMENT_MESH_MAP: Record<string, DepartmentMeshTarget> = {
  medicine: {
    deptSlug: "medicine",
    deptNameEn: "Internal Medicine",
    symptomSlug: "unexplained-fever-chills",
    testSlug: "cbc-blood-test",
    toolSlug: "bmi-calculator",
    medicineSlug: "paracetamol",
    medicineLabel: "Paracetamol (Acetaminophen)",
    blogSlug: "best-medicine-doctor-in-feni",
    blogTitleEn: "Best Medicine Doctors & Chamber Guide in Feni",
  },
  cardiology: {
    deptSlug: "cardiology",
    deptNameEn: "Cardiology",
    symptomSlug: "chest-pain",
    testSlug: "ecg-12-lead-electrocardiogram",
    toolSlug: "blood-pressure-evaluator",
    medicineSlug: "amlodipine-losartan",
    medicineLabel: "Amlodipine & Losartan",
    blogSlug: "best-cardiologists-in-feni",
    blogTitleEn: "Best Cardiologists & Heart Care Guide in Feni",
  },
  diabetes: {
    deptSlug: "diabetes",
    deptNameEn: "Diabetes & Endocrinology",
    symptomSlug: "excessive-thirst-urination-diabetes",
    testSlug: "hba1c-glycated-hemoglobin-test",
    toolSlug: "blood-sugar-converter",
    medicineSlug: "metformin",
    medicineLabel: "Metformin Hydrochloride",
    blogSlug: "best-diabetes-doctors-in-feni",
    blogTitleEn: "Best Diabetes & Hormone Doctors in Feni",
  },
  gynecology: {
    deptSlug: "gynecology",
    deptNameEn: "Gynecology & Obstetrics",
    symptomSlug: "irregular-period-pcos",
    testSlug: "usg-pregnancy-obstetric",
    toolSlug: "pregnancy-calculator",
    medicineSlug: "iron-polymaltose",
    medicineLabel: "Iron Polymaltose + Folic Acid + Zinc",
    blogSlug: "best-gynecologists-in-feni",
    blogTitleEn: "Best Gynecologists & Maternity Guide in Feni",
  },
  pediatrics: {
    deptSlug: "pediatrics",
    deptNameEn: "Pediatrics",
    symptomSlug: "child-fever-convulsion",
    testSlug: "cbc-blood-test",
    toolSlug: "child-growth-calculator",
    medicineSlug: "ors-saline",
    medicineLabel: "Oral Rehydration Salts (ORS)",
    blogSlug: "best-child-specialists-in-feni",
    blogTitleEn: "Best Child Specialists & Pediatric Guide in Feni",
  },
  orthopedics: {
    deptSlug: "orthopedics",
    deptNameEn: "Orthopedics",
    symptomSlug: "back-pain-sciatica",
    testSlug: "vitamin-d-25-hydroxy-test",
    toolSlug: "bmi-calculator",
    medicineSlug: "aceclofenac",
    medicineLabel: "Aceclofenac",
    blogSlug: "best-orthopedic-doctors-in-feni",
    blogTitleEn: "Best Orthopedic & Bone-Joint Doctors in Feni",
  },
  nephrology: {
    deptSlug: "nephrology",
    deptNameEn: "Kidney & Urology",
    symptomSlug: "burning-urination",
    testSlug: "serum-creatinine-test",
    toolSlug: "water-intake-calculator",
    medicineSlug: "tamsulosin",
    medicineLabel: "Tamsulosin Hydrochloride",
    blogSlug: "best-kidney-doctors-in-feni",
    blogTitleEn: "Best Kidney Doctors & Urology Guide in Feni",
  },
  dermatology: {
    deptSlug: "dermatology",
    deptNameEn: "Dermatology & Allergy",
    symptomSlug: "skin-rash-allergy",
    testSlug: "serum-ferritin-iron-test",
    toolSlug: "water-intake-calculator",
    medicineSlug: "clotrimazole",
    medicineLabel: "Clotrimazole Antifungal",
    blogSlug: "best-skin-specialists-in-feni",
    blogTitleEn: "Best Skin & Allergy Specialists in Feni",
  },
  ent: {
    deptSlug: "ent",
    deptNameEn: "ENT (Ear, Nose & Throat)",
    symptomSlug: "sore-throat-tonsillitis",
    testSlug: "absolute-eosinophil-count-aec",
    toolSlug: "bmi-calculator",
    medicineSlug: "xylometazoline-nasal-spray",
    medicineLabel: "Xylometazoline Nasal Spray",
    blogSlug: "best-ent-doctors-in-feni",
    blogTitleEn: "Best ENT Specialists in Feni",
  },
  eye: {
    deptSlug: "eye",
    deptNameEn: "Ophthalmology (Eye)",
    symptomSlug: "blurred-vision-cataract",
    testSlug: "fasting-blood-sugar-fbs",
    toolSlug: "blood-sugar-converter",
    medicineSlug: "carboxymethylcellulose",
    medicineLabel: "Carboxymethylcellulose Eye Drops",
    blogSlug: "best-eye-specialists-in-feni",
    blogTitleEn: "Best Eye Specialists & Cataract Guide in Feni",
  },
  surgery: {
    deptSlug: "surgery",
    deptNameEn: "General & Laparoscopic Surgery",
    symptomSlug: "gallbladder-stone-pain",
    testSlug: "usg-whole-abdomen",
    toolSlug: "calorie-calculator",
    medicineSlug: "omeprazole",
    medicineLabel: "Omeprazole",
    blogSlug: "best-surgeons-in-feni",
    blogTitleEn: "Best Surgeons & Laparoscopic Surgery Guide in Feni",
  },
  hepatology: {
    deptSlug: "hepatology",
    deptNameEn: "Liver & Gastroenterology",
    symptomSlug: "acid-reflux-gerd",
    testSlug: "liver-function-test-lft",
    toolSlug: "bmi-calculator",
    medicineSlug: "esomeprazole",
    medicineLabel: "Esomeprazole",
    blogSlug: "fatty-liver-grade-1-2-diet-guide",
    blogTitleEn: "Fatty Liver & Digestive Care Guide",
  },
  psychiatry: {
    deptSlug: "psychiatry",
    deptNameEn: "Psychiatry & Mental Health",
    symptomSlug: "migraine-severe-headache",
    testSlug: "tsh-thyroid-stimulating-hormone-test",
    toolSlug: "body-age-calculator",
    medicineSlug: "escitalopram",
    medicineLabel: "Escitalopram",
    blogSlug: "best-psychiatrists-in-feni",
    blogTitleEn: "Best Psychiatrists & Mental Health Guide in Feni",
  },
  dental: {
    deptSlug: "dental",
    deptNameEn: "Dental & Oral Surgery",
    symptomSlug: "sore-throat-tonsillitis",
    testSlug: "cbc-blood-test",
    toolSlug: "water-intake-calculator",
    medicineSlug: "metronidazole",
    medicineLabel: "Metronidazole",
    blogSlug: "best-dental-specialists-in-feni",
    blogTitleEn: "Best Dental Specialists & Clinics in Feni",
  },
  nutrition: {
    deptSlug: "nutrition",
    deptNameEn: "Clinical Nutrition & Dietetics",
    symptomSlug: "chronic-fatigue-weakness",
    testSlug: "lipid-profile-test",
    toolSlug: "calorie-calculator",
    medicineSlug: "multivitamin-multimineral",
    medicineLabel: "Multivitamins with Multiminerals",
    blogSlug: "weight-loss-diet-chart-bangladeshi-food-guide",
    blogTitleEn: "Balanced Nutrition & Diet Chart Guide",
  },
  rheumatology: {
    deptSlug: "rheumatology",
    deptNameEn: "Rheumatology & Arthritis",
    symptomSlug: "gout-big-toe-pain",
    testSlug: "serum-uric-acid-test",
    toolSlug: "bmi-calculator",
    medicineSlug: "febuxostat",
    medicineLabel: "Febuxostat",
    blogSlug: "uric-acid-symptoms-diet-chart-guide",
    blogTitleEn: "Uric Acid, Gout Symptoms & Diet Guide",
  },
  "physical-medicine": {
    deptSlug: "physical-medicine",
    deptNameEn: "Physical Medicine & Rehab",
    symptomSlug: "neck-pain-cervical-spondylosis",
    testSlug: "mri-lumbar-spine-1-5-tesla-plid",
    toolSlug: "bmi-calculator",
    medicineSlug: "baclofen",
    medicineLabel: "Baclofen",
    blogSlug: "best-physical-medicine-doctors-in-feni",
    blogTitleEn: "Best Physical Medicine & Spine Rehab Doctors in Feni",
  },
};

const MEDICINE_CATEGORY_MESH_MAP: Record<
  string,
  {
    deptSlug: string;
    symptomSlug: string;
    testSlug: string;
    toolSlug: EnHealthToolSlug;
    blogSlug: string;
    blogTitleEn: string;
  }
> = {
  "fever-pain": {
    deptSlug: "medicine",
    symptomSlug: "unexplained-fever-chills",
    testSlug: "cbc-blood-test",
    toolSlug: "bmi-calculator",
    blogSlug: "dengue-and-typhoid-test-cost-management-guide-feni",
    blogTitleEn: "Fever, Dengue & Typhoid Lab Test Guide in Feni",
  },
  "gastric-acid": {
    deptSlug: "hepatology",
    symptomSlug: "acid-reflux-gerd",
    testSlug: "video-upper-gi-endoscopy-test",
    toolSlug: "calorie-calculator",
    blogSlug: "feni-gastric-ulcer-acidity-treatment-guide",
    blogTitleEn: "Gastric Ulcer & Acid Reflux Treatment Guide",
  },
  "respiratory-allergy": {
    deptSlug: "medicine",
    symptomSlug: "chronic-cough",
    testSlug: "digital-xray-chest-pa-view",
    toolSlug: "bmi-calculator",
    blogSlug: "asthma-copd-inhaler-proper-usage-emergency-guide",
    blogTitleEn: "Asthma, Allergy & Inhaler Usage Safety Guide",
  },
  "vitamins-minerals": {
    deptSlug: "nutrition",
    symptomSlug: "chronic-fatigue-weakness",
    testSlug: "vitamin-d-25-hydroxy-test",
    toolSlug: "calorie-calculator",
    blogSlug: "calcium-vitamin-d-deficiency-bone-joint-health-guide",
    blogTitleEn: "Calcium & Vitamin D Deficiency Recovery Guide",
  },
  hydration: {
    deptSlug: "pediatrics",
    symptomSlug: "child-frequent-vomiting-diarrhea",
    testSlug: "serum-electrolytes-panel",
    toolSlug: "water-intake-calculator",
    blogSlug: "child-diarrhea-dehydration-ors-hydration-guide",
    blogTitleEn: "Diarrhea, Dehydration & ORS Rehydration Guide",
  },
  antibiotic: {
    deptSlug: "medicine",
    symptomSlug: "unexplained-fever-chills",
    testSlug: "blood-culture-and-sensitivity-cs",
    toolSlug: "water-intake-calculator",
    blogSlug: "dengue-and-typhoid-test-cost-management-guide-feni",
    blogTitleEn: "Fever & Infection Culture Testing Guide in Feni",
  },
  "digestive-nausea": {
    deptSlug: "hepatology",
    symptomSlug: "acid-reflux-gerd",
    testSlug: "usg-whole-abdomen",
    toolSlug: "water-intake-calculator",
    blogSlug: "gastric-ulcer-acid-reflux-healing-diet-guide",
    blogTitleEn: "Digestive Healing Diet & Acidity Guide",
  },
  diabetes: {
    deptSlug: "diabetes",
    symptomSlug: "excessive-thirst-urination-diabetes",
    testSlug: "hba1c-glycated-hemoglobin-test",
    toolSlug: "blood-sugar-converter",
    blogSlug: "feni-hba1c-diabetes-test-guide",
    blogTitleEn: "HbA1c & Blood Sugar Management Guide in Feni",
  },
  hypertension: {
    deptSlug: "cardiology",
    symptomSlug: "high-blood-pressure-symptoms",
    testSlug: "lipid-profile-test",
    toolSlug: "blood-pressure-evaluator",
    blogSlug: "feni-hypertension-high-blood-pressure-control-guide",
    blogTitleEn: "High Blood Pressure Control & Heart Care Guide",
  },
  "skin-antifungal": {
    deptSlug: "dermatology",
    symptomSlug: "ringworm-fungal-infection",
    testSlug: "cbc-blood-test",
    toolSlug: "water-intake-calculator",
    blogSlug: "feni-allergy-skin-rash-eczema-treatment-guide",
    blogTitleEn: "Skin Allergy, Fungal Infection & Dermatology Guide",
  },
  "neuro-psychiatric": {
    deptSlug: "psychiatry",
    symptomSlug: "migraine-severe-headache",
    testSlug: "mri-brain-1-5-tesla",
    toolSlug: "body-age-calculator",
    blogSlug: "best-psychiatrists-in-feni",
    blogTitleEn: "Migraine, Nerve & Mental Health Specialists in Feni",
  },
  "eye-ent": {
    deptSlug: "ent",
    symptomSlug: "sinusitis-facial-headache",
    testSlug: "absolute-eosinophil-count-aec",
    toolSlug: "bmi-calculator",
    blogSlug: "best-ent-doctors-in-feni",
    blogTitleEn: "Sinusitis, Eye & ENT Care Guide in Feni",
  },
  "hormone-endocrine": {
    deptSlug: "diabetes",
    symptomSlug: "thyroid-swelling-goiter",
    testSlug: "thyroid-profile-ft3-ft4-tsh",
    toolSlug: "bmi-calculator",
    blogSlug: "feni-thyroid-tsh-test-cost-guide",
    blogTitleEn: "Thyroid TSH Test & Hormone Treatment Guide",
  },
  "mens-urology": {
    deptSlug: "nephrology",
    symptomSlug: "weak-urine-stream-bph",
    testSlug: "usg-kub-prostate-test",
    toolSlug: "water-intake-calculator",
    blogSlug: "best-kidney-doctors-in-feni",
    blogTitleEn: "Kidney, Prostate & Urology Specialists in Feni",
  },
};

const HEALTH_TOOL_MESH_MAP: Record<
  EnHealthToolSlug,
  {
    symptomSlug: string;
    testSlug: string;
    medicineSlug: string;
    medicineLabel: string;
    blogSlug: string;
    blogTitleEn: string;
  }
> = {
  "bmi-calculator": {
    symptomSlug: "chronic-fatigue-weakness",
    testSlug: "lipid-profile-test",
    medicineSlug: "atorvastatin",
    medicineLabel: "Atorvastatin Calcium",
    blogSlug: "weight-loss-diet-chart-bangladeshi-food-guide",
    blogTitleEn: "Healthy Weight Loss & Metabolic Diet Guide",
  },
  "blood-pressure-evaluator": {
    symptomSlug: "high-blood-pressure-symptoms",
    testSlug: "ecg-12-lead-electrocardiogram",
    medicineSlug: "amlodipine-losartan",
    medicineLabel: "Amlodipine & Losartan",
    blogSlug: "feni-hypertension-high-blood-pressure-control-guide",
    blogTitleEn: "High Blood Pressure Control Guide in Feni",
  },
  "blood-sugar-converter": {
    symptomSlug: "excessive-thirst-urination-diabetes",
    testSlug: "hba1c-glycated-hemoglobin-test",
    medicineSlug: "metformin",
    medicineLabel: "Metformin Hydrochloride",
    blogSlug: "feni-hba1c-diabetes-test-guide",
    blogTitleEn: "HbA1c vs Fasting Sugar Control Guide",
  },
  "calorie-calculator": {
    symptomSlug: "acid-reflux-gerd",
    testSlug: "liver-function-test-lft",
    medicineSlug: "multivitamin-multimineral",
    medicineLabel: "Multivitamins with Multiminerals",
    blogSlug: "intermittent-fasting-bangladeshi-diet-weight-loss-guide",
    blogTitleEn: "Calorie Balance & Healthy Diet Plan Guide",
  },
  "water-intake-calculator": {
    symptomSlug: "burning-urination",
    testSlug: "serum-creatinine-test",
    medicineSlug: "ors-saline",
    medicineLabel: "Oral Rehydration Salts (ORS)",
    blogSlug: "feni-kidney-creatinine-urea-test-guide",
    blogTitleEn: "Kidney Hydration, Creatinine & Urine Test Guide",
  },
  "pregnancy-calculator": {
    symptomSlug: "irregular-period-pcos",
    testSlug: "usg-pregnancy-obstetric",
    medicineSlug: "iron-polymaltose",
    medicineLabel: "Iron Polymaltose + Folic Acid + Zinc",
    blogSlug: "pregnancy-trimester-care-guide",
    blogTitleEn: "Pregnancy Trimester Care & Ultrasound Guide",
  },
  "ovulation-calculator": {
    symptomSlug: "irregular-period-pcos",
    testSlug: "female-hormone-panel-fsh-lh-estrogen",
    medicineSlug: "levothyroxine",
    medicineLabel: "Levothyroxine",
    blogSlug: "feni-pcos-ovarian-cyst-irregular-period-guide",
    blogTitleEn: "PCOS, Ovulation & Irregular Period Care Guide",
  },
  "child-growth-calculator": {
    symptomSlug: "child-fast-breathing-pneumonia",
    testSlug: "cbc-blood-test",
    medicineSlug: "ors-saline",
    medicineLabel: "Oral Rehydration Salts (ORS)",
    blogSlug: "baby-weight-gain-food-chart-6-to-24-months-guide",
    blogTitleEn: "Baby Growth & Pediatric Nutrition Chart",
  },
  "body-age-calculator": {
    symptomSlug: "chest-pain",
    testSlug: "lipid-profile-test",
    medicineSlug: "atorvastatin",
    medicineLabel: "Atorvastatin Calcium",
    blogSlug: "prediabetes-reversal-lifestyle-diet-plan-guide",
    blogTitleEn: "Metabolic Fitness & Prediabetes Prevention Guide",
  },
};

function getDeptMesh(rawDept?: string | null): DepartmentMeshTarget {
  const canonical = resolveCanonicalEnDepartmentSlug(rawDept);
  return DEPARTMENT_MESH_MAP[canonical] || DEPARTMENT_MESH_MAP.medicine;
}

function buildToolLink(toolSlug: EnHealthToolSlug): EnCrossLinkItem | null {
  const tool = getEnHealthToolBySlug(toolSlug);
  if (!tool) return null;
  return {
    href: `/en/health-tools/${tool.slug}`,
    label: tool.titleEn,
    badge: "Health Calculator",
    description: tool.taglineEn,
  };
}

function buildSymptomLink(symptomSlug: string): EnCrossLinkItem | null {
  const sym = getSymptomBySlug(symptomSlug);
  if (!sym) return null;
  return {
    href: `/en/symptoms/${sym.slug}`,
    label: sym.titleEn,
    badge: "Symptom Checker",
    description: `Causes, emergency red flags & recommended diagnostic tests for ${sym.titleEn}.`,
  };
}

function buildTestLink(testSlug: string): EnCrossLinkItem | null {
  const test = getDiagnosticTestBySlug(testSlug);
  if (!test) return null;
  return {
    href: `/en/tests/${test.slug}`,
    label: test.nameEn,
    badge: "Diagnostic Test",
    description: `Preparation, normal ranges & Feni Sadar 10-30% member discount info.`,
  };
}

function buildBlogLink(blogSlug: string, titleEn: string): EnCrossLinkItem {
  return {
    href: `/en/blog/${blogSlug}`,
    label: titleEn,
    badge: "Clinical Guide",
    description: "Evidence-based Bengali & English healthcare reference with Feni insights.",
  };
}

function buildDoctorDeptLink(canonicalDept: string, labelOverride?: string): EnCrossLinkItem {
  const seo = getDepartmentSeoConfig(canonicalDept);
  const deptName = labelOverride || seo?.nameEn || "Specialist Doctors";
  return {
    href: `/en/consultants/department/${canonicalDept}`,
    label: `${deptName} Specialists in Feni`,
    badge: "Verified Doctors",
    description: "Browse BMDC-registered chambers, visiting hours & appointment serial hotlines.",
  };
}

function buildPartnerHospitalsLink(): EnCrossLinkItem {
  return {
    href: "/en/partner-hospitals",
    label: "Partner Hospitals & Labs (Feni Sadar)",
    badge: "10-30% Discount",
    description: "Verified contracted partner clinics & diagnostic centers strictly in Feni Sadar.",
  };
}

/** Ensures invalid/unbacked symptom guide slugs safely resolve to a live EN blog route. */
const INVALID_SYMPTOM_GUIDE_SLUGS = new Set(["feni-kidney-stone-urology-guide"]);

export function getEnCrossLinksForSymptom(symptom: SymptomItem): EnCrossLinkItem[] {
  const canonicalDept = resolveCanonicalEnDepartmentSlug(symptom.specialtySlug);
  const deptMesh = getDeptMesh(canonicalDept);
  const links: EnCrossLinkItem[] = [];

  // 1. Primary related Diagnostic Test (prefer linked test in catalog)
  const matchingTestSlug = symptom.relatedTests.find((t) =>
    t.guideSlug && Boolean(getDiagnosticTestBySlug(t.guideSlug))
  )?.guideSlug;
  const testLink = buildTestLink(matchingTestSlug || deptMesh.testSlug);
  if (testLink) links.push(testLink);

  // 2. Relevant Health Tool
  let targetToolSlug: EnHealthToolSlug = deptMesh.toolSlug;
  if (symptom.slug.includes("blood-pressure") || symptom.slug.includes("hypertension")) {
    targetToolSlug = "blood-pressure-evaluator";
  } else if (symptom.slug.includes("diabetes") || symptom.slug.includes("thirst")) {
    targetToolSlug = "blood-sugar-converter";
  } else if (symptom.slug.includes("period") || symptom.slug.includes("pcos")) {
    targetToolSlug = "ovulation-calculator";
  } else if (symptom.slug.includes("pregnancy")) {
    targetToolSlug = "pregnancy-calculator";
  } else if (symptom.bodyPartCategory === "urinary") {
    targetToolSlug = "water-intake-calculator";
  }
  const toolLink = buildToolLink(targetToolSlug);
  if (toolLink) links.push(toolLink);

  // 3. Related Medicine Guide
  links.push({
    href: `/en/medicines/${deptMesh.medicineSlug}`,
    label: `${deptMesh.medicineLabel} — Uses & Safety`,
    badge: "Medicine Guide",
    description: "Dosage guidance, common Bangladesh brands, interactions & precautions.",
  });

  // 4. Related Blog Guide (validated so zero dead links)
  const rawGuideSlug =
    symptom.guideSlug && !INVALID_SYMPTOM_GUIDE_SLUGS.has(symptom.guideSlug)
      ? symptom.guideSlug
      : deptMesh.blogSlug;
  links.push(
    buildBlogLink(
      rawGuideSlug,
      rawGuideSlug === symptom.guideSlug
        ? `${symptom.titleEn} — Complete Treatment Guide`
        : deptMesh.blogTitleEn
    )
  );

  // 5. Specialist Directory & Partner Facilities
  links.push(buildDoctorDeptLink(canonicalDept, symptom.specialtyNameEn));
  links.push(buildPartnerHospitalsLink());

  return links;
}

export function getEnCrossLinksForHealthTool(tool: EnHealthToolConfig): EnCrossLinkItem[] {
  const toolMesh = HEALTH_TOOL_MESH_MAP[tool.slug];
  const canonicalDept = resolveCanonicalEnDepartmentSlug(tool.recommendedDepartmentSlug);
  const links: EnCrossLinkItem[] = [];

  const symLink = buildSymptomLink(toolMesh.symptomSlug);
  if (symLink) links.push(symLink);

  const testLink = buildTestLink(toolMesh.testSlug);
  if (testLink) links.push(testLink);

  links.push({
    href: `/en/medicines/${toolMesh.medicineSlug}`,
    label: `${toolMesh.medicineLabel} Guide`,
    badge: "Medicine Info",
    description: "Standard adult/pediatric dosing, side effects & safety precautions.",
  });

  links.push(buildBlogLink(toolMesh.blogSlug, toolMesh.blogTitleEn));
  links.push(buildDoctorDeptLink(canonicalDept, tool.recommendedDepartmentEn));

  // Cross-link to partner test cost estimator
  links.push({
    href: "/en/tools/test-calculator",
    label: "Diagnostic Test Cost Estimator",
    badge: "Cost Calculator",
    description: "Estimate regular diagnostic fees and 10-30% Health Club member savings in Feni Sadar.",
  });

  return links;
}

export function getEnCrossLinksForTest(params: {
  slug: string;
  nameEn: string;
  catalogId?: string;
  category?: DiagnosticTestCategory;
  deptSlug?: string;
  guideSlug?: string;
}): EnCrossLinkItem[] {
  const canonicalDept = resolveCanonicalEnDepartmentSlug(params.deptSlug);
  const deptMesh = getDeptMesh(canonicalDept);
  const links: EnCrossLinkItem[] = [];

  // 1. Bidirectional matching Symptom (from Symptom.relatedTests[].guideSlug or department)
  const linkedSymptom =
    SYMPTOMS_DATA.find((s) => s.relatedTests.some((rt) => rt.guideSlug === params.slug)) ||
    SYMPTOMS_DATA.find(
      (s) => resolveCanonicalEnDepartmentSlug(s.specialtySlug) === canonicalDept
    );
  const symLink = buildSymptomLink(linkedSymptom?.slug || deptMesh.symptomSlug);
  if (symLink) links.push(symLink);

  // 2. Relevant Health Tool based on test domain
  let toolSlug: EnHealthToolSlug = deptMesh.toolSlug;
  const sLower = params.slug.toLowerCase();
  if (sLower.includes("glucose") || sLower.includes("sugar") || sLower.includes("hba1c")) {
    toolSlug = "blood-sugar-converter";
  } else if (sLower.includes("ecg") || sLower.includes("echo") || sLower.includes("troponin") || sLower.includes("lipid")) {
    toolSlug = "blood-pressure-evaluator";
  } else if (sLower.includes("pregnancy") || sLower.includes("anomaly")) {
    toolSlug = "pregnancy-calculator";
  } else if (sLower.includes("creatinine") || sLower.includes("egfr") || sLower.includes("urine") || sLower.includes("electrolytes")) {
    toolSlug = "water-intake-calculator";
  }
  const toolLink = buildToolLink(toolSlug);
  if (toolLink) links.push(toolLink);

  // 3. Related Medicine Guide
  links.push({
    href: `/en/medicines/${deptMesh.medicineSlug}`,
    label: `${deptMesh.medicineLabel} — Drug Reference`,
    badge: "Medicine Guide",
    description: "Indications, Bangladesh brand names & doctor consultation guidance.",
  });

  // 4. Diagnostic Test Pillar Blog Guide
  const mappedGuide: DiagnosticGuideLink | undefined = params.catalogId
    ? DIAGNOSTIC_TEST_GUIDE_MAP[params.catalogId]
    : undefined;
  const blogSlug = params.guideSlug || mappedGuide?.slug || deptMesh.blogSlug;
  const blogTitle =
    params.guideSlug || mappedGuide
      ? `${params.nameEn} — Interpretation & Feni Cost Guide`
      : deptMesh.blogTitleEn;
  links.push(buildBlogLink(blogSlug, blogTitle));

  // 5. Specialist Consultants & Test Cost Calculator
  links.push(buildDoctorDeptLink(canonicalDept));
  links.push({
    href: "/en/tools/test-calculator",
    label: "Test Price & Discount Calculator",
    badge: "Fee Estimator",
    description: "Compare multiple lab test prices & 10-30% member savings in Feni Sadar.",
  });

  return links;
}

export function getEnCrossLinksForMedicine(medicine: { category: string }): EnCrossLinkItem[] {
  const catMesh =
    MEDICINE_CATEGORY_MESH_MAP[medicine.category] || MEDICINE_CATEGORY_MESH_MAP["fever-pain"];
  const canonicalDept = resolveCanonicalEnDepartmentSlug(catMesh.deptSlug);
  const links: EnCrossLinkItem[] = [];

  const symLink = buildSymptomLink(catMesh.symptomSlug);
  if (symLink) links.push(symLink);

  const testLink = buildTestLink(catMesh.testSlug);
  if (testLink) links.push(testLink);

  const toolLink = buildToolLink(catMesh.toolSlug);
  if (toolLink) links.push(toolLink);

  links.push(buildBlogLink(catMesh.blogSlug, catMesh.blogTitleEn));
  links.push(buildDoctorDeptLink(canonicalDept));
  links.push(buildPartnerHospitalsLink());

  return links;
}

export function getEnCrossLinksForDepartment(deptSlug: string): EnCrossLinkItem[] {
  const canonicalDept = resolveCanonicalEnDepartmentSlug(deptSlug);
  const deptMesh = getDeptMesh(canonicalDept);
  const links: EnCrossLinkItem[] = [];

  const symLink = buildSymptomLink(deptMesh.symptomSlug);
  if (symLink) links.push(symLink);

  const testLink = buildTestLink(deptMesh.testSlug);
  if (testLink) links.push(testLink);

  const toolLink = buildToolLink(deptMesh.toolSlug);
  if (toolLink) links.push(toolLink);

  links.push({
    href: `/en/medicines/${deptMesh.medicineSlug}`,
    label: `${deptMesh.medicineLabel} Guide`,
    badge: "Medicine Reference",
    description: "Dosage, safety notes & common Bangladesh brand equivalents.",
  });

  links.push(buildBlogLink(deptMesh.blogSlug, deptMesh.blogTitleEn));
  links.push(buildPartnerHospitalsLink());

  return links;
}

export function getEnCrossLinksForBlog(params: {
  targetDepartment?: string | null;
}): EnCrossLinkItem[] {
  const canonicalDept = resolveCanonicalEnDepartmentSlug(params.targetDepartment);
  const deptMesh = getDeptMesh(canonicalDept);
  const links: EnCrossLinkItem[] = [];

  links.push(buildDoctorDeptLink(canonicalDept));

  const symLink = buildSymptomLink(deptMesh.symptomSlug);
  if (symLink) links.push(symLink);

  const testLink = buildTestLink(deptMesh.testSlug);
  if (testLink) links.push(testLink);

  const toolLink = buildToolLink(deptMesh.toolSlug);
  if (toolLink) links.push(toolLink);

  links.push({
    href: `/en/medicines/${deptMesh.medicineSlug}`,
    label: `${deptMesh.medicineLabel} Guide`,
    badge: "Medicine Guide",
    description: "Evidence-based drug uses, side effects & pregnancy safety details.",
  });

  links.push(buildPartnerHospitalsLink());

  return links;
}

export function getAllHealthToolSlugsForVerify(): readonly EnHealthToolSlug[] {
  return EN_HEALTH_TOOLS.map((t) => t.slug);
}

export function getAllCatalogTestsForVerify() {
  return ALL_DIAGNOSTIC_TESTS;
}
