/**
 * Central dictionary mapping legacy, review partner variants, and alternative slugs
 * to their verified canonical partner slugs in Health Club database.
 */
export const KNOWN_PARTNER_ALIASES: Record<string, string> = {
  // Pacific Health Care
  "pacific-health-care": "pacific-health-care-centre",
  "pacific-health-care-feni": "pacific-health-care-centre",
  "pacific-health-care-center": "pacific-health-care-centre",
  "pacific-healthcare-feni": "pacific-health-care-centre",
  "pacific-healthcare": "pacific-health-care-centre",
  "প্যাসিফিক-হেলথ-কেয়ার-সেন্টার": "pacific-health-care-centre",

  // Life Care
  "life-care-diagnostic": "life-care-diagnostic-center",
  "life-care-diagnostic-feni": "life-care-diagnostic-center",
  "life-care-diagnostic-center-feni": "life-care-diagnostic-center",
  "লাইফ-কেয়ার-ডায়াগনস্টিক-সেন্টার": "life-care-diagnostic-center",

  // Imperial Neurocare
  "imperial-neurocare": "imperial-neurocare-and-diagnostic-center",
  "imperial-neurocare-feni": "imperial-neurocare-and-diagnostic-center",
  "imperial-neurocare-diagnostic-center": "imperial-neurocare-and-diagnostic-center",
  "imperial-hospital-feni": "imperial-neurocare-and-diagnostic-center",
  "imperial-diagnostic-feni": "imperial-neurocare-and-diagnostic-center",
  "ইম্পেরিয়াল-নিউরোকেয়ার-অ্যান্ড-ডায়াগনস্টিক-সেন্টার": "imperial-neurocare-and-diagnostic-center",

  // Feni Max
  "feni-max": "feni-max-diagnostic-centre",
  "feni-max-diagnostic": "feni-max-diagnostic-centre",
  "feni-max-diagnostic-center": "feni-max-diagnostic-centre",
  "ফেনি-ম্যাক্স-ডায়াগনস্টিক-সেন্টার": "feni-max-diagnostic-centre",

  // Al-Aqsa
  "al-aqsa-hospital": "al-aqsa-hospital-ltd-feni",
  "al-aqsa-hospital-feni": "al-aqsa-hospital-ltd-feni",
  "al-aqsa-hospital-ltd": "al-aqsa-hospital-ltd-feni",
  "al-aqsa-hospital-ltd-feni": "al-aqsa-hospital-ltd-feni",
  "আল-আকসা-হাসপাতাল-লিঃ-ফেনী": "al-aqsa-hospital-ltd-feni",
  "আল-আকসা-হাসপাতাল-লি-ফেনী": "al-aqsa-hospital-ltd-feni",

  // Islamia Physiotherapy
  "islamia-physiotherapy": "islamia-physiotherapy-and-rehabilitation-center",
  "islamia-physiotherapy-center": "islamia-physiotherapy-and-rehabilitation-center",
  "islamia-physiotherapy-rehabilitation-center": "islamia-physiotherapy-and-rehabilitation-center",
  "islamia-physiotherapy-and-rehabilitation-center": "islamia-physiotherapy-and-rehabilitation-center",
  "ইসলামিয়া-ফিজিওথেরাপি-এন্ড-রিহ্যাবিলিটেশন-সেন্টার": "islamia-physiotherapy-and-rehabilitation-center",

  // Feni Care Hospital
  "feni-care": "feni-care-hospital",
  "feni-care-hospital": "feni-care-hospital",
  "ফেনী-কেয়ার-হসপিটাল": "feni-care-hospital",

  // Niramoy Diagnostic
  "niramoy-diagnostic": "niramoy-diagnostic-and-consultation-center",
  "niramoy-diagnostic-feni": "niramoy-diagnostic-and-consultation-center",
  "niramoy-diagnostic-and-consultation-center": "niramoy-diagnostic-and-consultation-center",
  "niramoy-diagnostic-consultation-center": "niramoy-diagnostic-and-consultation-center",
  "নিরাময়-ডায়াগনস্টিক-এন্ড-কনসালটেশন-সেন্টার": "niramoy-diagnostic-and-consultation-center",
  "নিরাময়-ডায়াগনস্টিক-এন্ড-কনসালটেশন-সেন্টার": "niramoy-diagnostic-and-consultation-center",

  // Dhaka Pharmacy & Lazz Pharma
  "dhaka-pharmacy": "dhaka-pharmacy",
  "ঢাকা-ফার্মেসি": "dhaka-pharmacy",
  "lazz-pharma": "dhaka-pharmacy",
  "লাজ-ফার্মা": "dhaka-pharmacy",
  "লাজ-ফার্মা-লিমিটেড": "dhaka-pharmacy",

  // DD Lab (Legacy redirect to central directory or medical center)
  "dd-lab": "feni-medical-center",
  "dd-lab-consultation": "feni-medical-center",
  "dd-lab-consultation-feni": "feni-medical-center",
  "ডিডি-ল্যাব": "feni-medical-center",

  // Mojumder Dental Care & Clinic (all spelling variants routed to canonical mazumder-dental-clinic)
  "mojumder-dental-clinic": "mazumder-dental-clinic",
  "mojumdar-dental-clinic": "mazumder-dental-clinic",
  "mozumder-dental-clinic": "mazumder-dental-clinic",
  "mazumder-dental-clinic": "mazumder-dental-clinic",
  "majumder-dental-clinic": "mazumder-dental-clinic",
  "mozumdar-dental-clinic": "mazumder-dental-clinic",
  "majumdar-dental-clinic": "mazumder-dental-clinic",
  "মজুমদার-ডেন্টাল-ক্লিনিক": "mazumder-dental-clinic",
  "mojumder-dental-care": "mazumder-dental-clinic",
  "mojumdar-dental-care": "mazumder-dental-clinic",
  "mozumder-dental-care": "mazumder-dental-clinic",
  "mazumder-dental-care": "mazumder-dental-clinic",
  "majumder-dental-care": "mazumder-dental-clinic",
  "mozumdar-dental-care": "mazumder-dental-clinic",
  "majumdar-dental-care": "mazumder-dental-clinic",
  "মজুমদার-ডেন্টাল-কেয়ার": "mazumder-dental-clinic",
  "মজুমদার-ডেন্টাল": "mazumder-dental-clinic",

  // Central Physiotherapy
  "central-physiotherapy": "central-physiotherapy-and-rehabilitation-center",
  "central-physiotherapy-and-rehabilitation-center": "central-physiotherapy-and-rehabilitation-center",
  "central-physiotherapy-and-rehabilitation-sentar": "central-physiotherapy-and-rehabilitation-center",
  "central-physiotherapy-rehabilitation-center": "central-physiotherapy-and-rehabilitation-center",
  "সেন্ট্রাল-ফিজিওথেরাপি-এন্ড-রিহ্যাবিলিটেশন-সেন্টার": "central-physiotherapy-and-rehabilitation-center",
};

/**
 * Resolves a requested partner slug to its canonical slug.
 * Returns the canonical slug if an alias exists, or null if already canonical or not found.
 */
export function resolveCanonicalPartnerSlug(rawSlug: string): string | null {
  if (!rawSlug) return null;

  let decoded = rawSlug;
  try {
    decoded = decodeURIComponent(rawSlug);
  } catch {
    // Keep raw
  }

  const normalizedDecoded = decoded.toLowerCase().trim();
  const normalizedRaw = rawSlug.toLowerCase().trim();

  const match =
    KNOWN_PARTNER_ALIASES[normalizedDecoded] ||
    KNOWN_PARTNER_ALIASES[normalizedRaw];

  if (match) {
    return match !== normalizedRaw && match !== normalizedDecoded ? match : null;
  }

  return null;
}
