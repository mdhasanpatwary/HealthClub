/**
 * Central dictionary mapping legacy, review partner variants, and alternative slugs
 * to their verified canonical partner slugs in Health Club database.
 */
export const KNOWN_PARTNER_ALIASES: Record<string, string> = {
  // Pacific Health Care
  "pacific-health-care": "pacific-health-care-centre",
  "pacific-health-care-feni": "pacific-health-care-centre",
  "pacific-health-care-center": "pacific-health-care-centre",
  "প্যাসিফিক-হেলথ-কেয়ার-সেন্টার": "pacific-health-care-centre",

  // Life Care
  "life-care-diagnostic": "life-care-diagnostic-center",
  "life-care-diagnostic-feni": "life-care-diagnostic-center",
  "life-care-diagnostic-center-feni": "life-care-diagnostic-center",
  "লাইফ-কেয়ার-ডায়াগনস্টিক-সেন্টার": "life-care-diagnostic-center",

  // Imperial Neurocare
  "imperial-neurocare": "imperial-neurocare-diagnostic-center",
  "imperial-neurocare-feni": "imperial-neurocare-diagnostic-center",
  "ইম্পেরিয়াল-নিউরোকেয়ার-অ্যান্ড-ডায়াগনস্টিক-সেন্টার": "imperial-neurocare-diagnostic-center",

  // Feni Max
  "feni-max-diagnostic": "feni-max-diagnostic-centre",
  "feni-max-diagnostic-center": "feni-max-diagnostic-centre",
  "ফেনি-ম্যাক্স-ডায়াগনস্টিক-সেন্টার": "feni-max-diagnostic-centre",

  // Al-Aqsa
  "al-aqsa-hospital": "al-aqsa-hospital-ltd-feni",
  "al-aqsa-hospital-feni": "al-aqsa-hospital-ltd-feni",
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
  "niramoy-diagnostic-and-consultation-center": "niramoy-diagnostic-and-consultation-center",
  "niramoy-diagnostic-consultation-center": "niramoy-diagnostic-and-consultation-center",
  "নিরাময়-ডায়াগনস্টিক-এন্ড-কনসালটেশন-সেন্টার": "niramoy-diagnostic-and-consultation-center",
  "নিরাময়-ডায়াগনস্টিক-এন্ড-কনসালটেশন-সেন্টার": "niramoy-diagnostic-and-consultation-center",

  // Dhaka Pharmacy
  "dhaka-pharmacy": "dhaka-pharmacy",
  "ঢাকা-ফার্মেসি": "dhaka-pharmacy",

  // Mojumder Dental (all spelling variants routed to canonical)
  "mojumder-dental-clinic": "mojumder-dental-clinic",
  "mojumdar-dental-clinic": "mojumder-dental-clinic",
  "mozumder-dental-clinic": "mojumder-dental-clinic",
  "mazumder-dental-clinic": "mojumder-dental-clinic",
  "majumder-dental-clinic": "mojumder-dental-clinic",
  "mozumdar-dental-clinic": "mojumder-dental-clinic",
  "majumdar-dental-clinic": "mojumder-dental-clinic",
  "মজুমদার-ডেন্টাল-ক্লিনিক": "mojumder-dental-clinic",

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
