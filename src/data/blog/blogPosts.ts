import { BlogPost } from "@/types/blog";
import { BEST_ORTHOPEDIC_DOCTORS_IN_FENI } from "./posts/bestOrthopedicDoctorsInFeni"; import { BEST_NEUROLOGISTS_IN_FENI } from "./posts/bestNeurologistsInFeni";
import { BEST_DIABETES_DOCTORS_IN_FENI } from "./posts/bestDiabetesDoctorsInFeni"; import { BEST_PSYCHIATRISTS_IN_FENI } from "./posts/bestPsychiatristsInFeni";
import { BEST_SURGEONS_IN_FENI } from "./posts/bestSurgeonsInFeni"; import { BEST_ENT_DOCTORS_IN_FENI } from "./posts/bestEntDoctorsInFeni";
import { BEST_EYE_SPECIALISTS_IN_FENI } from "./posts/bestEyeSpecialistsInFeni"; import { BEST_SKIN_SPECIALISTS_IN_FENI } from "./posts/bestSkinSpecialistsInFeni";
import { BEST_CHILD_SPECIALISTS_IN_FENI } from "./posts/bestChildSpecialistsInFeni"; import { BEST_KIDNEY_DOCTORS_IN_FENI } from "./posts/bestKidneyDoctorsInFeni";
import { BEST_MEDICINE_DOCTORS_IN_FENI } from "./posts/bestMedicineDoctorsInFeni"; import { BEST_CARDIOLOGISTS_IN_FENI } from "./posts/bestCardiologistsInFeni";
import { BEST_GYNECOLOGISTS_IN_FENI } from "./posts/bestGynecologistsInFeni"; import { BEST_PHYSIOTHERAPY_IN_FENI } from "./posts/bestPhysiotherapyInFeni";
import { BEST_DENTAL_CLINICS_IN_FENI } from "./posts/bestDentalClinicsInFeni"; import { BEST_DIAGNOSTIC_CENTERS_IN_FENI } from "./posts/bestDiagnosticCentersInFeni";
import { BEST_DOCTORS_IN_FENI } from "./posts/bestDoctorsInFeni"; import { BEST_10_HOSPITALS_IN_FENI } from "./posts/best10HospitalsInFeni";
import { FENI_SADAR_HOSPITAL_GUIDE } from "./posts/feniSadarHospitalGuide"; import { FENI_DIABETIC_HOSPITAL_GUIDE } from "./posts/feniDiabeticHospitalGuide";
import { FENI_MEDICAL_TEST_PRICE_LIST } from "./posts/feniMedicalTestPriceList"; import { BEST_PHARMACIES_IN_FENI } from "./posts/bestPharmaciesInFeni";
import { FENI_BLOOD_BANK_AND_DONORS_GUIDE } from "./posts/feniBloodBankAndDonorsGuide"; import { FENI_AMBULANCE_AND_OXYGEN_SERVICE_GUIDE } from "./posts/feniAmbulanceAndOxygenServiceGuide";
import { DAGANBHUIYAN_CHHAGALNAIYA_SONAGAZI_HEALTHCARE_GUIDE } from "./posts/daganbhuiyanChhagalnaiyaSonagaziHealthcareGuide";
import { PARSHURAM_FULGAZI_HEALTHCARE_GUIDE } from "./posts/parshuramFulgaziHealthcareGuide";
import { FENI_NORMAL_DELIVERY_AND_CESAREAN_COST_GUIDE } from "./posts/feniNormalDeliveryCesareanGuide";
import { FENI_LASER_PILES_FISTULA_GUIDE } from "./posts/feniLaserPilesFistulaGuide";
import { FENI_LAPAROSCOPIC_GALLSTONE_HERNIA_GUIDE } from "./posts/feniLaparoscopicGallstoneHerniaGuide";
import { FENI_KIDNEY_STONE_UROLOGY_GUIDE } from "./posts/feniKidneyStoneUrologyGuide";
import { FENI_CT_SCAN_AND_MRI_TEST_PRICE_GUIDE } from "./posts/feniCtScanMriGuide";
import { FENI_PREGNANCY_ULTRASONOGRAPHY_GUIDE } from "./posts/feniPregnancyUsgGuide";
import { FENI_FULL_BODY_HEALTH_CHECKUP_GUIDE } from "./posts/feniFullBodyCheckupGuide";
import { FENI_ICU_CCU_NICU_GUIDE } from "./posts/feniIcuCcuNicuGuide";
import { FENI_STROKE_CARDIAC_GUIDE } from "./posts/feniStrokeCardiacGuide";
import { FENI_HOME_CARE_GUIDE } from "./posts/feniHomeCareGuide";
import { FENI_OXYGEN_GUIDE } from "./posts/feniOxygenGuide";
import { FENI_DENGUE_TYPHOID_GUIDE } from "./posts/feniDengueTyphoidGuide";
import { FENI_HEALTH_CLUB_MEMBERSHIP_DISCOUNT_GUIDE } from "./posts/feniMembershipDiscountGuide";
import { FENI_ENDOSCOPY_COLONOSCOPY_TEST_COST_GUIDE } from "./posts/feniEndoscopyColonoscopyGuide";
import { FENI_CARDIAC_ECG_ECHO_ETT_TEST_GUIDE } from "./posts/feniCardiacTestGuide";
import { FENI_DOCTOR_SERIAL_APPOINTMENT_GUIDE } from "./posts/feniDoctorAppointmentGuide";
import { DAGANBHUIYAN_PATIENT_GUIDE } from "./posts/daganbhuiyanPatientGuide";
import { CHHAGALNAIYA_PATIENT_GUIDE } from "./posts/chhagalnaiyaPatientGuide";
import { SONAGAZI_PATIENT_GUIDE } from "./posts/sonagaziPatientGuide";
import { PARSHURAM_PATIENT_GUIDE } from "./posts/parshuramPatientGuide";
import { FULGAZI_PATIENT_GUIDE } from "./posts/fulgaziPatientGuide";
import { CHAUDDAGRAM_PATIENT_GUIDE } from "./posts/chauddagramPatientGuide";
import { SENBAG_PATIENT_GUIDE } from "./posts/senbagPatientGuide";
import { COMPANIGANJ_PATIENT_GUIDE } from "./posts/companiganjPatientGuide";
import { MIRSHARAI_PATIENT_GUIDE } from "./posts/mirsharaiPatientGuide";
import { FENI_BLOOD_TEST_CBC_COST_GUIDE } from "./posts/feniCbcBloodTestGuide";
import { FENI_LIPID_PROFILE_CHOLESTEROL_TEST_GUIDE } from "./posts/feniLipidProfileGuide";
import { FENI_THYROID_TSH_TEST_COST_GUIDE } from "./posts/feniThyroidTestGuide";
import { FENI_HBA1C_DIABETES_TEST_GUIDE } from "./posts/feniHba1cDiabetesGuide";
import { FENI_LIVER_FUNCTION_SGPT_TEST_GUIDE } from "./posts/feniLftGuide";
import { FENI_KIDNEY_CREATININE_UREA_TEST_GUIDE } from "./posts/feniKidneyTestGuide";
import { FENI_URINE_RE_CULTURE_TEST_GUIDE } from "./posts/feniUrineTestGuide";
import { FENI_X_RAY_DIGITAL_DR_COST_GUIDE } from "./posts/feniXRayGuide";
import { FENI_HORMONE_TEST_FERTILITY_GUIDE } from "./posts/feniHormoneGuide";
import { FENI_PAP_SMEAR_CERVICAL_CANCER_SCREENING_GUIDE } from "./posts/feniPapSmearGuide";
import { FENI_ALLERGY_ASTHMA_TEST_GUIDE } from "./posts/feniAllergyAsthmaGuide";
import { FENI_SEMEN_ANALYSIS_TEST_GUIDE } from "./posts/feniSemenAnalysisGuide";
import { FENI_BIOPSY_FNAC_TUMOR_TEST_GUIDE } from "./posts/feniBiopsyFnacGuide";
import { FENI_CATARACT_EYE_SURGERY_GUIDE } from "./posts/feniCataractEyeSurgeryGuide";
import { FENI_TONSIL_ADENOID_SURGERY_GUIDE } from "./posts/feniTonsilSurgeryGuide";
import { FENI_APPENDIX_SURGERY_GUIDE } from "./posts/feniAppendixSurgeryGuide";
import { FENI_PRIVATE_HOSPITALS_GUIDE } from "./posts/feniPrivateHospitalsGuide";
import { DIABETES_DIET_CHART_GUIDE } from "./posts/diabetesDietChartGuide";
import { FATTY_LIVER_DIET_GUIDE } from "./posts/fattyLiverDietGuide";
import { URIC_ACID_DIET_GUIDE } from "./posts/uricAcidDietGuide";
import { HYPERTENSION_DASH_DIET_GUIDE } from "./posts/hypertensionDashDietGuide";
import { KIDNEY_DISEASE_DIET_GUIDE } from "./posts/kidneyDiseaseDietGuide";
import { FENI_FRIDAY_DOCTORS_GUIDE } from "./posts/feniFridayDoctorsGuide";
import { FENI_EMERGENCY_SERVICES_GUIDE } from "./posts/feniEmergencyServicesGuide";
import { FENI_EMERGENCY_FIRST_AID_GUIDE } from "./posts/feniEmergencyFirstAidGuide";
import { CHEST_PAIN_CARDIOLOGIST_OR_MEDICINE_GUIDE } from "./posts/chestPainCardiologistOrMedicineGuide";
import { BACK_PAIN_ORTHOPEDIC_OR_NEUROSURGEON_GUIDE } from "./posts/backPainOrthopedicOrNeurosurgeonGuide";
import { STOMACH_PAIN_GASTRO_OR_SURGEON_GUIDE } from "./posts/stomachPainGastroOrSurgeonGuide";
import { PILES_BLEEDING_COLORECTAL_SURGEON_GUIDE } from "./posts/pilesBleedingColorectalSurgeonGuide";
import { HAIR_FALL_SKIN_DERMATOLOGIST_GUIDE } from "./posts/hairFallSkinDermatologistGuide";
import { CHILD_RESPIRATORY_PEDIATRICIAN_GUIDE } from "./posts/childRespiratoryPediatricianGuide";
import { PREGNANCY_TRIMESTER_CARE_GUIDE } from "./posts/pregnancyTrimesterCareGuide";
import { PREGNANCY_WEEK_BY_WEEK_GUIDE } from "./posts/pregnancyWeekByWeekGuide";
import { FENI_SURGERY_GUIDE } from "./posts/feniSurgeryGuide";
import { FENI_NORMAL_DELIVERY_CENTERS_GUIDE } from "./posts/feniNormalDeliveryCentersGuide";
import { MIGRAINE_HEADACHE_RELIEF_GUIDE } from "./posts/migraineHeadacheReliefGuide";
import { GERD_ACIDITY_GASTRIC_ULCER_RELIEF_GUIDE } from "./posts/gerdAcidityGastricUlcerReliefGuide";
import { LIVER_CIRRHOSIS_CAUSES_ASCITES_GUIDE } from "./posts/liverCirrhosisCausesAscitesGuide";
import { SUDDEN_VERTIGO_DIZZINESS_STROKE_GUIDE } from "./posts/suddenVertigoDizzinessStrokeGuide";
import { IBS_IRRITABLE_BOWEL_SYNDROME_FODMAP_DIET_GUIDE } from "./posts/ibsIrritableBowelSyndromeFodmapDietGuide";

export {
  BLOG_CATEGORIES,
  BLOG_FILTER_PILLS,
  type BlogFilterPill,
} from "./blogCategories";

export const BLOG_POSTS: BlogPost[] = [
  IBS_IRRITABLE_BOWEL_SYNDROME_FODMAP_DIET_GUIDE, SUDDEN_VERTIGO_DIZZINESS_STROKE_GUIDE,
  LIVER_CIRRHOSIS_CAUSES_ASCITES_GUIDE, GERD_ACIDITY_GASTRIC_ULCER_RELIEF_GUIDE,
  MIGRAINE_HEADACHE_RELIEF_GUIDE, FENI_NORMAL_DELIVERY_CENTERS_GUIDE,
  FENI_SURGERY_GUIDE, PREGNANCY_TRIMESTER_CARE_GUIDE,
  PREGNANCY_WEEK_BY_WEEK_GUIDE, CHEST_PAIN_CARDIOLOGIST_OR_MEDICINE_GUIDE,
  BACK_PAIN_ORTHOPEDIC_OR_NEUROSURGEON_GUIDE, STOMACH_PAIN_GASTRO_OR_SURGEON_GUIDE,
  PILES_BLEEDING_COLORECTAL_SURGEON_GUIDE, HAIR_FALL_SKIN_DERMATOLOGIST_GUIDE,
  CHILD_RESPIRATORY_PEDIATRICIAN_GUIDE, DIABETES_DIET_CHART_GUIDE,
  FATTY_LIVER_DIET_GUIDE, URIC_ACID_DIET_GUIDE,
  HYPERTENSION_DASH_DIET_GUIDE, KIDNEY_DISEASE_DIET_GUIDE, FENI_PRIVATE_HOSPITALS_GUIDE, FENI_APPENDIX_SURGERY_GUIDE,
  FENI_TONSIL_ADENOID_SURGERY_GUIDE, FENI_CATARACT_EYE_SURGERY_GUIDE, FENI_BIOPSY_FNAC_TUMOR_TEST_GUIDE, FENI_SEMEN_ANALYSIS_TEST_GUIDE,
  FENI_ALLERGY_ASTHMA_TEST_GUIDE, FENI_PAP_SMEAR_CERVICAL_CANCER_SCREENING_GUIDE, FENI_HORMONE_TEST_FERTILITY_GUIDE, FENI_X_RAY_DIGITAL_DR_COST_GUIDE,
  FENI_URINE_RE_CULTURE_TEST_GUIDE, FENI_KIDNEY_CREATININE_UREA_TEST_GUIDE, FENI_LIVER_FUNCTION_SGPT_TEST_GUIDE, FENI_HBA1C_DIABETES_TEST_GUIDE,
  FENI_THYROID_TSH_TEST_COST_GUIDE, FENI_LIPID_PROFILE_CHOLESTEROL_TEST_GUIDE, FENI_BLOOD_TEST_CBC_COST_GUIDE, FENI_DOCTOR_SERIAL_APPOINTMENT_GUIDE,
  FENI_CARDIAC_ECG_ECHO_ETT_TEST_GUIDE, FENI_ENDOSCOPY_COLONOSCOPY_TEST_COST_GUIDE, FENI_HEALTH_CLUB_MEMBERSHIP_DISCOUNT_GUIDE, PARSHURAM_PATIENT_GUIDE,
  FULGAZI_PATIENT_GUIDE, DAGANBHUIYAN_PATIENT_GUIDE, CHHAGALNAIYA_PATIENT_GUIDE, SONAGAZI_PATIENT_GUIDE,
  CHAUDDAGRAM_PATIENT_GUIDE, SENBAG_PATIENT_GUIDE, COMPANIGANJ_PATIENT_GUIDE, MIRSHARAI_PATIENT_GUIDE,
  FENI_DENGUE_TYPHOID_GUIDE, FENI_OXYGEN_GUIDE, FENI_HOME_CARE_GUIDE, FENI_STROKE_CARDIAC_GUIDE,
  FENI_ICU_CCU_NICU_GUIDE, FENI_FULL_BODY_HEALTH_CHECKUP_GUIDE, FENI_PREGNANCY_ULTRASONOGRAPHY_GUIDE, FENI_CT_SCAN_AND_MRI_TEST_PRICE_GUIDE,
  FENI_KIDNEY_STONE_UROLOGY_GUIDE, FENI_LAPAROSCOPIC_GALLSTONE_HERNIA_GUIDE, FENI_LASER_PILES_FISTULA_GUIDE, FENI_NORMAL_DELIVERY_AND_CESAREAN_COST_GUIDE,
  PARSHURAM_FULGAZI_HEALTHCARE_GUIDE, DAGANBHUIYAN_CHHAGALNAIYA_SONAGAZI_HEALTHCARE_GUIDE, FENI_AMBULANCE_AND_OXYGEN_SERVICE_GUIDE, FENI_BLOOD_BANK_AND_DONORS_GUIDE,
  FENI_FRIDAY_DOCTORS_GUIDE, FENI_EMERGENCY_SERVICES_GUIDE, FENI_EMERGENCY_FIRST_AID_GUIDE, BEST_PHARMACIES_IN_FENI,
  BEST_ORTHOPEDIC_DOCTORS_IN_FENI, BEST_NEUROLOGISTS_IN_FENI, BEST_DIABETES_DOCTORS_IN_FENI, BEST_PSYCHIATRISTS_IN_FENI,
  BEST_SURGEONS_IN_FENI, BEST_ENT_DOCTORS_IN_FENI, BEST_EYE_SPECIALISTS_IN_FENI, BEST_SKIN_SPECIALISTS_IN_FENI,
  BEST_CHILD_SPECIALISTS_IN_FENI, BEST_KIDNEY_DOCTORS_IN_FENI, BEST_MEDICINE_DOCTORS_IN_FENI, BEST_CARDIOLOGISTS_IN_FENI,
  BEST_GYNECOLOGISTS_IN_FENI, BEST_PHYSIOTHERAPY_IN_FENI, BEST_DENTAL_CLINICS_IN_FENI, BEST_DIAGNOSTIC_CENTERS_IN_FENI,
  BEST_DOCTORS_IN_FENI, BEST_10_HOSPITALS_IN_FENI, FENI_SADAR_HOSPITAL_GUIDE, FENI_DIABETIC_HOSPITAL_GUIDE,
  FENI_MEDICAL_TEST_PRICE_LIST,
];

export const BLOG_SLUG_ALIASES: Record<string, string> = {
  "blood-donors-in-feni": "feni-blood-bank-and-donors-guide", "blood-donors-in-feni-guide": "feni-blood-bank-and-donors-guide", "feni-blood-donors": "feni-blood-bank-and-donors-guide",
  "ambulance-in-feni": "feni-ambulance-and-oxygen-service-guide", "feni-ambulance-service": "feni-ambulance-and-oxygen-service-guide",
  "joruri-sheba-feni": "feni-emergency-services-guide", "first-aid-in-feni": "feni-emergency-first-aid-guide",
  "diabetes-diet-chart": "diabetes-diet-chart-bangladesh-guide",
  "fatty-liver-diet-chart": "fatty-liver-grade-1-2-diet-guide",
  "uric-acid-diet-chart": "uric-acid-symptoms-diet-chart-guide",
  "dash-diet-chart": "high-blood-pressure-dash-diet-chart-bangla-guide",
  "hypertension-diet-chart": "high-blood-pressure-dash-diet-chart-bangla-guide",
  "high-blood-pressure-diet": "high-blood-pressure-dash-diet-chart-bangla-guide",
  "kidney-diet-chart": "kidney-disease-renal-diet-bangla-guide",
  "renal-diet-chart": "kidney-disease-renal-diet-bangla-guide",
  "creatinine-diet-chart": "kidney-disease-renal-diet-bangla-guide",
  "cbc-report-guide": "feni-blood-test-cbc-cost-guide",
  "creatinine-kidney-report-guide": "feni-kidney-creatinine-urea-test-guide",
  "lipid-profile-cholesterol-guide": "feni-lipid-profile-cholesterol-test-guide",
  "sgpt-liver-report-guide": "feni-liver-function-sgpt-test-guide", "lft-test-cost-guide": "liver-function-lft-sgpt-jaundice-test-cost-guide",
  "urine-report-guide": "feni-urine-re-culture-test-guide", "semen-analysis-cost-guide": "semen-analysis-test-cost-bangladesh-guide", "urine-test-cost-guide": "urine-rme-culture-sensitivity-test-cost-guide",
  "ct-scan-mri-price-feni": "feni-ct-scan-and-mri-test-price-guide", "echo-test-cost-guide": "echocardiogram-echo-ecg-heart-test-cost-guide",
  "ultrasonography-cost-feni": "pregnancy-ultrasonography-4d-anomaly-scan-in-feni", "eeg-test-cost-guide": "eeg-electroencephalogram-test-cost-bangladesh-guide",
  "thyroid-test-cost-feni": "feni-thyroid-tsh-test-cost-guide",
  "xray-cost-feni": "feni-x-ray-digital-dr-cost-guide",
  "full-body-checkup-feni": "full-body-health-checkup-packages-in-feni",
  "chauddagram-patient-referral-guide": "chauddagram-patient-guide",
  "senbag-patient-referral-guide": "senbag-patient-guide",
  "begumganj-patient-guide": "senbag-patient-guide",
  "begumganj-to-feni-healthcare-guide": "senbag-patient-guide",
  "companiganj-basurhat-patient-guide": "companiganj-patient-guide",
  "basurhat-patient-guide": "companiganj-patient-guide",
  "mirsharai-patient-referral-guide": "mirsharai-patient-guide",
  "baraiyarhat-patient-guide": "mirsharai-patient-guide",
  "mirsharai-to-feni-diagnostic-guide": "mirsharai-patient-guide",
  "chest-pain-heart-attack-or-gastric": "chest-pain-palpitation-cardiologist-or-medicine-guide",
  "chest-pain-specialist-doctor-in-feni": "chest-pain-palpitation-cardiologist-or-medicine-guide",
  "buke-batha-doctor-feni": "chest-pain-palpitation-cardiologist-or-medicine-guide",
  "back-pain-orthopedic-or-neurosurgeon": "back-pain-sciatica-orthopedic-or-neurosurgeon-guide",
  "komor-batha-doctor-feni": "back-pain-sciatica-orthopedic-or-neurosurgeon-guide",
  "disc-prolapse-sciatica-treatment-feni": "back-pain-sciatica-orthopedic-or-neurosurgeon-guide",
  "stomach-pain-gastro-or-surgeon": "stomach-pain-acidity-gastroenterologist-or-surgeon-guide",
  "pet-batha-doctor-feni": "stomach-pain-acidity-gastroenterologist-or-surgeon-guide",
  "gallstone-appendix-gastric-pain-guide": "stomach-pain-acidity-gastroenterologist-or-surgeon-guide",
  "piles-bleeding-colorectal-surgeon-guide": "piles-fissure-bleeding-colorectal-surgeon-laser-guide",
  "piles-fissure-doctor-feni": "piles-fissure-bleeding-colorectal-surgeon-laser-guide",
  "payupothe-rokto-doctor-feni": "piles-fissure-bleeding-colorectal-surgeon-laser-guide",
  "arsh-orish-doctor-feni": "piles-fissure-bleeding-colorectal-surgeon-laser-guide",
  "feni-piles-arsh-doctor": "piles-fissure-bleeding-colorectal-surgeon-laser-guide",
  "orish-doctor-in-feni": "piles-fissure-bleeding-colorectal-surgeon-laser-guide",
  "arsh-doctor-feni": "piles-fissure-bleeding-colorectal-surgeon-laser-guide",
  "hair-fall-skin-doctor-feni": "hair-fall-dandruff-skin-dermatologist-guide",
  "chul-pora-chormorog-doctor-feni": "hair-fall-dandruff-skin-dermatologist-guide",
  "dermatologist-in-feni-guide": "hair-fall-dandruff-skin-dermatologist-guide",
  "child-cough-cold-pediatrician-guide": "child-frequent-cough-breathing-pediatrician-guide",
  "bachar-shashkoshto-shishu-doctor-feni": "child-frequent-cough-breathing-pediatrician-guide",
  "pediatric-pulmonologist-feni": "child-frequent-cough-breathing-pediatrician-guide",
  "feni-friday-doctors": "feni-friday-weekend-doctor-chamber-serial-guide",
  "friday-doctor-in-feni": "feni-friday-weekend-doctor-chamber-serial-guide",
  "friday-chamber-feni": "feni-friday-weekend-doctor-chamber-serial-guide",
  "feni-friday-doctor-list": "feni-friday-weekend-doctor-chamber-serial-guide",
  "feni-weekend-doctor-chambers": "feni-friday-weekend-doctor-chamber-serial-guide",
  "shukrobar-feni-doctor": "feni-friday-weekend-doctor-chamber-serial-guide",
  "shukrobar-doctor-feni": "feni-friday-weekend-doctor-chamber-serial-guide",
  "feni-emergency-guide": "feni-emergency-services-guide",
  "feni-emergency-hotline": "feni-emergency-services-guide",
  "migraine-headache-relief-guide": "migraine-headache-symptoms-relief-bangladesh-guide",
  "migraine-symptoms-bangladesh-guide": "migraine-headache-symptoms-relief-bangladesh-guide",
  "migraine-treatment-bangladesh": "migraine-headache-symptoms-relief-bangladesh-guide",
  "migraine-mathabatha-upay": "migraine-headache-symptoms-relief-bangladesh-guide",
  "gerd-acidity-ulcer-guide": "gerd-acidity-gastric-ulcer-permanent-relief-guide",
  "gerd-treatment-bangladesh": "gerd-acidity-gastric-ulcer-permanent-relief-guide",
  "gastric-ulcer-permanent-relief": "gerd-acidity-gastric-ulcer-permanent-relief-guide",
  "chronic-acidity-relief-guide": "gerd-acidity-gastric-ulcer-permanent-relief-guide",
  "acidity-bukjala-protikar": "gerd-acidity-gastric-ulcer-permanent-relief-guide",
  "liver-cirrhosis-causes-ascites-guide": "liver-cirrhosis-causes-ascites-prevention-guide",
  "liver-cirrhosis-in-bangladesh": "liver-cirrhosis-causes-ascites-prevention-guide",
  "ascites-treatment-in-bangladesh": "liver-cirrhosis-causes-ascites-prevention-guide",
  "liver-cirrhosis-symptoms-bangla": "liver-cirrhosis-causes-ascites-prevention-guide",
  "pete-pani-asha-treatment": "liver-cirrhosis-causes-ascites-prevention-guide",
  "sudden-vertigo-dizziness-stroke-guide": "sudden-vertigo-dizziness-stroke-warning-guide",
  "sudden-vertigo-warning-guide": "sudden-vertigo-dizziness-stroke-warning-guide",
  "vertigo-stroke-signs-bangladesh": "sudden-vertigo-dizziness-stroke-warning-guide",
  "matha-ghora-stroke-lokkhon": "sudden-vertigo-dizziness-stroke-warning-guide",
  "bppv-epley-maneuver-bangladesh": "sudden-vertigo-dizziness-stroke-warning-guide",
  "ibs-symptoms-bangladesh-guide": "ibs-irritable-bowel-syndrome-fodmap-diet-guide",
  "low-fodmap-diet-chart-bangla": "ibs-irritable-bowel-syndrome-fodmap-diet-guide",
  "ibs-diet-chart-bangladesh": "ibs-irritable-bowel-syndrome-fodmap-diet-guide",
  "ibs-treatment-in-bangladesh": "ibs-irritable-bowel-syndrome-fodmap-diet-guide",
  "pet-fapa-patla-paikhana-upay": "ibs-irritable-bowel-syndrome-fodmap-diet-guide",
  "insomnia-treatment-bangladesh": "insomnia-sleep-apnea-treatment-tips-guide",
  "sleep-apnea-treatment-feni": "insomnia-sleep-apnea-treatment-tips-guide",
  "ghoom-na-howar-karon": "insomnia-sleep-apnea-treatment-tips-guide",
  "onidra-dur-korar-upay": "insomnia-sleep-apnea-treatment-tips-guide",
  "thyroid-nodule-treatment-bangladesh": "thyroid-nodule-goiter-swelling-causes-treatment-guide",
  "golay-gilti-karon-o-upay": "thyroid-nodule-goiter-swelling-causes-treatment-guide",
  "thyroid-fnac-test-cost-feni": "thyroid-nodule-goiter-swelling-causes-treatment-guide",
  "goiter-swelling-treatment-feni": "thyroid-nodule-goiter-swelling-causes-treatment-guide",
  "chronic-dry-cough-treatment-bangladesh": "chronic-dry-cough-bronchitis-allergy-treatment-guide",
  "khushkhushe-kashir-upay": "chronic-dry-cough-bronchitis-allergy-treatment-guide",
  "dry-cough-syrup-bangladesh": "chronic-dry-cough-bronchitis-allergy-treatment-guide",
  "allergic-bronchitis-treatment-feni": "chronic-dry-cough-bronchitis-allergy-treatment-guide",
  "peripheral-neuropathy-treatment-bangladesh": "peripheral-neuropathy-burning-feet-diabetes-guide",
  "pa-jalapora-korar-karon-o-protikar": "peripheral-neuropathy-burning-feet-diabetes-guide",
  "hat-pa-obosh-bhab-karon": "peripheral-neuropathy-burning-feet-diabetes-guide",
  "diabetic-nerve-care-feni": "peripheral-neuropathy-burning-feet-diabetes-guide",
  "burning-feet-sensation-bangladesh": "peripheral-neuropathy-burning-feet-diabetes-guide",
  "hand-tremor-causes-bangladesh": "hand-tremor-shaking-parkinsons-early-signs-guide",
  "hat-kapa-karon-o-protikar": "hand-tremor-shaking-parkinsons-early-signs-guide",
  "parkinsons-disease-symptoms-feni": "hand-tremor-shaking-parkinsons-early-signs-guide",
  "essential-tremor-treatment-bangladesh": "hand-tremor-shaking-parkinsons-early-signs-guide",
  "hat-kapa-dur-korar-bayam": "hand-tremor-shaking-parkinsons-early-signs-guide",
  "unexplained-weight-loss-causes-bangladesh": "unexplained-weight-loss-fatigue-fever-causes-guide",
  "sudden-weight-loss-screening-feni": "unexplained-weight-loss-fatigue-fever-causes-guide",
  "ojon-kome-jaowar-karon-o-upay": "unexplained-weight-loss-fatigue-fever-causes-guide",
  "shob-shomoy-klanti-lagar-karon": "unexplained-weight-loss-fatigue-fever-causes-guide",
  "shondhabala-halka-jwor-karon": "unexplained-weight-loss-fatigue-fever-causes-guide",
  "jaundice-causes-treatment-bangladesh": "jaundice-causes-bilirubin-liver-care-guide",
  "jaundice-symptoms-treatment-feni": "jaundice-causes-bilirubin-liver-care-guide",
  "jaundice-hole-karon-o-upay": "jaundice-causes-bilirubin-liver-care-guide",
  "jaundice-rogi-khabar-list": "jaundice-causes-bilirubin-liver-care-guide",
  "bilirubin-komanor-upay-bangladesh": "jaundice-causes-bilirubin-liver-care-guide",
  "jaundice-test-cost-feni": "jaundice-causes-bilirubin-liver-care-guide",
  "gallbladder-stone-treatment-bangladesh": "gallbladder-sludge-vs-stone-treatment-guide",
  "gallbladder-stone-symptoms-feni": "gallbladder-sludge-vs-stone-treatment-guide",
  "pitte-pathor-karon-o-upay": "gallbladder-sludge-vs-stone-treatment-guide",
  "gallbladder-sludge-medicine-bangladesh": "gallbladder-sludge-vs-stone-treatment-guide",
  "pitte-sludge-karon-o-chikitsa": "gallbladder-sludge-vs-stone-treatment-guide",
  "laparoscopic-cholecystectomy-cost-feni": "gallbladder-sludge-vs-stone-treatment-guide",
  "frothy-urine-causes-bangladesh": "frothy-urine-proteinuria-kidney-warning-guide",
  "proteinuria-treatment-feni": "frothy-urine-proteinuria-kidney-warning-guide",
  "prosrobe-fena-howar-karon": "frothy-urine-proteinuria-kidney-warning-guide",
  "prosrobe-protein-leak-upay": "frothy-urine-proteinuria-kidney-warning-guide",
  "kidney-rogo-early-symptoms-feni": "frothy-urine-proteinuria-kidney-warning-guide",
  "urine-microalbumin-test-cost-feni": "frothy-urine-proteinuria-kidney-warning-guide",
  "chronic-constipation-relief-bangladesh": "chronic-constipation-relief-bowel-cleansing-guide",
  "puraton-kosthokatinyo-dur-korar-upay": "chronic-constipation-relief-bowel-cleansing-guide",
  "pet-porishkar-korar-upay-feni": "chronic-constipation-relief-bowel-cleansing-guide",
  "isabgol-bhusi-khawar-niyom": "chronic-constipation-relief-bowel-cleansing-guide",
  "colonoscopy-test-cost-feni": "chronic-constipation-relief-bowel-cleansing-guide",
  "safe-laxative-guide-bangladesh": "chronic-constipation-relief-bowel-cleansing-guide",
  "prediabetes-reversal-bangladesh": "prediabetes-reversal-lifestyle-diet-plan-guide",
  "pri-diabetes-ki-o-karon": "prediabetes-reversal-lifestyle-diet-plan-guide",
  "sugar-normal-korar-upay-feni": "prediabetes-reversal-lifestyle-diet-plan-guide",
  "hba1c-komanor-upay-bangladesh": "prediabetes-reversal-lifestyle-diet-plan-guide",
  "prediabetes-diet-chart-bangla": "prediabetes-reversal-lifestyle-diet-plan-guide",
  "diabetes-risk-calculator-feni": "prediabetes-reversal-lifestyle-diet-plan-guide",
  "sudden-high-bp-spike-emergency": "resistant-hypertension-sudden-bp-spike-management-guide",
  "high-pressure-first-aid-bangladesh": "resistant-hypertension-sudden-bp-spike-management-guide",
  "hotath-pressure-bere-gele-koroniyo": "resistant-hypertension-sudden-bp-spike-management-guide",
  "blood-pressure-komanor-upay-feni": "resistant-hypertension-sudden-bp-spike-management-guide",
  "resistant-hypertension-treatment-feni": "resistant-hypertension-sudden-bp-spike-management-guide",
  "hypertensive-crisis-emergency-feni": "resistant-hypertension-sudden-bp-spike-management-guide",
  "lower-triglycerides-bangladesh": "lower-triglycerides-cholesterol-scientifically-guide",
  "triglyceride-komanor-upay": "lower-triglycerides-cholesterol-scientifically-guide",
  "reduce-ldl-cholesterol-bangla": "lower-triglycerides-cholesterol-scientifically-guide",
  "rokte-chorbi-komanor-upay": "lower-triglycerides-cholesterol-scientifically-guide",
  "cholesterol-diet-chart-bangladesh": "lower-triglycerides-cholesterol-scientifically-guide",
  "lipid-profile-test-discount-feni": "lower-triglycerides-cholesterol-scientifically-guide",
  "ckd-stages-symptoms-bangladesh": "ckd-chronic-kidney-disease-prevention-stages-guide",
  "kidney-disease-prevention-feni": "ckd-chronic-kidney-disease-prevention-stages-guide",
  "creatinine-komanor-upay-bangla": "ckd-chronic-kidney-disease-prevention-stages-guide",
  "egfr-test-cost-in-feni": "ckd-chronic-kidney-disease-prevention-stages-guide",
  "chronic-kidney-disease-diet-bangladesh": "ckd-chronic-kidney-disease-prevention-stages-guide",
  "kidney-nosto-howa-thekanor-upay": "ckd-chronic-kidney-disease-prevention-stages-guide",
  "diabetic-foot-ulcer-bangladesh": "diabetic-foot-ulcer-prevention-wound-care-guide",
  "diabetic-paer-gha-chikitsa": "diabetic-foot-ulcer-prevention-wound-care-guide",
  "diabetic-foot-care-in-feni": "diabetic-foot-ulcer-prevention-wound-care-guide",
  "diabetic-wound-dressing-feni": "diabetic-foot-ulcer-prevention-wound-care-guide",
  "diabetic-jutha-bangladesh": "diabetic-foot-ulcer-prevention-wound-care-guide",
  "foot-doppler-test-feni": "diabetic-foot-ulcer-prevention-wound-care-guide",
  "asthma-copd-inhaler-technique-guide": "asthma-copd-inhaler-proper-usage-emergency-guide",
  "inhaler-byaboharer-sothik-niyom": "asthma-copd-inhaler-proper-usage-emergency-guide",
  "asthma-inhaler-spacer-technique-bangla": "asthma-copd-inhaler-proper-usage-emergency-guide",
  "copd-asthma-emergency-action-feni": "asthma-copd-inhaler-proper-usage-emergency-guide",
  "shashkoster-inhaler-niyom": "asthma-copd-inhaler-proper-usage-emergency-guide",
  "pft-spirometry-test-discount-feni": "asthma-copd-inhaler-proper-usage-emergency-guide",
  "knee-osteoarthritis-treatment-bangladesh": "knee-osteoarthritis-pain-relief-without-surgery-guide",
  "operation-chara-hantu-byatha-komanor-upay": "knee-osteoarthritis-pain-relief-without-surgery-guide",
  "hantur-khoyrog-chikitsa-feni": "knee-osteoarthritis-pain-relief-without-surgery-guide",
  "knee-pain-relief-exercise-bangla": "knee-osteoarthritis-pain-relief-without-surgery-guide",
  "prp-injection-knee-cost-feni": "knee-osteoarthritis-pain-relief-without-surgery-guide",
  "knee-xray-physiotherapy-discount-feni": "knee-osteoarthritis-pain-relief-without-surgery-guide",
  "gout-treatment-bangladesh": "gout-uric-acid-flare-up-prevention-management-guide",
  "gete-baat-byathar-upay": "gout-uric-acid-flare-up-prevention-management-guide",
  "uric-acid-komanor-upay-bangla": "gout-uric-acid-flare-up-prevention-management-guide",
  "gout-flare-up-treatment-feni": "gout-uric-acid-flare-up-prevention-management-guide",
  "serum-uric-acid-test-cost-feni": "gout-uric-acid-flare-up-prevention-management-guide",
  "colchicine-dose-gout-bangladesh": "gout-uric-acid-flare-up-prevention-management-guide",
  "pcos-weight-loss-diet-bangladesh": "pcos-insulin-resistance-weight-loss-diet-guide",
  "pcos-hole-ojon-komanor-upay": "pcos-insulin-resistance-weight-loss-diet-guide",
  "pcos-insulin-resistance-treatment-feni": "pcos-insulin-resistance-weight-loss-diet-guide",
  "pcos-diet-chart-bangla": "pcos-insulin-resistance-weight-loss-diet-guide",
  "myo-inositol-pcos-bangladesh": "pcos-insulin-resistance-weight-loss-diet-guide",
  "pcos-hormone-test-discount-feni": "pcos-insulin-resistance-weight-loss-diet-guide",
  "endometriosis-treatment-bangladesh": "endometriosis-adenomyosis-pelvic-pain-treatment-guide",
  "adenomyosis-symptoms-bangla": "endometriosis-adenomyosis-pelvic-pain-treatment-guide",
  "masiker-tibro-pet-byatha": "endometriosis-adenomyosis-pelvic-pain-treatment-guide",
  "chocolate-cyst-treatment-feni": "endometriosis-adenomyosis-pelvic-pain-treatment-guide",
  "endometriosis-laparoscopy-cost-feni": "endometriosis-adenomyosis-pelvic-pain-treatment-guide",
  "severe-dysmenorrhea-treatment-bangla": "endometriosis-adenomyosis-pelvic-pain-treatment-guide",
  "rheumatoid-vs-osteoarthritis-bangla": "rheumatoid-arthritis-vs-osteoarthritis-symptoms-guide",
  "rheumatoid-arthritis-treatment-bangladesh": "rheumatoid-arthritis-vs-osteoarthritis-symptoms-guide",
  "osteoarthritis-vs-rheumatoid-feni": "rheumatoid-arthritis-vs-osteoarthritis-symptoms-guide",
  "ra-test-cost-in-feni": "rheumatoid-arthritis-vs-osteoarthritis-symptoms-guide",
  "anti-ccp-test-discount-feni": "rheumatoid-arthritis-vs-osteoarthritis-symptoms-guide",
  "morning-stiffness-joint-pain-bangla": "rheumatoid-arthritis-vs-osteoarthritis-symptoms-guide",
  "stroke-paralysis-treatment-bangladesh": "post-stroke-rehabilitation-paralysis-recovery-guide",
  "stroke-physiotherapy-cost-feni": "post-stroke-rehabilitation-paralysis-recovery-guide",
  "mukher-baka-thik-korar-upay": "post-stroke-rehabilitation-paralysis-recovery-guide",
  "post-stroke-rehabilitation-feni": "post-stroke-rehabilitation-paralysis-recovery-guide",
  "paralysis-physiotherapy-home-service-feni": "post-stroke-rehabilitation-paralysis-recovery-guide",
  "stroke-bed-sore-prevention-bangla": "post-stroke-rehabilitation-paralysis-recovery-guide",
  "heart-failure-treatment-bangladesh": "heart-failure-early-warning-signs-survival-guide",
  "heart-durbol-howar-lokkhon": "heart-failure-early-warning-signs-survival-guide",
  "orthopnea-shashkosto-feni": "heart-failure-early-warning-signs-survival-guide",
  "ejection-fraction-komanor-upay": "heart-failure-early-warning-signs-survival-guide",
  "heart-failure-echo-test-feni": "heart-failure-early-warning-signs-survival-guide",
  "nt-probnp-test-cost-feni": "heart-failure-early-warning-signs-survival-guide",
  "chronic-pancreatitis-treatment-bangladesh": "chronic-pancreatitis-digestive-enzyme-care-guide",
  "pancreas-somossar-lokkhon": "chronic-pancreatitis-digestive-enzyme-care-guide",
  "pancreatitis-diet-chart-bangla": "chronic-pancreatitis-digestive-enzyme-care-guide",
  "digestive-enzyme-khewar-niyom": "chronic-pancreatitis-digestive-enzyme-care-guide",
  "steatorrhea-oil-stool-bangla": "chronic-pancreatitis-digestive-enzyme-care-guide",
  "pancreatitis-test-cost-feni": "chronic-pancreatitis-digestive-enzyme-care-guide",
  "hypothyroidism-weight-gain-bangladesh": "hypothyroidism-fatigue-weight-gain-solution-guide",
  "thyroid-ojon-briddhi-komanor-upay": "hypothyroidism-fatigue-weight-gain-solution-guide",
  "thyroxine-khewar-sothik-niyom": "hypothyroidism-fatigue-weight-gain-solution-guide",
  "hypothyroidism-fatigue-treatment-feni": "hypothyroidism-fatigue-weight-gain-solution-guide",
  "tsh-high-symptoms-treatment-bangla": "hypothyroidism-fatigue-weight-gain-solution-guide",
  "thyroid-profile-test-discount-feni": "hypothyroidism-fatigue-weight-gain-solution-guide",
  "cbc-report-interpretation-bangladesh": "complete-blood-count-cbc-report-parameters-guide",
  "cbc-test-report-bangla": "complete-blood-count-cbc-report-parameters-guide",
  "hemoglobin-normal-range-bangla": "complete-blood-count-cbc-report-parameters-guide",
  "platelet-count-komle-ki-hoy": "complete-blood-count-cbc-report-parameters-guide",
  "wbc-count-high-symptoms-bangla": "complete-blood-count-cbc-report-parameters-guide",
  "cbc-test-cost-feni": "complete-blood-count-cbc-report-parameters-guide",
  "urine-rme-report-interpretation-bangla": "urine-routine-culture-report-interpretation-guide",
  "urine-culture-sensitivity-test-feni": "urine-routine-culture-report-interpretation-guide",
  "pus-cells-in-urine-normal-range-bangla": "urine-routine-culture-report-interpretation-guide",
  "uti-test-report-bangla": "urine-routine-culture-report-interpretation-guide",
  "urine-test-cost-in-feni": "urine-routine-culture-report-interpretation-guide",
  "lipid-profile-report-interpretation-bangla": "lipid-profile-hdl-ldl-triglyceride-report-guide",
  "cholesterol-test-normal-range-bangla": "lipid-profile-hdl-ldl-triglyceride-report-guide",
  "hdl-ldl-normal-range-bangladesh": "lipid-profile-hdl-ldl-triglyceride-report-guide",
  "triglyceride-high-symptoms-treatment-bangla": "lipid-profile-hdl-ldl-triglyceride-report-guide",
  "lipid-profile-test-cost-feni": "lipid-profile-hdl-ldl-triglyceride-report-guide",
  "creatinine-normal-range-bangla": "kidney-function-test-creatinine-egfr-urea-report-guide",
  "kft-test-report-bangla": "kidney-function-test-creatinine-egfr-urea-report-guide",
  "kidney-test-report-bangladesh": "kidney-function-test-creatinine-egfr-urea-report-guide",
  "egfr-normal-range-bangla": "kidney-function-test-creatinine-egfr-urea-report-guide",
  "kidney-function-test-cost-feni": "kidney-function-test-creatinine-egfr-urea-report-guide",
  "sgpt-normal-range-bangla": "liver-function-test-lft-sgpt-sgot-bilirubin-report-guide",
  "lft-test-report-bangla": "liver-function-test-lft-sgpt-sgot-bilirubin-report-guide",
  "liver-test-report-bangladesh": "liver-function-test-lft-sgpt-sgot-bilirubin-report-guide",
  "liver-function-test-cost-feni": "liver-function-test-lft-sgpt-sgot-bilirubin-report-guide",
  "hba1c-normal-range-bangla": "hba1c-three-month-diabetes-report-ranges-guide",
  "hba1c-test-report-bangladesh": "hba1c-three-month-diabetes-report-ranges-guide",
  "hba1c-chart-bangla": "hba1c-three-month-diabetes-report-ranges-guide",
  "3-month-diabetes-test-feni": "hba1c-three-month-diabetes-report-ranges-guide",
  "hba1c-test-cost-feni": "hba1c-three-month-diabetes-report-ranges-guide",
  "tsh-normal-range-bangla": "thyroid-panel-tsh-ft3-ft4-anti-tpo-report-guide",
  "thyroid-test-report-bangladesh": "thyroid-panel-tsh-ft3-ft4-anti-tpo-report-guide",
  "ft4-high-symptoms-treatment-bangla": "thyroid-panel-tsh-ft3-ft4-anti-tpo-report-guide",
  "thyroid-panel-test-feni": "thyroid-panel-tsh-ft3-ft4-anti-tpo-report-guide",
  "thyroid-panel-report-cost-feni": "thyroid-panel-tsh-ft3-ft4-anti-tpo-report-guide",
  "electrolytes-test-report-bangla": "serum-electrolytes-sodium-potassium-report-guide",
  "sodium-potassium-normal-range-bangla": "serum-electrolytes-sodium-potassium-report-guide",
  "hyponatremia-symptoms-treatment-bangla": "serum-electrolytes-sodium-potassium-report-guide",
  "hyperkalemia-symptoms-treatment-bangla": "serum-electrolytes-sodium-potassium-report-guide",
  "electrolytes-test-cost-feni": "serum-electrolytes-sodium-potassium-report-guide",
  "vitamin-d-test-report-bangla": "vitamin-d3-vitamin-b12-deficiency-test-report-guide",
  "vitamin-b12-normal-range-bangla": "vitamin-d3-vitamin-b12-deficiency-test-report-guide",
  "vitamin-d3-deficiency-treatment-bangla": "vitamin-d3-vitamin-b12-deficiency-test-report-guide",
  "vitamin-b12-deficiency-symptoms-bangla": "vitamin-d3-vitamin-b12-deficiency-test-report-guide",
  "vitamin-d-b12-test-cost-feni": "vitamin-d3-vitamin-b12-deficiency-test-report-guide",
  "uric-acid-test-report-bangla": "serum-uric-acid-test-report-danger-levels-guide",
  "uric-acid-normal-range-bangla": "serum-uric-acid-test-report-danger-levels-guide",
  "hyperuricemia-danger-levels-bangla": "serum-uric-acid-test-report-danger-levels-guide",
  "uric-acid-kidney-stone-symptoms-bangla": "serum-uric-acid-test-report-danger-levels-guide",
  "uric-acid-test-cost-feni": "serum-uric-acid-test-report-danger-levels-guide",
  "semen-analysis-test-report-bangla": "semen-analysis-sperm-count-motility-report-guide",
  "sperm-count-normal-range-bangla": "semen-analysis-sperm-count-motility-report-guide",
  "sperm-motility-normal-range-bangla": "semen-analysis-sperm-count-motility-report-guide",
  "azoospermia-treatment-bangla": "semen-analysis-sperm-count-motility-report-guide",
  "semen-analysis-cost-feni": "semen-analysis-sperm-count-motility-report-guide",
  "pap-smear-test-report-bangla": "pap-smear-hpv-cervical-screening-report-guide",
  "cervical-cancer-test-bangladesh": "pap-smear-hpv-cervical-screening-report-guide",
  "hpv-dna-test-cost-bangla": "pap-smear-hpv-cervical-screening-report-guide",
  "pap-smear-cost-feni": "pap-smear-hpv-cervical-screening-report-guide",
  "stool-test-report-bangla": "stool-routine-occult-blood-test-report-guide",
  "stool-re-normal-range-bangla": "stool-routine-occult-blood-test-report-guide",
  "fobt-test-report-bangladesh": "stool-routine-occult-blood-test-report-guide",
  "occult-blood-positive-meaning-bangla": "stool-routine-occult-blood-test-report-guide",
  "stool-test-cost-feni": "stool-routine-occult-blood-test-report-guide",
  "pt-inr-test-report-bangla": "coagulation-profile-pt-inr-aptt-report-guide",
  "coagulation-profile-test-feni": "coagulation-profile-pt-inr-aptt-report-guide",
  "dengue-test-report-bangla": "dengue-ns1-igm-igg-platelet-curve-report-guide",
  "dengue-ns1-test-cost-feni": "dengue-ns1-igm-igg-platelet-curve-report-guide",
  "whole-abdomen-usg-preparation-bangla": "whole-abdomen-ultrasound-usg-fasting-preparation-guide",
  "ultrasound-fasting-bladder-rules-feni": "whole-abdomen-ultrasound-usg-fasting-preparation-guide",
  "ct-scan-vs-mri-differences-bangla": "ct-scan-vs-mri-scan-differences-safety-guide",
  "ct-scan-mri-cost-safety-feni": "ct-scan-vs-mri-scan-differences-safety-guide",
  "hrct-chest-scan-bangla": "chest-hrct-scan-lung-infection-guide",
  "hrct-chest-cost-feni": "chest-hrct-scan-lung-infection-guide",
  "brain-mri-mra-scan-bangla": "brain-mri-mra-scan-headache-stroke-guide",
  "brain-mri-cost-in-feni": "brain-mri-mra-scan-headache-stroke-guide",
  "brain-mra-test-bangla": "brain-mri-mra-scan-headache-stroke-guide",
  "digital-xray-cost-feni": "digital-xray-vs-opg-dental-xray-guide",
  "opg-dental-xray-bangla": "digital-xray-vs-opg-dental-xray-guide",
  "opg-xray-cost-in-feni": "digital-xray-vs-opg-dental-xray-guide",
  "color-doppler-ultrasound-bangla": "color-doppler-ultrasound-dvt-varicose-veins-guide",
  "dvt-varicose-veins-doppler-feni": "color-doppler-ultrasound-dvt-varicose-veins-guide",
  "lower-limb-doppler-test-cost": "color-doppler-ultrasound-dvt-varicose-veins-guide",
  "dexa-scan-bone-density-bangla": "dexa-scan-bone-mineral-density-osteoporosis-guide", "bone-mineral-density-test-feni": "dexa-scan-bone-mineral-density-osteoporosis-guide", "osteoporosis-t-score-bangla": "dexa-scan-bone-mineral-density-osteoporosis-guide",
  "endoscopy-colonoscopy-painless-bangla": "endoscopy-vs-colonoscopy-painless-sedation-guide", "painless-endoscopy-cost-feni": "endoscopy-vs-colonoscopy-painless-sedation-guide",
  "echo-vs-ett-test-bangla": "echocardiography-echo-vs-ett-heart-test-guide", "heart-block-treadmill-test-feni": "echocardiography-echo-vs-ett-heart-test-guide",
  "mammography-test-cost-bangla": "mammography-breast-ultrasound-lump-screening-guide", "breast-ultrasound-feni-bangla": "mammography-breast-ultrasound-lump-screening-guide",
  "first-month-pregnancy-symptoms": "first-month-pregnancy-symptoms-precautions-guide", "gorvodharon-prothom-mash-lokkhon": "first-month-pregnancy-symptoms-precautions-guide", "first-month-pregnancy-precautions": "first-month-pregnancy-symptoms-precautions-guide",
  "gestational-diabetes-meal-plan-bangla": "gestational-diabetes-gdm-meal-plan-control-guide", "gorvokalin-diabetes-khabar-talika": "gestational-diabetes-gdm-meal-plan-control-guide", "ogtt-test-normal-range-bangla": "gestational-diabetes-gdm-meal-plan-control-guide", "gdm-blood-sugar-target-feni": "gestational-diabetes-gdm-meal-plan-control-guide",
  "preeclampsia-symptoms-bangla": "pregnancy-high-blood-pressure-preeclampsia-warning-guide", "gorvokalin-high-pressure-lokkhon": "pregnancy-high-blood-pressure-preeclampsia-warning-guide", "preeclampsia-danger-signs-feni": "pregnancy-high-blood-pressure-preeclampsia-warning-guide",
  "morning-sickness-remedies-bangla": "severe-morning-sickness-hyperemesis-remedies-guide", "hyperemesis-gravidarum-treatment-feni": "severe-morning-sickness-hyperemesis-remedies-guide",
  "low-amniotic-fluid-treatment-bangla": "low-amniotic-fluid-oligohydramnios-treatment-guide", "oligohydramnios-afi-treatment-feni": "low-amniotic-fluid-oligohydramnios-treatment-guide",
  "normal-delivery-exercises-bangla": "normal-delivery-exercises-perineal-massage-guide", "perineal-massage-technique-feni": "normal-delivery-exercises-perineal-massage-guide",
  "postpartum-depression-bangla": "postpartum-depression-baby-blues-recovery-guide", "baby-blues-recovery-feni": "postpartum-depression-baby-blues-recovery-guide",
  "breastfeeding-latch-technique-bangla": "breastfeeding-latch-low-milk-supply-solution-guide", "low-breast-milk-supply-feni": "breastfeeding-latch-low-milk-supply-solution-guide",
  "neonatal-jaundice-bangla": "neonatal-jaundice-phototherapy-home-care-guide", "newborn-jaundice-phototherapy-feni": "neonatal-jaundice-phototherapy-home-care-guide",
  "infant-colic-gas-relief-bangla": "infant-colic-gas-crying-relief-tips-guide", "baby-colic-crying-feni": "infant-colic-gas-crying-relief-tips-guide",
  "irregular-periods-unmarried-girls-bangla": "irregular-periods-unmarried-girls-hormonal-guide", "teenage-irregular-period-feni": "irregular-periods-unmarried-girls-hormonal-guide",
  "white-discharge-infection-bangla": "white-discharge-leukorrhea-vs-infection-guide", "leukorrhea-treatment-feni": "white-discharge-leukorrhea-vs-infection-guide",
  "menopause-symptoms-hot-flashes-bangla": "menopause-symptoms-hot-flashes-bone-health-guide", "menopause-bone-loss-feni": "menopause-symptoms-hot-flashes-bone-health-guide",
  "hpv-vaccine-cervical-cancer-bangla": "hpv-vaccine-cervical-cancer-schedule-cost-bangladesh-guide", "hpv-tika-khoroch-feni": "hpv-vaccine-cervical-cancer-schedule-cost-bangladesh-guide",
  "iron-deficiency-anemia-women-bangla": "iron-deficiency-anemia-women-hemoglobin-boost-guide", "hemoglobin-khoroch-feni": "iron-deficiency-anemia-women-hemoglobin-boost-guide", "newborn-baby-care-bangla": "newborn-baby-care-first-28-days-danger-signs-guide", "nobojatok-bipodchinho-feni": "newborn-baby-care-first-28-days-danger-signs-guide",
  "baby-fever-management-bangla": "baby-fever-management-febrile-seizure-safety-guide", "febrile-seizure-first-aid-feni": "baby-fever-management-febrile-seizure-safety-guide", "baby-paracetamol-dose-feni": "baby-fever-management-febrile-seizure-safety-guide",
  "child-diarrhea-ors-bangla": "child-diarrhea-dehydration-ors-hydration-guide", "baby-diarrhea-ors-dose-feni": "child-diarrhea-dehydration-ors-hydration-guide", "child-zinc-syrup-dose-feni": "child-diarrhea-dehydration-ors-hydration-guide",
  "baby-weight-gain-food-chart-bangla": "baby-weight-gain-food-chart-6-to-24-months-guide", "baby-food-chart-feni": "baby-weight-gain-food-chart-6-to-24-months-guide", "baby-khichuri-recipe-feni": "baby-weight-gain-food-chart-6-to-24-months-guide",
  "child-pneumonia-bangla": "child-pneumonia-respiratory-distress-warning-guide", "baby-fast-breathing-feni": "child-pneumonia-respiratory-distress-warning-guide", "child-nebulizer-feni": "child-pneumonia-respiratory-distress-warning-guide",
  "bangladesh-child-vaccine-chart": "bangladesh-child-epi-vaccine-schedule-guide", "child-epi-schedule-bangla": "bangladesh-child-epi-vaccine-schedule-guide", "optional-vaccines-bangladesh-feni": "bangladesh-child-epi-vaccine-schedule-guide",
  "child-constipation-relief-bangla": "child-constipation-hard-stool-relief-guide", "baby-hard-stool-relief-feni": "child-constipation-hard-stool-relief-guide", "child-lactulose-syrup-feni": "child-constipation-hard-stool-relief-guide",
  "picky-eater-toddler-bangla": "picky-eater-toddler-nutrition-appetite-boost-guide", "baby-loss-of-appetite-feni": "picky-eater-toddler-nutrition-appetite-boost-guide", "child-appetite-syrup-feni": "picky-eater-toddler-nutrition-appetite-boost-guide",
  "worm-infection-kids-bangla": "worm-infection-deworming-medicines-children-guide", "baby-deworming-dose-feni": "worm-infection-deworming-medicines-children-guide", "albendazole-syrup-feni": "worm-infection-deworming-medicines-children-guide",
  "child-ear-infection-bangla": "child-ear-infection-pain-discharge-prevention-guide", "baby-ear-pain-drops-feni": "child-ear-infection-pain-discharge-prevention-guide", "child-ear-discharge-feni": "child-ear-infection-pain-discharge-prevention-guide",
  "weight-loss-diet-chart-bangla": "weight-loss-diet-chart-bangladeshi-food-guide", "ojon-komanor-diet-chart-feni": "weight-loss-diet-chart-bangladeshi-food-guide", "1500-calorie-meal-plan-bangla": "weight-loss-diet-chart-bangladeshi-food-guide",
  "intermittent-fasting-bangla": "intermittent-fasting-bangladeshi-diet-weight-loss-guide", "16-8-fasting-bangla": "intermittent-fasting-bangladeshi-diet-weight-loss-guide", "intermittent-fasting-feni": "intermittent-fasting-bangladeshi-diet-weight-loss-guide",
  "keto-diet-chart-bangla": "keto-diet-chart-bangladesh-food-benefits-risks-guide", "keto-diet-benefits-risks-feni": "keto-diet-chart-bangladesh-food-benefits-risks-guide", "keto-meal-plan-bangla": "keto-diet-chart-bangladesh-food-benefits-risks-guide", "hypothyroidism-diet-chart-bangla": "hypothyroidism-diet-chart-foods-to-eat-avoid-guide", "thyroid-khabar-talika-feni": "hypothyroidism-diet-chart-foods-to-eat-avoid-guide", "thyroid-foods-to-avoid-bangla": "hypothyroidism-diet-chart-foods-to-eat-avoid-guide",
  "dialysis-patient-nutrition-bangla": "dialysis-patient-nutrition-fluid-management-guide", "dialysis-fluid-calculation-feni": "dialysis-patient-nutrition-fluid-management-guide", "dialysis-diet-chart-bangla": "dialysis-patient-nutrition-fluid-management-guide", "calcium-rich-foods-bangla": "calcium-vitamin-d-deficiency-bone-joint-health-guide", "vitamin-d-deficiency-diet-feni": "calcium-vitamin-d-deficiency-bone-joint-health-guide", "bone-health-diet-bangla": "calcium-vitamin-d-deficiency-bone-joint-health-guide", "cardiac-diet-chart-bangla": "cardiac-diet-chart-heart-block-stent-patients-guide", "heart-patient-diet-feni": "cardiac-diet-chart-heart-block-stent-patients-guide", "post-stent-diet-bangla": "cardiac-diet-chart-heart-block-stent-patients-guide", "dengue-patient-diet-bangla": "dengue-patient-nutrition-platelet-boost-diet-guide", "platelet-boost-food-feni": "dengue-patient-nutrition-platelet-boost-diet-guide", "dengue-hydration-diet-bangla": "dengue-patient-nutrition-platelet-boost-diet-guide", "elderly-high-protein-diet-bangla": "high-protein-diet-elderly-muscle-weakness-guide", "sarcopenia-diet-feni": "high-protein-diet-elderly-muscle-weakness-guide", "senior-nutrition-diet-bangla": "high-protein-diet-elderly-muscle-weakness-guide", "peptic-ulcer-diet-bangla": "gastric-ulcer-acid-reflux-healing-diet-guide", "gastric-ulcer-foods-feni": "gastric-ulcer-acid-reflux-healing-diet-guide", "acid-reflux-diet-chart-bangla": "gastric-ulcer-acid-reflux-healing-diet-guide", "pcos-low-gi-diet-bangla": "pcos-low-gi-diet-hormone-balance-meal-guide", "low-gi-foods-pcos-feni": "pcos-low-gi-diet-hormone-balance-meal-guide", "pcos-hormone-balance-diet-bangla": "pcos-low-gi-diet-hormone-balance-meal-guide", "gallbladder-stone-surgery-bangla": "gallbladder-stone-laparoscopic-vs-open-surgery-guide", "laparoscopic-cholecystectomy-feni": "gallbladder-stone-laparoscopic-vs-open-surgery-guide", "pittotholi-pathor-operation-feni": "gallbladder-stone-laparoscopic-vs-open-surgery-guide",
  "feni-emergency-diagnostic": "feni-emergency-services-guide", "feni-cataract-eye-surgery-cost-guide": "feni-cataract-phaco-eye-surgery-cost-guide", "feni-24-hour-pharmacy": "24-hour-pharmacy-in-feni", "24-hours-pharmacy-in-feni": "24-hour-pharmacy-in-feni", "pregnancy-trimester-care": "pregnancy-trimester-care-guide", "gorvokalin-trimester-care": "pregnancy-trimester-care-guide", "trimester-care-in-feni": "pregnancy-trimester-care-guide", "pregnancy-week-by-week": "pregnancy-week-by-week-development-guide", "gorvokalin-shoptaho-britto": "pregnancy-week-by-week-development-guide", "fetal-development-week-by-week": "pregnancy-week-by-week-development-guide", "kidney-stone-laser-surgery-bangla": "kidney-stone-laser-treatment-rirs-pcnl-eswl-guide", "rirs-surgery-cost-feni": "kidney-stone-laser-treatment-rirs-pcnl-eswl-guide", "kidney-pathor-laser-feni": "kidney-stone-laser-treatment-rirs-pcnl-eswl-guide", "appendix-laparoscopic-surgery-bangla": "appendix-laparoscopic-appendectomy-recovery-guide", "laparoscopic-appendectomy-feni": "appendix-laparoscopic-appendectomy-recovery-guide", "appendix-operation-cost-feni": "appendix-laparoscopic-appendectomy-recovery-guide", "hernia-surgery-cost-bangla": "hernia-surgery-mesh-repair-laparoscopy-guide", "laparoscopic-hernia-mesh-feni": "hernia-surgery-mesh-repair-laparoscopy-guide", "inguinal-hernia-cost-feni": "hernia-surgery-mesh-repair-laparoscopy-guide", "piles-laser-surgery-bangla": "piles-fissure-fistula-laser-vs-open-surgery-guide", "fistula-filac-laser-feni": "piles-fissure-fistula-laser-vs-open-surgery-guide", "piles-operation-cost-feni": "piles-fissure-fistula-laser-vs-open-surgery-guide", "cataract-phaco-surgery-bangla": "cataract-eye-surgery-phaco-iol-lens-types-guide", "phaco-surgery-lens-cost-feni": "cataract-eye-surgery-phaco-iol-lens-types-guide", "chani-operation-lens-feni": "cataract-eye-surgery-phaco-iol-lens-types-guide", "knee-replacement-surgery-bangla": "knee-replacement-surgery-tkr-indications-recovery-guide", "tkr-surgery-cost-feni": "knee-replacement-surgery-tkr-indications-recovery-guide", "knee-joint-replacement-feni": "knee-replacement-surgery-tkr-indications-recovery-guide", "tonsil-surgery-bangla": "tonsil-surgery-tonsillectomy-adult-child-guide", "tonsillectomy-cost-feni": "tonsil-surgery-tonsillectomy-adult-child-guide", "tonsil-operation-feni": "tonsil-surgery-tonsillectomy-adult-child-guide", "cesarean-wound-care-bangla": "cesarean-section-c-section-wound-care-recovery-guide", "c-section-recovery-feni": "cesarean-section-c-section-wound-care-recovery-guide", "cesarean-belt-care-feni": "cesarean-section-c-section-wound-care-recovery-guide", "angiogram-cost-bangla": "coronary-angiogram-angioplasty-heart-stent-guide", "heart-stent-cost-feni": "coronary-angiogram-angioplasty-heart-stent-guide", "angiogram-hospital-feni": "coronary-angiogram-angioplasty-heart-stent-guide",
};

export function getAllBlogPosts(): BlogPost[] {
  return BLOG_POSTS;
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  const normalized = decodeURIComponent(slug).toLowerCase().trim();
  const canonical = BLOG_SLUG_ALIASES[normalized] || normalized;
  return BLOG_POSTS.find((post) => post.slug.toLowerCase() === canonical);
}

export function getRelatedBlogPosts(currentSlug: string, limit = 3): BlogPost[] {
  const current = getBlogPostBySlug(currentSlug);
  if (!current) return [];

  // If curated relatedSlugs exist, prioritize them
  if (current.relatedSlugs && current.relatedSlugs.length > 0) {
    const curated = current.relatedSlugs
      .map((slug) => getBlogPostBySlug(slug))
      .filter((post): post is BlogPost => !!post && post.slug !== current.slug);

    if (curated.length >= limit) {
      return curated.slice(0, limit);
    }

    const remaining = BLOG_POSTS.filter(
      (post) => post.slug !== current.slug && !curated.some((c) => c.slug === post.slug)
    );
    return [...curated, ...remaining].slice(0, limit);
  }

  return BLOG_POSTS.filter((post) => post.slug !== current.slug).slice(0, limit);
}
