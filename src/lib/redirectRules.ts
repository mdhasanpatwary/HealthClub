/**
 * Edge-level redirect configuration for Next.js.
 * Centralized to maintain next.config.ts well below the strict 500-line limit.
 */

import type { NextConfig } from "next";
import { blogStaticRedirects } from "./blogRedirectRules";
import { blogImageStaticRedirects } from "./blogImageRedirectRules";
import { KNOWN_PARTNER_ALIASES } from "../data/partnerSlugAliases";
import {
  DOCTOR_SLUG_ALIASES,
  DEPARTMENT_SLUG_ALIASES,
} from "../data/doctorSlugAliases";

export type NextRedirectList = Awaited<ReturnType<NonNullable<NextConfig["redirects"]>>>;

/**
 * Escapes path-to-regexp metacharacters inside static alias source paths
 * (e.g., parentheses in Bengali doctor slugs) so Next.js route compilation never throws.
 */
function escapeRedirectSourcePath(rawPath: string): string {
  return rawPath.replace(/[()?*+[\]]/g, "\\$&");
}

function buildAliasRedirects(
  aliasMap: Record<string, string>,
  basePrefix: string
): NextRedirectList {
  return Object.entries(aliasMap)
    .filter(([alias, target]) => alias !== target)
    .flatMap(([alias, target]) => {
      const cleanPrefix = basePrefix.endsWith("/")
        ? basePrefix.slice(0, -1)
        : basePrefix;
      const destination = target.startsWith("/")
        ? target
        : `${cleanPrefix}/${target}`;
      const rawSource = `${cleanPrefix}/${alias}`;
      const list: NextRedirectList = [
        {
          source: escapeRedirectSourcePath(rawSource),
          destination,
          permanent: true,
        },
      ];
      const encoded = encodeURI(rawSource);
      if (encoded !== rawSource) {
        list.push({
          source: escapeRedirectSourcePath(encoded),
          destination,
          permanent: true,
        });
      }
      return list;
    });
}

const legacyDoctorPairs: [string, string][] = [
  ["/consultants/doc_a6446d15", "/consultants/asst-prof-dr-mohammad-abdul-mtin"],
  ["/consultants/dr-zahid-hossain-mojumder", "/consultants/dr-jahid-hossain-mojumder"],
  ["/consultants/dr-kamrun-nahar-roli", "/consultants/asst-prof-dr-kamrun-nahar-rli"],
  ["/consultants/dr-salma-akter-gynecologist", "/consultants/asst-prof-dr-kamrun-nahar-rli"],
  ["/consultants/dr-rokeya-begum-gynecology", "/consultants/asst-prof-dr-kamrun-nahar-rli"],
  ["/consultants/dr-rokeya-begum-radiologist", "/consultants/asst-prof-dr-kamrun-nahar-rli"],
  ["/consultants/dr-md-iqbal-hossain-orthopedic", "/consultants/dr-md-iqbal-hossain"],
  ["/consultants/dr-md-iqbal-hossain-nephrologist", "/consultants/dr-saiful-ahsan-rana"],
  ["/consultants/dr-md-kamrul-hasan-medicine", "/consultants/dr-md-kamrul-hasan"],
  ["/consultants/dr-md-kabir-hossain-endocrinologist", "/consultants/dr-md-kabir-hossain"],
  ["/consultants/dr-md-fahmidul-haque-rion", "/consultants/dr-md-fahmidul-hoque-rion"],
  ["/consultants/dr-fatematuz-zohra-antara", "/consultants/dr-fatematuj-johra-ontra"],
  ["/consultants/dr-ashim-kumar-saha", "/consultants/assoc-prof-dr-osim-kumar-saha"],
  ["/consultants/dr-mohammad-shahadat-hossain-psychiatrist", "/consultants/asst-prof-dr-mohammad-shahadat-hossain"],
  ["/consultants/dr-md-nizam-uddin-cardiologist", "/consultants/dr-muhammad-belal-hossain"],
  ["/consultants/dr-md-nazmul-hasan-neurologist", "/consultants/dr-osim-kumar-chowdhury"],
  ["/consultants/dr-md-saiful-islam-surgeon", "/consultants/dr-md-harun-or-rshid"],
  ["/consultants/dr-md-saiful-islam-ent", "/consultants/dr-asif-uddin"],
  ["/consultants/dr-mohammad-zahirul-islam-ent", "/consultants/dr-asif-uddin"],
  ["/consultants/dr-md-rafiqul-islam-eye", "/consultants/dr-brj-gopal-pal"],
  ["/consultants/dr-md-ziauddin-ahmed", "/consultants/dr-piyas-kanti-pal"],
  ["/consultants/dr-md-kamrul-hasan-2", "/consultants/dr-md-kamrul-hasan"],
  ["/consultants/dr-md-iqbal-hossain-2", "/consultants/dr-md-iqbal-hossain"],
  ["/consultants/dr-md-fahmidul-hoque-rion-2", "/consultants/dr-md-fahmidul-hoque-rion"],
  ["/consultants/dr-osim-kumar-chowdhury-2", "/consultants/dr-osim-kumar-chowdhury"],
  ["/consultants/asst-prof-dr-asma-akter-2", "/consultants/asst-prof-dr-asma-akter"],
  ["/consultants/asst-prof-dr-deoyan-mushfikur-rahman-2", "/consultants/asst-prof-dr-deoyan-mushfikur-rahman"],
  ["/consultants/asst-prof-dr-mumtahena-amir-2", "/consultants/asst-prof-dr-mumtahena-amir"],
  ["/consultants/asst-prof-dr-sirajul-munir-ohi-2", "/consultants/asst-prof-dr-sirajul-munir-ohi"],
  ["/consultants/dr-champa-kundu-2", "/consultants/dr-champa-kundu"],
  ["/consultants/dr-e-ke-em-saifur-rahman-2", "/consultants/dr-e-ke-em-saifur-rahman"],
  ["/consultants/dr-jannatul-ferdous-2", "/consultants/dr-jannatul-ferdous"],
  ["/consultants/dr-md-mominul-islam-sohag-2", "/consultants/dr-md-mominul-islam-sohag"],
  ["/consultants/dr-md-rashedul-hasan-2", "/consultants/dr-md-rashedul-hasan"],
  ["/consultants/dr-shmishtha-de-2", "/consultants/dr-shmishtha-de"],
  ["/consultants/sayma-akter-2", "/consultants/sayma-akter"],
  ["/consultants/dr-mnir-hossain", "/consultants/dr-md-munir-hossain"],
  ["/consultants/dr-monir-hossain", "/consultants/dr-md-munir-hossain"],
  ["/consultants/dr-munir-hossain", "/consultants/dr-md-munir-hossain"],
  ["/consultants/dr-joynob-akter-munny", "/consultants/dr-joynab-akter-munni"],
  ["/consultants/dr-md-harun-or-rashid", "/consultants/dr-md-harun-or-rshid"],
  ["/consultants/dr-md-abdul-kuddus-shohag", "/consultants/dr-md-abdul-kuddus-sohag"],
  ["/consultants/dr-md-morfudul-islam-maruf", "/consultants/assoc-prof-dr-md-mrfudul-islam-maruf"],
  ["/consultants/dr-moinul-mahmud", "/consultants/dr-moinul-mahmud-sunny"],
  ["/consultants/dr-s-m-riyasad-shahabuddin", "/consultants/dr-es-em-riyasad-shahabuddin"],
  ["/consultants/dr-mohammad-abdul-matin", "/consultants/asst-prof-dr-mohammad-abdul-mtin"],
  ["/consultants/assoc-prof-dr-asim-kumar-saha", "/consultants/assoc-prof-dr-osim-kumar-saha"],
  ["/consultants/asst-prof-dr-tahira-benzir", "/consultants/asst-prof-dr-tahira-benjir"],
  ["/consultants/dr-tahira-benzir", "/consultants/asst-prof-dr-tahira-benjir"],
  ["/consultants/dr-akm-shahjahan-eye", "/consultants/department/eye"],
  ["/consultants/dr-farhana-sharmin-dental", "/consultants/department/dental"],
  ["/consultants/dr-tareq-mahmud-surgeon", "/consultants/department/surgery"],
  ["/consultants/dr-tahmina-sultana-nila", "/consultants/department/gynecology"],
  ["/consultants/doc_fenir_320", "/consultants/department/gynecology"],
  ["/consultants/doc_fenir_945", "/consultants/department/gynecology"],
  ["/consultants/doc_fenir_901", "/consultants/department/gynecology"],
  ["/consultants/dr-shamima-nasrin", "/consultants/department/gynecology"],
  ["/consultants/dr-najnin-akter-rumi", "/consultants/department/gynecology"],
  ["/consultants/dr-rashedul-islam-diabetic", "/consultants/dr-rashedul-islam"],
  ["/consultants/dr-nusrat-jahan-retina", "/consultants/dr-nusrat-jahan"],
  ["/consultants/dr-md-kamrul-hasan-pt", "/consultants/dr-md-kamrul-hasan"],
  ["/consultants/dr-md-kamrul-hasan-cardiology", "/consultants/dr-md-kamrul-hasan"],
  ["/consultants/rmo-dr-iqbal-hossain-bhuiyan", "/consultants/dr-iqbal-hossain-bhuiyan"],
  ["/consultants/asst-prof-dr-golam-sadruddin-shamim", "/consultants/asst-prof-dr-golam-sdruddin-shamim"],
  ["/consultants/doc_fenir_795_nila", "/consultants/dr-nila-bhoumik"],
  ["/consultants/doc_fenir_801_oni", "/consultants/dr-nurul-huda-oni"],
];

const legacyDepartmentPairs: [string, string][] = [
  ["/consultants/department/other", "/consultants"],
  ["/consultants/department/all", "/consultants"],
  ["/consultants/department/dental-care", "/consultants/department/dental"],
  ["/consultants/department/general-medicine", "/consultants/department/medicine"],
  ["/consultants/department/pediatrics-child", "/consultants/department/pediatrics"],
  ["/consultants/department/gynecology-obstetrics", "/consultants/department/gynecology"],
  ["/consultants/department/ent-head-neck", "/consultants/department/ent"],
  ["/consultants/department/ophthalmology-eye", "/consultants/department/eye"],
  ["/consultants/department/general-laparoscopic-surgery", "/consultants/department/surgery"],
  ["/consultants/department/dermatology-venereology", "/consultants/department/dermatology"],
  ["/consultants/department/nephrology-kidney", "/consultants/department/nephrology"],
  ["/consultants/department/gastroenterology-liver", "/consultants/department/hepatology"],
  ["/consultants/department/gastroenterology", "/consultants/department/hepatology"],
  ["/consultants/department/urology", "/consultants/department/nephrology"],
  ["/consultants/department/urology-care", "/consultants/department/nephrology"],
  ["/consultants/department/pediatric", "/consultants/department/pediatrics"],
  ["/consultants/department/ophthalmology", "/consultants/department/eye"],
  ["/consultants/department/general-surgery", "/consultants/department/surgery"],
  ["/consultants/department/internal-medicine", "/consultants/department/medicine"],
  ["/consultants/department/endocrinology", "/consultants/department/diabetes"],
  ["/consultants/department/pulmonology", "/consultants/department/medicine"],
  ["/consultants/department/hematology", "/consultants/department/medicine"],
  ["/consultants/department/neurology", "/consultants/department/medicine"],
  ["/consultants/department/neurology-stroke", "/consultants/department/medicine"],
];

const legacyPartnerPairs: [string, string][] = [
  ["/partner-hospitals/city-pharma-mart", "/partner-hospitals"],
  ["/partner-hospitals/dd-lab-consultation", "/partner-hospitals"],
  ["/partner-hospitals/dd-lab-consultation-feni", "/partner-hospitals"],
  ["/partner-hospitals/feni-max", "/partner-hospitals/feni-max-diagnostic-centre"],
  ["/partner-hospitals/al-aqsa-hospital-ltd", "/partner-hospitals/al-aqsa-hospital-ltd-feni"],
  ["/partner-hospitals/imperial-hospital-feni", "/partner-hospitals/imperial-neurocare-and-diagnostic-center"],
  ["/partner-hospitals/imperial-diagnostic-feni", "/partner-hospitals/imperial-neurocare-and-diagnostic-center"],
  ["/partner-hospitals/imperial-neurocare-diagnostic-center", "/partner-hospitals/imperial-neurocare-and-diagnostic-center"],
  ["/partner-hospitals/imperial-neurocare-feni", "/partner-hospitals/imperial-neurocare-and-diagnostic-center"],
  ["/partner-hospitals/imperial-neurocare", "/partner-hospitals/imperial-neurocare-and-diagnostic-center"],
  ["/partner-hospitals/niramoy-diagnostic-feni", "/partner-hospitals/niramoy-diagnostic-and-consultation-center"],
  ["/partner-hospitals/pacific-healthcare-feni", "/partner-hospitals/pacific-health-care-centre"],
  ["/partner-hospitals/feni-sadar-hospital", "/blog/feni-sadar-hospital-guide"],
  ["/partner-hospitals/feni-sadar-hospital-guide", "/blog/feni-sadar-hospital-guide"],
  ["/partner-hospitals/mojumder-dental-clinic", "/partner-hospitals/mazumder-dental-clinic"],
  ["/partner-hospitals/mojumder-dental-care", "/partner-hospitals/mazumder-dental-clinic"],
  ["/partner-hospitals/mazumder-dental-care", "/partner-hospitals/mazumder-dental-clinic"],
];

const partnerAliasRedirects: NextRedirectList = buildAliasRedirects(
  KNOWN_PARTNER_ALIASES,
  "/partner-hospitals"
);

const doctorAliasRedirects: NextRedirectList = buildAliasRedirects(
  DOCTOR_SLUG_ALIASES,
  "/consultants"
);

const departmentAliasRedirects: NextRedirectList = buildAliasRedirects(
  DEPARTMENT_SLUG_ALIASES,
  "/consultants/department"
);

const rawStaticRedirects: NextRedirectList = [
  // 0. Primary Domain & Host Canonicalization:
  // 301 Permanent Redirect all traffic arriving on *.vercel.app deployment domains or apex domain
  // to canonical production URL (https://www.healthclubfeni.com).
  // Eliminates duplicate indexation by Googlebot and transfers search ranking equity.
  {
    source: "/:path*",
    has: [
      {
        type: "host",
        value: ".*\\.vercel\\.app$",
      },
    ],
    destination: "https://www.healthclubfeni.com/:path*",
    permanent: true,
  },
  {
    source: "/:path*",
    has: [
      {
        type: "host",
        value: "^healthclubfeni\\.com$",
      },
    ],
    destination: "https://www.healthclubfeni.com/:path*",
    permanent: true,
  },
  {
    source: "/doctors",
    destination: "/consultants",
    permanent: true,
  },
  {
    source: "/doctors/:path*",
    destination: "/consultants/:path*",
    permanent: true,
  },
  // Pricing -> Membership
  {
    source: "/pricing",
    destination: "/membership",
    permanent: true,
  },
  // Legacy doctor routes
  ...legacyDoctorPairs.map(([source, destination]) => ({
    source,
    destination,
    permanent: true,
  })),
  // Known doctor slug aliases (English & Bengali variants -> edge 308 permanent redirect)
  ...doctorAliasRedirects,
  // Legacy department routes
  ...legacyDepartmentPairs.map(([source, destination]) => ({
    source,
    destination,
    permanent: true,
  })),
  // Known department slug aliases (English & Bengali variants -> edge 308 permanent redirect)
  ...departmentAliasRedirects,
  // Legacy partner routes
  ...legacyPartnerPairs.map(([source, destination]) => ({
    source,
    destination,
    permanent: true,
  })),
  // Known partner alias routes (e.g. non-canonical spelling, hyphen variations)
  ...partnerAliasRedirects,
  // Edge-level redirect for malformed partner blog URLs
  {
    source: "/partner-hospitals/blog/:path*",
    destination: "/blog/:path*",
    permanent: true,
  },
  // Edge-level redirects for legacy query parameters
  {
    source: "/partner-hospitals",
    has: [{ type: "query", key: "category", value: "hospital" }],
    destination: "/partner-hospitals/category/hospital",
    permanent: true,
  },
  {
    source: "/partner-hospitals",
    has: [{ type: "query", key: "category", value: "diagnostic" }],
    destination: "/partner-hospitals/category/diagnostic",
    permanent: true,
  },
  {
    source: "/partner-hospitals",
    has: [{ type: "query", key: "category", value: "pharmacy" }],
    destination: "/partner-hospitals/category/pharmacy",
    permanent: true,
  },
  {
    source: "/emergency",
    has: [{ type: "query", key: "tab", value: "hotlines" }],
    destination: "/emergency/hotlines",
    permanent: true,
  },
  {
    source: "/emergency",
    has: [{ type: "query", key: "tab", value: "ambulances" }],
    destination: "/emergency/ambulances",
    permanent: true,
  },
  {
    source: "/emergency",
    has: [{ type: "query", key: "tab", value: "donors" }],
    destination: "/emergency/blood-donors",
    permanent: true,
  },
  // Consultants query redirect for department aliases
  {
    source: "/consultants",
    has: [{ type: "query", key: "department", value: "endocrinology" }],
    destination: "/consultants/department/diabetes",
    permanent: true,
  },
  {
    source: "/consultants",
    has: [{ type: "query", key: "dept", value: "endocrinology" }],
    destination: "/consultants/department/diabetes",
    permanent: true,
  },
  {
    source: "/consultants",
    has: [{ type: "query", key: "department", value: "urology" }],
    destination: "/consultants/department/nephrology",
    permanent: true,
  },
  {
    source: "/consultants",
    has: [{ type: "query", key: "dept", value: "urology" }],
    destination: "/consultants/department/nephrology",
    permanent: true,
  },
  {
    source: "/consultants",
    has: [{ type: "query", key: "department", value: "neurology" }],
    destination: "/consultants/department/medicine",
    permanent: true,
  },
  {
    source: "/consultants",
    has: [{ type: "query", key: "dept", value: "neurology" }],
    destination: "/consultants/department/medicine",
    permanent: true,
  },
  {
    source: "/consultants",
    has: [{ type: "query", key: "department", value: "neuromedicine" }],
    destination: "/consultants/department/medicine",
    permanent: true,
  },
  {
    source: "/consultants",
    has: [{ type: "query", key: "dept", value: "neuromedicine" }],
    destination: "/consultants/department/medicine",
    permanent: true,
  },
  {
    source: "/consultants",
    has: [{ type: "query", key: "department", value: "gastroenterology" }],
    destination: "/consultants/department/hepatology",
    permanent: true,
  },
  {
    source: "/consultants",
    has: [{ type: "query", key: "dept", value: "gastroenterology" }],
    destination: "/consultants/department/hepatology",
    permanent: true,
  },
  // Consultants query redirect (valid departments only)
  {
    source: "/consultants",
    has: [
      {
        type: "query",
        key: "dept",
        value: "(?<dept>gynecology|eye|medicine|nephrology|rheumatology|psychiatry|dental|pediatrics|cardiology|orthopedics|dermatology|surgery|ent|diabetes|hepatology|nutrition)",
      },
    ],
    destination: "/consultants/department/:dept",
    permanent: true,
  },
  {
    source: "/consultants",
    has: [
      {
        type: "query",
        key: "department",
        value: "(?<dept>gynecology|eye|medicine|nephrology|rheumatology|psychiatry|dental|pediatrics|cardiology|orthopedics|dermatology|surgery|ent|diabetes|hepatology|nutrition)",
      },
    ],
    destination: "/consultants/department/:dept",
    permanent: true,
  },
  // Fast edge-level redirect for diagnostics hub aliases
  {
    source: "/diagnostics",
    destination: "/tests",
    permanent: true,
  },
  {
    source: "/diagnostics/:path*",
    destination: "/tests",
    permanent: true,
  },
  {
    source: "/diagnostic-tests",
    destination: "/tests",
    permanent: true,
  },
  {
    source: "/diagnostic-test",
    destination: "/tests",
    permanent: true,
  },
  {
    source: "/cdn-cgi/l/email-protection",
    destination: "/",
    permanent: false,
  },
  // Consolidated admin & partner dashboard routes
  {
    source: "/profile",
    destination: "/dashboard?tab=profile",
    permanent: false,
  },
  {
    source: "/profile/:path*",
    destination: "/dashboard?tab=profile",
    permanent: false,
  },
  {
    source: "/admin/blog",
    destination: "/admin/blogs",
    permanent: true,
  },
  {
    source: "/admin/marketing/partner-posters",
    destination: "/admin/marketing/posters",
    permanent: true,
  },
  {
    source: "/partner/dashboard/analytics",
    destination: "/partner/dashboard?tab=analytics",
    permanent: true,
  },
  {
    source: "/partner/dashboard/doctors",
    destination: "/partner/dashboard?tab=doctors",
    permanent: true,
  },
  // Static Edge-level RSS Feed Aliases (standard RSS reader endpoints)
  {
    source: "/rss.xml",
    destination: "/feed.xml",
    permanent: true,
  },
  {
    source: "/rss",
    destination: "/feed.xml",
    permanent: true,
  },
  {
    source: "/feed",
    destination: "/feed.xml",
    permanent: true,
  },
  // OpenGraph Image Fallback Alias (preserves legacy external crawlers)
  {
    source: "/opengraph-image.png",
    destination: "/og-image.png",
    permanent: true,
  },
  // Medical Measurement Unit Scraper Phantom Crawl Fallbacks (prevents external crawler 4xx errors)
  {
    source: "/mcL",
    destination: "/tests/cbc-blood-test",
    permanent: true,
  },
  {
    source: "/mcl",
    destination: "/tests/cbc-blood-test",
    permanent: true,
  },
  {
    source: "/HPF",
    destination: "/tests/urine-routine-microscopic-rme",
    permanent: true,
  },
  {
    source: "/hpf",
    destination: "/tests/urine-routine-microscopic-rme",
    permanent: true,
  },
  {
    source: "/doctor-appointment",
    destination: "/appointment",
    permanent: true,
  },
  {
    source: "/serial",
    destination: "/appointment",
    permanent: true,
  },
  // Static Edge-level Blog Aliases
  ...blogStaticRedirects,
  // Static Edge-level Blog Image Aliases (pruned duplicates)
  ...blogImageStaticRedirects,
];

// Deduplicate by source route + query conditions to guarantee zero Next.js redirect collision warnings
const seenRedirectKeys = new Set<string>();
export const staticRedirects: NextRedirectList = rawStaticRedirects.filter((r) => {
  const hasKey = r.has
    ? (r.has as Array<{ type?: string; key?: string; value?: string }>)
        .map((h) => `${h.type || ""}:${h.key || ""}:${h.value || ""}`)
        .join(",")
    : "";
  const key = `${r.source}::${hasKey}`;
  if (seenRedirectKeys.has(key)) return false;
  seenRedirectKeys.add(key);
  return true;
});
