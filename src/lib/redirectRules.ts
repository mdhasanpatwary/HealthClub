/**
 * Edge-level redirect configuration for Next.js.
 * Centralized to maintain next.config.ts well below the strict 500-line limit.
 */

import type { NextConfig } from "next";
import { blogStaticRedirects } from "./blogRedirectRules";

export type NextRedirectList = Awaited<ReturnType<NonNullable<NextConfig["redirects"]>>>;

export const staticRedirects: NextRedirectList = [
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
  // Edge-level permanent redirects for legacy doctor IDs (0 Active CPU)
  {
    source: "/consultants/doc_a6446d15",
    destination: "/consultants/asst-prof-dr-mohammad-abdul-mtin",
    permanent: true,
  },
  // Edge-level permanent redirects for legacy reviewer slugs (0 Active CPU)
  {
    source: "/consultants/dr-zahid-hossain-mojumder",
    destination: "/consultants/dr-jahid-hossain-mojumder",
    permanent: true,
  },
  {
    source: "/consultants/dr-kamrun-nahar-roli",
    destination: "/consultants/asst-prof-dr-kamrun-nahar-rli",
    permanent: true,
  },
  {
    source: "/consultants/dr-salma-akter-gynecologist",
    destination: "/consultants/asst-prof-dr-kamrun-nahar-rli",
    permanent: true,
  },
  {
    source: "/consultants/dr-rokeya-begum-gynecology",
    destination: "/consultants/asst-prof-dr-kamrun-nahar-rli",
    permanent: true,
  },
  {
    source: "/consultants/dr-rokeya-begum-radiologist",
    destination: "/consultants/asst-prof-dr-kamrun-nahar-rli",
    permanent: true,
  },
  {
    source: "/consultants/dr-md-iqbal-hossain-orthopedic",
    destination: "/consultants/dr-md-iqbal-hossain",
    permanent: true,
  },
  {
    source: "/consultants/dr-md-iqbal-hossain-nephrologist",
    destination: "/consultants/dr-saiful-ahsan-rana",
    permanent: true,
  },
  {
    source: "/consultants/dr-md-kamrul-hasan-medicine",
    destination: "/consultants/dr-md-kamrul-hasan",
    permanent: true,
  },
  {
    source: "/consultants/dr-md-kabir-hossain-endocrinologist",
    destination: "/consultants/dr-md-kabir-hossain",
    permanent: true,
  },
  {
    source: "/consultants/dr-md-fahmidul-haque-rion",
    destination: "/consultants/dr-md-fahmidul-hoque-rion",
    permanent: true,
  },
  {
    source: "/consultants/dr-fatematuz-zohra-antara",
    destination: "/consultants/dr-fatematuj-johra-ontra",
    permanent: true,
  },
  {
    source: "/consultants/dr-ashim-kumar-saha",
    destination: "/consultants/assoc-prof-dr-osim-kumar-saha",
    permanent: true,
  },
  {
    source: "/consultants/dr-mohammad-shahadat-hossain-psychiatrist",
    destination: "/consultants/asst-prof-dr-mohammad-shahadat-hossain",
    permanent: true,
  },
  {
    source: "/consultants/dr-md-nizam-uddin-cardiologist",
    destination: "/consultants/dr-muhammad-belal-hossain",
    permanent: true,
  },
  {
    source: "/consultants/dr-md-nazmul-hasan-neurologist",
    destination: "/consultants/dr-osim-kumar-chowdhury",
    permanent: true,
  },
  {
    source: "/consultants/dr-md-saiful-islam-surgeon",
    destination: "/consultants/dr-md-harun-or-rshid",
    permanent: true,
  },
  {
    source: "/consultants/dr-md-saiful-islam-ent",
    destination: "/consultants/dr-asif-uddin",
    permanent: true,
  },
  {
    source: "/consultants/dr-mohammad-zahirul-islam-ent",
    destination: "/consultants/dr-asif-uddin",
    permanent: true,
  },
  {
    source: "/consultants/dr-md-rafiqul-islam-eye",
    destination: "/consultants/dr-brj-gopal-pal",
    permanent: true,
  },
  {
    source: "/consultants/dr-md-ziauddin-ahmed",
    destination: "/consultants/dr-piyas-kanti-pal",
    permanent: true,
  },
  // Edge-level permanent redirects for duplicate doctor slugs (-2 suffix)
  {
    source: "/consultants/dr-md-kamrul-hasan-2",
    destination: "/consultants/dr-md-kamrul-hasan",
    permanent: true,
  },
  {
    source: "/consultants/dr-md-iqbal-hossain-2",
    destination: "/consultants/dr-md-iqbal-hossain",
    permanent: true,
  },
  {
    source: "/consultants/dr-md-fahmidul-hoque-rion-2",
    destination: "/consultants/dr-md-fahmidul-hoque-rion",
    permanent: true,
  },
  {
    source: "/consultants/dr-osim-kumar-chowdhury-2",
    destination: "/consultants/dr-osim-kumar-chowdhury",
    permanent: true,
  },
  {
    source: "/consultants/asst-prof-dr-asma-akter-2",
    destination: "/consultants/asst-prof-dr-asma-akter",
    permanent: true,
  },
  {
    source: "/consultants/asst-prof-dr-deoyan-mushfikur-rahman-2",
    destination: "/consultants/asst-prof-dr-deoyan-mushfikur-rahman",
    permanent: true,
  },
  {
    source: "/consultants/asst-prof-dr-mumtahena-amir-2",
    destination: "/consultants/asst-prof-dr-mumtahena-amir",
    permanent: true,
  },
  {
    source: "/consultants/asst-prof-dr-sirajul-munir-ohi-2",
    destination: "/consultants/asst-prof-dr-sirajul-munir-ohi",
    permanent: true,
  },
  {
    source: "/consultants/dr-champa-kundu-2",
    destination: "/consultants/dr-champa-kundu",
    permanent: true,
  },
  {
    source: "/consultants/dr-e-ke-em-saifur-rahman-2",
    destination: "/consultants/dr-e-ke-em-saifur-rahman",
    permanent: true,
  },
  {
    source: "/consultants/dr-jannatul-ferdous-2",
    destination: "/consultants/dr-jannatul-ferdous",
    permanent: true,
  },
  {
    source: "/consultants/dr-md-mominul-islam-sohag-2",
    destination: "/consultants/dr-md-mominul-islam-sohag",
    permanent: true,
  },
  {
    source: "/consultants/dr-md-rashedul-hasan-2",
    destination: "/consultants/dr-md-rashedul-hasan",
    permanent: true,
  },
  {
    source: "/consultants/dr-shmishtha-de-2",
    destination: "/consultants/dr-shmishtha-de",
    permanent: true,
  },
  {
    source: "/consultants/sayma-akter-2",
    destination: "/consultants/sayma-akter",
    permanent: true,
  },
  // Edge-level redirects for department filter fallbacks & legacy department slugs
  {
    source: "/consultants/department/other",
    destination: "/consultants",
    permanent: true,
  },
  {
    source: "/consultants/department/all",
    destination: "/consultants",
    permanent: true,
  },
  {
    source: "/consultants/department/dental-care",
    destination: "/consultants/department/dental",
    permanent: true,
  },
  {
    source: "/consultants/department/general-medicine",
    destination: "/consultants/department/medicine",
    permanent: true,
  },
  {
    source: "/consultants/department/pediatrics-child",
    destination: "/consultants/department/pediatrics",
    permanent: true,
  },
  {
    source: "/consultants/department/gynecology-obstetrics",
    destination: "/consultants/department/gynecology",
    permanent: true,
  },
  {
    source: "/consultants/department/ent-head-neck",
    destination: "/consultants/department/ent",
    permanent: true,
  },
  {
    source: "/consultants/department/ophthalmology-eye",
    destination: "/consultants/department/eye",
    permanent: true,
  },
  {
    source: "/consultants/department/general-laparoscopic-surgery",
    destination: "/consultants/department/surgery",
    permanent: true,
  },
  {
    source: "/consultants/department/dermatology-venereology",
    destination: "/consultants/department/dermatology",
    permanent: true,
  },
  {
    source: "/consultants/department/nephrology-kidney",
    destination: "/consultants/department/nephrology",
    permanent: true,
  },
  {
    source: "/consultants/department/gastroenterology-liver",
    destination: "/consultants/department/hepatology",
    permanent: true,
  },
  {
    source: "/consultants/department/neurology-stroke",
    destination: "/consultants",
    permanent: true,
  },
  {
    source: "/consultants/department/urology-care",
    destination: "/consultants",
    permanent: true,
  },
  // Edge-level redirect for malformed partner blog URLs
  {
    source: "/partner-hospitals/blog/:path*",
    destination: "/blog/:path*",
    permanent: true,
  },
  // Edge-level redirects for legacy query parameters (0 Active CPU)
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
  // Edge-level permanent redirects for legacy consultant department queries (0 Active CPU)
  {
    source: "/consultants",
    has: [
      {
        type: "query",
        key: "dept",
        value: "(?<dept>gynecology|eye|medicine|nephrology|rheumatology|psychiatry|dental|pediatrics|cardiology|orthopedics|dermatology|surgery|ent|urology)",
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
        value: "(?<dept>gynecology|eye|medicine|nephrology|rheumatology|psychiatry|dental|pediatrics|cardiology|orthopedics|dermatology|surgery|ent|urology)",
      },
    ],
    destination: "/consultants/department/:dept",
    permanent: true,
  },
  // Legacy partner & Cloudflare resolution redirects
  {
    source: "/partner-hospitals/city-pharma-mart",
    destination: "/partner-hospitals",
    permanent: true,
  },
  {
    source: "/partner-hospitals/feni-sadar-hospital",
    destination: "/blog/feni-sadar-hospital-guide",
    permanent: true,
  },
  {
    source: "/partner-hospitals/feni-sadar-hospital-guide",
    destination: "/blog/feni-sadar-hospital-guide",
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
  // Doctor Munir Hossain legacy transliteration variants
  {
    source: "/consultants/dr-mnir-hossain",
    destination: "/consultants/dr-md-munir-hossain",
    permanent: true,
  },
  {
    source: "/consultants/dr-monir-hossain",
    destination: "/consultants/dr-md-munir-hossain",
    permanent: true,
  },
  // Consolidated admin & partner dashboard routes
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
  // Static Edge-level Blog Aliases (0 Node.js / Serverless CPU)
  ...blogStaticRedirects,
];
