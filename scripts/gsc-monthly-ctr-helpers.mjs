import fs from "fs";
import path from "path";

export const DEFAULT_INDEXNOW_KEY = "8f7e2a9b3c4d5e6f7a8b9c0d1e2f3a4b";
export const DEFAULT_SITE_URL = "https://www.healthclubfeni.com";
export const INDEXNOW_ENDPOINTS = [
  "https://api.indexnow.org/indexnow",
  "https://www.bing.com/indexnow",
];

/**
 * Curated high-volume English queries tracked monthly in GSC when no CSV is supplied.
 */
export const FLAGSHIP_ENGLISH_TARGETS = [
  { query: "best doctors in feni", targetUrl: "/blog/best-doctors-in-feni" },
  { query: "best medicine doctor in feni", targetUrl: "/blog/best-medicine-doctor-in-feni" },
  { query: "best diagnostic center in feni", targetUrl: "/blog/best-diagnostic-centers-in-feni" },
  { query: "best hospital in feni", targetUrl: "/blog/best-10-hospitals-in-feni" },
  { query: "feni medical test price list", targetUrl: "/blog/feni-medical-test-price-list" },
  { query: "best cardiologist in feni", targetUrl: "/blog/best-cardiologists-in-feni" },
  { query: "best gynecologist in feni", targetUrl: "/blog/best-gynecologists-in-feni" },
  { query: "best child specialist in feni", targetUrl: "/blog/best-child-specialists-in-feni" },
  { query: "best orthopedic doctor in feni", targetUrl: "/blog/best-orthopedic-doctors-in-feni" },
  { query: "physical medicine doctor in feni", targetUrl: "/blog/best-physical-medicine-doctors-in-feni" },
  { query: "dd lab feni doctor list", targetUrl: "/blog/dd-lab-feni-doctor-list" },
  { query: "best thyroid doctor in feni", targetUrl: "/blog/best-thyroid-doctor-in-feni" },
];

export const MULTI_PILLAR_AUDIT_TARGETS = [
  { pillar: "consultants", query: "feni specialist doctor serial", targetUrl: "/consultants" },
  { pillar: "consultants", query: "medicine specialist feni", targetUrl: "/consultants/department/medicine" },
  { pillar: "en_consultants", query: "specialist doctors in feni", targetUrl: "/en/consultants" },
  { pillar: "tests", query: "diagnostic test price feni", targetUrl: "/tests" },
  { pillar: "tests", query: "cbc blood test cost feni", targetUrl: "/tests/cbc-blood-test" },
  { pillar: "en_tests", query: "complete blood count cbc feni", targetUrl: "/en/tests/cbc-blood-test" },
  { pillar: "medicines", query: "bangladesh medicine price guide", targetUrl: "/medicines" },
  { pillar: "en_medicines", query: "bangladesh medicine library", targetUrl: "/en/medicines" },
  { pillar: "symptoms", query: "symptom checker feni", targetUrl: "/symptoms" },
  { pillar: "en_symptoms", query: "clinical symptom checker bangladesh", targetUrl: "/en/symptoms" },
  { pillar: "en_blog", query: "best doctors in feni", targetUrl: "/en/blog/best-doctors-in-feni" },
];

export const QUERY_LANGUAGE_SEGMENTS = ["Bangla", "English", "Banglish", "Mixed"];

const BANGLISH_QUERY_TOKENS = new Set([
  "jor",
  "jwor",
  "betha",
  "byatha",
  "buke",
  "pet",
  "pete",
  "matha",
  "mathay",
  "prosrab",
  "jwala",
  "chul",
  "pora",
  "koto",
  "hole",
  "kivabe",
  "kibhabe",
  "kothay",
  "daktar",
  "chikitsha",
  "osudh",
  "oushodh",
  "porikkha",
  "khoroch",
  "shash",
  "shashkoshto",
  "kashi",
  "thanda",
  "chokh",
  "komor",
  "khichuni",
  "bomi",
  "paykhana",
  "koshtho",
  "rog",
  "taka",
  "probashi",
  "gorbhoboti",
  "shishu",
  "amasha",
  "gashtrik",
]);

/**
 * Segments a search query into Bangla, English, Banglish, or Mixed.
 */
export function classifyQueryLanguage(query) {
  const q = String(query || "").trim();
  const hasBengali = /[\u0980-\u09FF]/.test(q);
  const hasLatin = /[A-Za-z]/.test(q);

  if (hasBengali && hasLatin) return "Mixed";
  if (hasBengali) return "Bangla";

  const tokens = q.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  if (tokens.some((tok) => BANGLISH_QUERY_TOKENS.has(tok))) {
    return "Banglish";
  }
  return "English";
}

export function summarizeQuerySegments(rows) {
  const summary = {
    Bangla: { queries: 0, impressions: 0, clicks: 0 },
    English: { queries: 0, impressions: 0, clicks: 0 },
    Banglish: { queries: 0, impressions: 0, clicks: 0 },
    Mixed: { queries: 0, impressions: 0, clicks: 0 },
  };

  for (const row of rows) {
    const seg = row.languageSegment || classifyQueryLanguage(row.query);
    summary[seg].queries += 1;
    summary[seg].impressions += row.impressions || 0;
    summary[seg].clicks += row.clicks || 0;
  }
  return summary;
}

export const REQUIRED_GBP_CATEGORIES = [
  "Diagnostic Center",
  "Medical Clinic",
  "Medicine Specialist",
];

export const REQUIRED_GBP_PILLARS = [
  "/partner-hospitals/category/diagnostic",
  "/partner-hospitals/category/hospital",
  "/consultants/department/medicine",
  "/consultants",
  "/en/tests",
  "/emergency/ambulances",
];

/**
 * Reads .env and .env.local without requiring external dotenv dependencies.
 */
export function loadLocalEnv(projectRoot) {
  const env = { ...process.env };
  for (const filename of [".env", ".env.local"]) {
    const filePath = path.join(projectRoot, filename);
    if (!fs.existsSync(filePath)) continue;
    const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#")) continue;
      const eqIdx = line.indexOf("=");
      if (eqIdx <= 0) continue;
      const key = line.slice(0, eqIdx).trim();
      let val = line.slice(eqIdx + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (filename === ".env.local" || !(key in env)) {
        env[key] = val;
      }
    }
  }
  return env;
}

/**
 * RFC-4180 compliant CSV parser handling UTF-8 BOM, quoted fields, and newlines.
 */
export function parseCsvRecords(csvText) {
  const cleanText = String(csvText || "").replace(/^\uFEFF/, "");
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < cleanText.length; i++) {
    const ch = cleanText[i];
    if (inQuotes) {
      if (ch === '"') {
        if (cleanText[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
      continue;
    }
    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field.trim());
      field = "";
    } else if (ch === "\n") {
      row.push(field.trim());
      if (row.some((cell) => cell.length > 0)) rows.push(row);
      row = [];
      field = "";
    } else if (ch !== "\r") {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    if (row.some((cell) => cell.length > 0)) rows.push(row);
  }
  if (rows.length < 2) return [];

  const headers = rows[0].map((h) => h.toLowerCase().trim());
  return rows.slice(1).map((cells) => {
    const obj = {};
    headers.forEach((header, idx) => {
      obj[header] = cells[idx] ?? "";
    });
    return obj;
  });
}

function parseNumericMetric(raw) {
  const normalized = String(raw || "").replace(/[,\s]/g, "").replace(/%$/, "");
  const val = Number.parseFloat(normalized);
  return Number.isFinite(val) ? val : 0;
}

function parseCtrMetric(raw) {
  const str = String(raw || "").trim();
  if (!str) return 0;
  const num = parseNumericMetric(str);
  return str.includes("%") || num > 1 ? num / 100 : num;
}

/**
 * Parses Google Search Console Performance Queries.csv export rows.
 */
export function parseGscQueriesCsv(csvText) {
  return parseCsvRecords(csvText)
    .map((rec) => {
      const query =
        rec["top queries"] ||
        rec["query"] ||
        rec["search query"] ||
        rec["queries"] ||
        "";
      return {
        query: query.trim(),
        page: (rec["page"] || rec["top pages"] || rec["url"] || "").trim(),
        clicks: parseNumericMetric(rec["clicks"]),
        impressions: parseNumericMetric(rec["impressions"]),
        ctr: parseCtrMetric(rec["ctr"]),
        position: parseNumericMetric(rec["position"]),
      };
    })
    .filter((r) => r.query.length > 0);
}

/**
 * Benchmark expected CTR curve by SERP position (conservative mobile+desktop blend).
 */
export function expectedCtrForPosition(position) {
  if (position <= 3) return 0.14;
  if (position <= 7) return 0.06;
  if (position <= 10) return 0.035;
  if (position <= 15) return 0.022;
  return 0.012;
}

export function isEnglishQuery(query) {
  return /[A-Za-z]{3,}/.test(query || "");
}

/**
 * Filters striking-distance queries (position 8-25) ranked by CTR gain opportunity
 * across all 4 language segments (Bangla, English, Banglish, Mixed).
 */
export function filterStrikingDistanceQueries(rows, options = {}) {
  const minPos = options.minPos ?? 8;
  const maxPos = options.maxPos ?? 25;
  const minImpressions = options.minImpressions ?? 50;
  const includeBangla = options.includeBangla ?? true;
  const languageFilter = options.languageSegment || "all";

  return rows
    .map((r) => ({
      ...r,
      languageSegment: classifyQueryLanguage(r.query),
    }))
    .filter((r) => {
      if (r.position < minPos || r.position > maxPos) return false;
      if (r.impressions < minImpressions) return false;
      if (!includeBangla && !isEnglishQuery(r.query)) return false;
      if (languageFilter !== "all" && r.languageSegment !== languageFilter) return false;
      return true;
    })
    .map((r) => {
      const expected = expectedCtrForPosition(r.position);
      const ctrGap = Math.max(0.005, expected - r.ctr);
      return {
        ...r,
        expectedCtr: expected,
        opportunityScore: Math.round(r.impressions * ctrGap),
      };
    })
    .sort((a, b) => b.opportunityScore - a.opportunityScore);
}

/**
 * Parses Google Search Console Performance Pages.csv export rows.
 */
export function parseGscPagesCsv(csvText) {
  return parseCsvRecords(csvText)
    .map((rec) => {
      const page = (rec["top pages"] || rec["page"] || rec["url"] || "").trim();
      return {
        page,
        clicks: parseNumericMetric(rec["clicks"]),
        impressions: parseNumericMetric(rec["impressions"]),
        ctr: parseCtrMetric(rec["ctr"]),
        position: parseNumericMetric(rec["position"]),
      };
    })
    .filter((r) => r.page.length > 0);
}

export function filterStrikingDistancePages(rows, options = {}) {
  const minPos = options.minPos ?? 8;
  const maxPos = options.maxPos ?? 25;
  const minImpressions = options.minImpressions ?? 50;

  return rows
    .filter((r) => r.position >= minPos && r.position <= maxPos && r.impressions >= minImpressions)
    .map((r) => {
      const expected = expectedCtrForPosition(r.position);
      const ctrGap = Math.max(0.005, expected - r.ctr);
      return {
        ...r,
        expectedCtr: expected,
        opportunityScore: Math.round(r.impressions * ctrGap),
      };
    })
    .sort((a, b) => b.opportunityScore - a.opportunityScore);
}

function normalizePhrase(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/['"`’‘.,!?()[\]{}:;|/\\-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function containsQueryTokens(haystack, query) {
  const normHay = normalizePhrase(haystack);
  const normQ = normalizePhrase(query);
  if (!normHay || !normQ) return false;
  if (normHay.includes(normQ)) return true;

  // Handle singular/plural variations on location/specialty nouns (e.g., doctor/doctors)
  const stop = new Set(["in", "the", "of", "and", "for", "near", "me", "at", "best", "top"]);
  const tokens = normQ.split(" ").filter((t) => t.length >= 2 && !stop.has(t));
  if (tokens.length === 0) return false;
  return tokens.every((tok) => {
    const stem = tok.endsWith("s") && tok.length > 4 ? tok.slice(0, -1) : tok;
    return normHay.includes(stem);
  });
}

function extractSlugPairsFromTsDir(dirPath, nameFieldBn, nameFieldEn) {
  if (!fs.existsSync(dirPath)) return [];
  const entries = [];
  for (const file of fs.readdirSync(dirPath)) {
    if (!file.endsWith(".ts") || file === "types.ts") continue;
    const text = fs.readFileSync(path.join(dirPath, file), "utf8");
    const slugRegex = /slug:\s*["']([^"']+)["']/g;
    let match;
    while ((match = slugRegex.exec(text)) !== null) {
      const slug = match[1];
      const windowText = text.slice(Math.max(0, match.index - 200), match.index + 600);
      const bnMatch = windowText.match(new RegExp(`${nameFieldBn}:\\s*["']([^"']+)["']`));
      const enMatch = windowText.match(new RegExp(`${nameFieldEn}:\\s*["']([^"']+)["']`));
      entries.push({
        slug,
        nameBn: bnMatch?.[1] || "",
        nameEn: enMatch?.[1] || "",
      });
    }
  }
  return entries;
}

/**
 * Loads multi-pillar corpus covering blog posts, doctors, medicines, tests, and symptoms.
 */
export function loadMultiPillarCorpus(projectRoot) {
  const backupPath = path.join(projectRoot, "backups/blog_posts_backup_2026-10-18.json");
  if (!fs.existsSync(backupPath)) {
    throw new Error(`Blog backup file not found: ${backupPath}`);
  }
  const blogPosts = JSON.parse(fs.readFileSync(backupPath, "utf8"));

  const doctorsPath = path.join(projectRoot, "src/data/feniUniqueDoctors.json");
  const doctors = fs.existsSync(doctorsPath) ? JSON.parse(fs.readFileSync(doctorsPath, "utf8")) : [];

  const medicinesPath = path.join(projectRoot, "src/data/medicinesSeedData.json");
  const medicines = fs.existsSync(medicinesPath) ? JSON.parse(fs.readFileSync(medicinesPath, "utf8")) : [];

  const tests = extractSlugPairsFromTsDir(
    path.join(projectRoot, "src/data/diagnosticTests"),
    "nameBn",
    "nameEn"
  );
  const symptoms = extractSlugPairsFromTsDir(
    path.join(projectRoot, "src/data/symptoms"),
    "titleBn",
    "titleEn"
  );

  return { blogPosts, doctors, medicines, tests, symptoms };
}

/**
 * Audits multi-pillar route availability across /consultants/*, /tests/*, /medicines/*, /symptoms/*, /en/*.
 */
export function auditMultiPillarTarget(projectRoot, corpus, target) {
  const url = target.targetUrl;
  const isEn = url.startsWith("/en/");
  const normPath = isEn ? url.slice(3) : url;

  if (normPath === "/consultants" || normPath === "/tests" || normPath === "/medicines" || normPath === "/symptoms") {
    const routeFile = isEn
      ? path.join(projectRoot, `src/app/(en)/en${normPath}/page.tsx`)
      : path.join(projectRoot, `src/app/(bn)${normPath}/page.tsx`);
    const exists = fs.existsSync(routeFile);
    return {
      isFullyOptimized: exists,
      missingPlacements: exists ? [] : ["route_file_missing"],
    };
  }

  if (normPath.startsWith("/consultants/department/")) {
    const deptSlug = normPath.replace("/consultants/department/", "");
    const deptFile = path.join(projectRoot, "src/data/departments.ts");
    const hasDept = fs.existsSync(deptFile) && fs.readFileSync(deptFile, "utf8").includes(deptSlug);
    return {
      isFullyOptimized: hasDept,
      missingPlacements: hasDept ? [] : ["department_missing"],
    };
  }

  if (normPath.startsWith("/tests/")) {
    const slug = normPath.replace("/tests/", "");
    const found = corpus.tests.some((t) => t.slug === slug);
    return {
      isFullyOptimized: found,
      missingPlacements: found ? [] : ["test_slug_missing"],
    };
  }

  if (normPath.startsWith("/blog/")) {
    const slug = normPath.replace("/blog/", "");
    const post = corpus.blogPosts.find((p) => p.slug === slug);
    if (!post) return { isFullyOptimized: false, missingPlacements: ["post_missing"] };
    if (isEn) {
      const hasEn = Boolean(post.titleEn?.trim() && (post.contentPayload?.introParagraphsEn?.length || post.introParagraphsEn?.length));
      return {
        isFullyOptimized: hasEn,
        missingPlacements: hasEn ? [] : ["english_blog_parity_missing"],
      };
    }
    return auditPostPhraseCoverage(post, target.query);
  }

  return { isFullyOptimized: true, missingPlacements: [] };
}

/**
 * Resolves the best-matching route across /blog/*, /consultants/*, /tests/*, /medicines/*, /symptoms/*, and /en/*.
 */
export function resolveTargetForQuery(query, corpusOrPosts, explicitPageUrl = "") {
  const corpus = Array.isArray(corpusOrPosts)
    ? { blogPosts: corpusOrPosts, doctors: [], medicines: [], tests: [], symptoms: [] }
    : corpusOrPosts;
  const posts = corpus.blogPosts || [];
  const cleanUrl = (explicitPageUrl || "").trim();

  if (cleanUrl.includes("/blog/")) {
    const slug = cleanUrl.split("/blog/")[1]?.split(/[?#]/)[0]?.replace(/\/$/, "");
    const direct = posts.find((p) => p.slug === slug);
    const prefix = cleanUrl.includes("/en/blog/") ? "/en/blog/" : "/blog/";
    if (direct) return { type: cleanUrl.includes("/en/") ? "en_blog" : "blog", url: `${prefix}${direct.slug}`, post: direct };
  }

  for (const [segment, typeName] of [
    ["/en/tests/", "en_test"],
    ["/tests/", "test"],
    ["/en/medicines/", "en_medicine"],
    ["/medicines/", "medicine"],
    ["/en/symptoms/", "en_symptom"],
    ["/symptoms/", "symptom"],
    ["/en/consultants", "en_consultants"],
    ["/consultants/", "consultants"],
  ]) {
    if (cleanUrl.includes(segment)) {
      const pathname = cleanUrl.replace(/^https?:\/\/[^/]+/, "").split(/[?#]/)[0];
      return { type: typeName, url: pathname, post: null };
    }
  }

  const flagship = FLAGSHIP_ENGLISH_TARGETS.find(
    (f) => normalizePhrase(f.query) === normalizePhrase(query)
  );
  if (flagship) {
    const slug = flagship.targetUrl.replace(/^\/blog\//, "");
    const post = posts.find((p) => p.slug === slug);
    if (post) return { type: "blog", url: flagship.targetUrl, post };
  }

  // Check diagnostic tests, medicines, symptoms, and doctors before falling back to blog posts
  const normQ = normalizePhrase(query);
  const queryTokens = normQ.split(" ").filter((t) => t.length >= 2);

  for (const test of corpus.tests || []) {
    const hay = normalizePhrase(`${test.slug.replace(/-/g, " ")} ${test.nameEn} ${test.nameBn}`);
    if (normQ.length >= 3 && hay.includes(normQ)) {
      return { type: "test", url: `/tests/${test.slug}`, post: null };
    }
  }

  for (const med of corpus.medicines || []) {
    const hay = normalizePhrase(
      `${med.slug.replace(/-/g, " ")} ${med.genericNameEn || ""} ${med.genericNameBn || ""} ${(med.brandNamesEn || []).join(" ")}`
    );
    if (normQ.length >= 3 && hay.includes(normQ)) {
      return { type: "medicine", url: `/medicines/${med.slug}`, post: null };
    }
  }

  for (const sym of corpus.symptoms || []) {
    const hay = normalizePhrase(`${sym.slug.replace(/-/g, " ")} ${sym.nameEn} ${sym.nameBn}`);
    if (normQ.length >= 3 && hay.includes(normQ)) {
      return { type: "symptom", url: `/symptoms/${sym.slug}`, post: null };
    }
  }

  // Score all blog posts by token overlap on slug, titleEn, titleBn, metaKeywords, and tags
  let best = null;
  let bestScore = 0;

  for (const post of posts) {
    const c = post.contentPayload || post;
    const slugHay = normalizePhrase(post.slug.replace(/-/g, " "));
    const titleHay = normalizePhrase(`${c.metaTitle || ""} ${post.titleEn || ""} ${post.titleBn || ""}`);
    const kwHay = normalizePhrase([...(c.metaKeywords || []), ...(c.tags || [])].join(" "));

    let score = 0;
    if (slugHay.includes(normQ)) score += 30;
    if (titleHay.includes(normQ)) score += 25;
    if (kwHay.includes(normQ)) score += 20;

    for (const tok of queryTokens) {
      const stem = tok.endsWith("s") && tok.length > 4 ? tok.slice(0, -1) : tok;
      if (slugHay.includes(stem)) score += 4;
      if (titleHay.includes(stem)) score += 3;
      if (kwHay.includes(stem)) score += 2;
    }
    if (score > bestScore) {
      bestScore = score;
      best = post;
    }
  }

  if (best && bestScore >= 8) {
    return { type: "blog", url: `/blog/${best.slug}`, post: best };
  }
  return { type: "unmapped", url: cleanUrl || "(route manually)", post: null };
}

/**
 * Checks whether a blog post contains the target English phrase in all 4 TODO-788 slots:
 * metaTitle, metaDescription, firstParagraph (intro/BLUF), and faqs.
 */
export function auditPostPhraseCoverage(post, targetPhrase) {
  const c = post.contentPayload || post;
  const metaTitleText = c.metaTitle || post.titleEn || post.titleBn || "";
  const metaDescText = c.metaDescription || post.excerptEn || post.excerptBn || "";
  const firstParaText = `${(c.introParagraphsBn || [])[0] || ""} ${c.geoAnswerCapsule?.directAnswerEn || ""}`;
  const faqText = (c.faqs || [])
    .map((f) => `${f.questionEn || ""} ${f.answerEn || ""} ${f.questionBn || ""}`)
    .join(" ");

  const checks = {
    explicitMetaTitleSet: Boolean(c.metaTitle && String(c.metaTitle).trim().length > 0),
    explicitMetaDescSet: Boolean(c.metaDescription && String(c.metaDescription).trim().length > 0),
    metaTitleHasPhrase: containsQueryTokens(metaTitleText, targetPhrase),
    metaDescHasPhrase: containsQueryTokens(metaDescText, targetPhrase),
    introHasEnPhrase: containsQueryTokens((c.introParagraphsBn || [])[0] || "", targetPhrase),
    firstParaOrBlufHasPhrase: containsQueryTokens(firstParaText, targetPhrase),
    faqsHavePhrase: containsQueryTokens(faqText, targetPhrase),
  };

  const missingPlacements = [];
  if (!checks.explicitMetaTitleSet || !checks.metaTitleHasPhrase) missingPlacements.push("metaTitle");
  if (!checks.explicitMetaDescSet || !checks.metaDescHasPhrase) missingPlacements.push("metaDescription");
  if (!checks.introHasEnPhrase) missingPlacements.push("introParagraphsBn[0]");
  if (!checks.faqsHavePhrase) missingPlacements.push("faqs");

  return {
    slug: post.slug,
    targetPhrase,
    checks,
    missingPlacements,
    isFullyOptimized: missingPlacements.length === 0,
  };
}

/**
 * Verifies Google Business Profile (GBP) category & pillar alignment across config + layout.tsx.
 */
export function auditGbpAlignment(projectRoot) {
  const gbpPath = path.join(projectRoot, "src/lib/seo/gbpConfig.ts");
  const layoutConfigPath = path.join(projectRoot, "src/lib/seo/rootLayoutConfig.ts");
  const rootShellPath = path.join(projectRoot, "src/components/layout/AppRootShell.tsx");
  const bnLayoutPath = path.join(projectRoot, "src/app/(bn)/layout.tsx");
  const enLayoutPath = path.join(projectRoot, "src/app/(en)/layout.tsx");
  const issues = [];

  if (!fs.existsSync(gbpPath)) {
    issues.push("Missing src/lib/seo/gbpConfig.ts");
    return { ok: false, issues, categories: [], pillars: [] };
  }
  const gbpSource = fs.readFileSync(gbpPath, "utf8");
  const layoutConfigSource = fs.existsSync(layoutConfigPath) ? fs.readFileSync(layoutConfigPath, "utf8") : "";
  const rootShellSource = fs.existsSync(rootShellPath) ? fs.readFileSync(rootShellPath, "utf8") : "";

  for (const cat of REQUIRED_GBP_CATEGORIES) {
    if (!gbpSource.includes(`"${cat}"`)) {
      issues.push(`GBP category '${cat}' missing in src/lib/seo/gbpConfig.ts`);
    }
  }
  for (const pillar of REQUIRED_GBP_PILLARS) {
    if (!gbpSource.includes(`"${pillar}"`)) {
      issues.push(`GBP primary pillar URL '${pillar}' missing in src/lib/seo/gbpConfig.ts`);
    }
  }
  if (!layoutConfigSource.includes("buildGbpMedicalBusinessExtensions")) {
    issues.push("src/lib/seo/rootLayoutConfig.ts does not inject buildGbpMedicalBusinessExtensions into MedicalBusiness JSON-LD");
  }
  if (!rootShellSource.includes("buildGlobalJsonLd")) {
    issues.push("src/components/layout/AppRootShell.tsx does not inject buildGlobalJsonLd");
  }
  if (!fs.existsSync(bnLayoutPath) || !fs.existsSync(enLayoutPath)) {
    issues.push("Missing dual root layouts: src/app/(bn)/layout.tsx or src/app/(en)/layout.tsx");
  }

  return {
    ok: issues.length === 0,
    issues,
    categories: REQUIRED_GBP_CATEGORIES,
    pillars: REQUIRED_GBP_PILLARS,
  };
}

/**
 * Submits URL batches to IndexNow endpoints (up to 10,000 URLs per payload).
 */
export async function submitIndexNowBatch(urls, { siteUrl, key, dryRun = true }) {
  const uniqueUrls = [...new Set(urls.map((u) => (u.startsWith("http") ? u : `${siteUrl}${u}`)))];
  const host = new URL(siteUrl).hostname;
  const keyLocation = `${siteUrl}/api/indexnow`;

  if (dryRun) {
    return {
      dryRun: true,
      host,
      keyLocation,
      submittedCount: uniqueUrls.length,
      urls: uniqueUrls,
    };
  }

  const payload = {
    host,
    key,
    keyLocation,
    urlList: uniqueUrls.slice(0, 10000),
  };

  const results = [];
  for (const endpoint of INDEXNOW_ENDPOINTS) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "User-Agent": "HealthClub-GscCtrLoop/1.0",
        },
        body: JSON.stringify(payload),
      });
      results.push({ endpoint, status: res.status, ok: res.ok || res.status === 202 });
    } catch (err) {
      results.push({
        endpoint,
        status: 0,
        ok: false,
        error: err instanceof Error ? err.message : String(err),
      });
    }
  }

  return {
    dryRun: false,
    host,
    keyLocation,
    submittedCount: payload.urlList.length,
    results,
  };
}
