import type { NextRedirectList } from "./redirectRules";

/**
 * Static 308 redirects for pruned duplicate blog WebP images.
 * Guarantees zero 404s for historical Google image search hits, external crawler bookmarks,
 * or social shares while consolidating image assets to canonical filenames.
 */
export const BLOG_IMAGE_REDIRECTS_MAP: Record<string, string> = {
  "best-pharmacies-feni.webp": "24-hour-pharmacy-in-feni.webp",
  "best-10-hospitals-feni.webp": "best-10-hospitals-in-feni.webp",
  "best-cardiologists-feni.webp": "best-cardiologists-in-feni.webp",
  "best-child-specialists-feni.webp": "best-child-specialists-in-feni.webp",
  "best-dental-clinics-feni.webp": "best-dental-clinics-in-feni.webp",
  "best-diabetes-doctors-feni.webp": "best-diabetes-doctors-in-feni.webp",
  "best-diagnostic-centers-feni.webp": "best-diagnostic-centers-in-feni.webp",
  "best-doctors-feni.webp": "best-doctors-in-feni.webp",
  "best-ent-doctors-feni.webp": "best-ent-doctors-in-feni.webp",
  "best-eye-specialists-feni.webp": "best-eye-specialists-in-feni.webp",
  "best-gynecologists-feni.webp": "best-gynecologists-in-feni.webp",
  "best-kidney-doctors-feni.webp": "best-kidney-doctors-in-feni.webp",
  "best-medicine-doctors-feni.webp": "best-medicine-doctor-in-feni.webp",
  "best-neurologists-feni.webp": "best-neurologists-in-feni.webp",
  "best-orthopedic-doctors-feni.webp": "best-orthopedic-doctors-in-feni.webp",
  "best-physiotherapy-feni.webp": "best-physiotherapy-centers-in-feni.webp",
  "best-psychiatrists-feni.webp": "best-psychiatrists-in-feni.webp",
  "best-skin-specialists-feni.webp": "best-skin-specialists-in-feni.webp",
  "best-surgeons-feni.webp": "best-surgeons-in-feni.webp",
  "feni-laparoscopic-gallstone-hernia.webp": "chronic-pancreatitis-digestive-enzyme-care-guide.webp",
  "semen-analysis-guide.webp": "coagulation-profile-pt-inr-aptt-report-guide.webp",
  "urine-re-culture-test-guide.webp": "coagulation-profile-pt-inr-aptt-report-guide.webp",
  "feni-ct-scan-mri-price-guide.webp": "ct-scan-vs-mri-scan-differences-safety-guide.webp",
  "daganbhuiyan-chagalnaiya-sonagazi-healthcare.webp": "daganbhuiyan-chagalnaiya-sonagazi-healthcare-guide.webp",
  "echocardiogram-ecg-heart-test-guide.webp": "echocardiogram-echo-ecg-heart-test-cost-guide.webp",
  "eeg-brain-test-guide.webp": "eeg-electroencephalogram-test-cost-bangladesh-guide.webp",
  "feni-ambulance-oxygen-service.webp": "feni-ambulance-and-oxygen-service-guide.webp",
  "feni-blood-bank-donors.webp": "feni-blood-bank-and-donors-guide.webp",
  "feni-burn-injury-emergency-first-aid.webp": "feni-burn-injury-emergency-first-aid-hospital-guide.webp",
  "feni-mental-health-counseling.webp": "feni-depression-anxiety-mental-health-counseling-guide.webp",
  "feni-dialysis-guide.webp": "feni-dialysis-kidney-hemodialysis-guide.webp",
  "feni-full-body-health-checkup-packages.webp": "full-body-health-checkup-packages-in-feni.webp",
  "feni-icu-ccu-nicu-bed-charges.webp": "feni-icu-ccu-nicu-bed-charges-and-facilities-guide.webp",
  "feni-kidney-stone-laser-urology.webp": "kidney-stone-laser-treatment-and-urology-guide-feni.webp",
  "feni-medical-test-prices.webp": "feni-medical-test-price-list.webp",
  "feni-normal-delivery-cesarean-cost.webp": "feni-normal-delivery-and-cesarean-cost-guide.webp",
  "feni-pregnancy-ultrasound-4d-anomaly-scan.webp": "pregnancy-ultrasonography-4d-anomaly-scan-in-feni.webp",
  "laser-piles-fissure-fistula-feni.webp": "laser-piles-fissure-fistula-treatment-cost-in-feni.webp",
  "liver-function-test-guide.webp": "liver-cirrhosis-causes-ascites-prevention-guide.webp",
  "parshuram-fulgazi-healthcare.webp": "parshuram-fulgazi-healthcare-guide.webp",
};

export const blogImageStaticRedirects: NextRedirectList = Object.entries(
  BLOG_IMAGE_REDIRECTS_MAP
).map(([legacy, canonical]) => ({
  source: `/images/blog/${legacy}`,
  destination: `/images/blog/${canonical}`,
  permanent: true,
}));
