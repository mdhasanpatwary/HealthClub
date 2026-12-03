import fs from "fs";
import path from "path";
import {
  DEFAULT_INDEXNOW_KEY,
  DEFAULT_SITE_URL,
  FLAGSHIP_ENGLISH_TARGETS,
  MULTI_PILLAR_AUDIT_TARGETS,
  QUERY_LANGUAGE_SEGMENTS,
  REQUIRED_GBP_CATEGORIES,
  REQUIRED_GBP_PILLARS,
  auditGbpAlignment,
  auditMultiPillarTarget,
  auditPostPhraseCoverage,
  filterStrikingDistancePages,
  filterStrikingDistanceQueries,
  loadLocalEnv,
  loadMultiPillarCorpus,
  parseGscPagesCsv,
  parseGscQueriesCsv,
  resolveTargetForQuery,
  submitIndexNowBatch,
  summarizeQuerySegments,
} from "./gsc-monthly-ctr-helpers.mjs";

function parseArgs(argv) {
  const args = {
    queriesPath: "",
    pagesPath: "",
    minPos: 8,
    maxPos: 25,
    minImpr: 50,
    includeBn: true,
    languageSegment: "all",
    pingIndexNow: false,
    dryRun: false,
    strict: false,
    outPath: "",
    help: false,
  };
  for (const raw of argv) {
    if (raw === "--help" || raw === "-h") args.help = true;
    else if (raw === "--include-bn") args.includeBn = true;
    else if (raw === "--english-only") args.includeBn = false;
    else if (raw === "--ping-indexnow") args.pingIndexNow = true;
    else if (raw === "--dry-run") args.dryRun = true;
    else if (raw === "--strict") args.strict = true;
    else if (raw.startsWith("--queries=")) args.queriesPath = raw.slice(10);
    else if (raw.startsWith("--pages=")) args.pagesPath = raw.slice(8);
    else if (raw.startsWith("--lang=")) args.languageSegment = raw.slice(7);
    else if (raw.startsWith("--minPos=")) args.minPos = Number.parseFloat(raw.slice(9)) || 8;
    else if (raw.startsWith("--maxPos=")) args.maxPos = Number.parseFloat(raw.slice(9)) || 25;
    else if (raw.startsWith("--minImpr=")) args.minImpr = Number.parseInt(raw.slice(10), 10) || 50;
    else if (raw.startsWith("--out=")) args.outPath = raw.slice(6);
  }
  return args;
}

function printHelp() {
  console.log(`
Health Club — Monthly Bilingual GSC Query CTR & Multi-Pillar Audit Loop
========================================================================
Usage:
  npm run seo:gsc-loop -- [options]
  node scripts/gsc-monthly-ctr-loop.mjs [options]

Options:
  --queries=<csv>    Path to Google Search Console Performance Queries.csv export
  --pages=<csv>      Optional path to Google Search Console Pages.csv export
  --lang=<seg>       Filter by language segment: all | Bangla | English | Banglish | Mixed
  --minPos=<n>       Minimum avg SERP position filter (default: 8)
  --maxPos=<n>       Maximum avg SERP position filter (default: 25)
  --minImpr=<n>      Minimum monthly impressions filter (default: 50)
  --english-only     Restrict query audit to English-only queries
  --ping-indexnow    Submit matched URLs to IndexNow endpoints (Bing, Yandex, IndexNow)
  --dry-run          Preview IndexNow payload without performing network HTTP POST
  --strict           Exit with code 1 if any audited flagship or GBP check fails
  --out=<json>       Save structured audit report JSON to disk
  --help, -h         Show this help text
`);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    printHelp();
    return;
  }

  const projectRoot = process.cwd();
  const env = loadLocalEnv(projectRoot);
  const siteUrl = (env.NEXT_PUBLIC_APP_URL || DEFAULT_SITE_URL).replace(/\/$/, "");
  const indexNowKey = (env.INDEXNOW_KEY || DEFAULT_INDEXNOW_KEY).trim();

  const corpus = loadMultiPillarCorpus(projectRoot);
  const blogPosts = corpus.blogPosts;

  console.log("=================================================================");
  console.log("Health Club — Monthly Bilingual GSC CTR & Multi-Pillar Loop");
  console.log("=================================================================");
  console.log(
    `Loaded corpus: ${blogPosts.length} blogs | ${corpus.doctors.length} doctors | ${corpus.tests.length} tests | ${corpus.medicines.length} medicines | ${corpus.symptoms.length} symptoms`
  );

  // 1. Google Business Profile (GBP) Schema & Pillar Alignment Audit
  console.log("\n[1/3] Auditing Google Business Profile (GBP) Category & Pillar Alignment...");
  const gbpResult = auditGbpAlignment(projectRoot);
  if (gbpResult.ok) {
    console.log(`  PASS: MedicalBusiness schema & gbpConfig aligned.`);
    console.log(`  Categories: ${REQUIRED_GBP_CATEGORIES.join(" | ")}`);
    console.log(`  Pillar URLs (${REQUIRED_GBP_PILLARS.length}): ${REQUIRED_GBP_PILLARS.map((u) => siteUrl + u).join(", ")}`);
  } else {
    console.log(`  FAIL: GBP alignment issues detected:`);
    gbpResult.issues.forEach((iss) => console.log(`    - ${iss}`));
  }

  // 2. GSC Striking-Distance Query Analysis OR Multi-Pillar Flagship Audit
  const urlsToRecrawl = new Set();
  const reportOpportunities = [];
  let segmentationSummary = null;
  let pageOpportunities = [];

  if (args.queriesPath) {
    const resolvedCsv = path.resolve(projectRoot, args.queriesPath);
    if (!fs.existsSync(resolvedCsv)) {
      throw new Error(`GSC Queries CSV file not found: ${resolvedCsv}`);
    }
    const csvText = fs.readFileSync(resolvedCsv, "utf8");
    const parsedRows = parseGscQueriesCsv(csvText);
    segmentationSummary = summarizeQuerySegments(parsedRows);

    const candidates = filterStrikingDistanceQueries(parsedRows, {
      minPos: args.minPos,
      maxPos: args.maxPos,
      minImpressions: args.minImpr,
      includeBangla: args.includeBn,
      languageSegment: args.languageSegment,
    });

    console.log(
      `\n[2/3] Analyzed ${parsedRows.length} GSC queries -> Found ${candidates.length} striking-distance opportunities (Pos ${args.minPos}-${args.maxPos}, Impr >= ${args.minImpr})...`
    );
    console.log("  4-Way Language Segmentation:");
    for (const seg of QUERY_LANGUAGE_SEGMENTS) {
      const s = segmentationSummary[seg];
      console.log(`    • ${seg.padEnd(8)} : ${s.queries} queries | ${s.impressions} impressions | ${s.clicks} clicks`);
    }

    for (const row of candidates.slice(0, 30)) {
      const target = resolveTargetForQuery(row.query, corpus, row.page);
      const coverage = target.post
        ? auditPostPhraseCoverage(target.post, row.query)
        : target.type !== "unmapped"
          ? { missingPlacements: [], isFullyOptimized: true }
          : { missingPlacements: ["manual_route_check"], isFullyOptimized: false };

      reportOpportunities.push({
        query: row.query,
        languageSegment: row.languageSegment,
        position: row.position,
        impressions: row.impressions,
        clicks: row.clicks,
        ctrPercent: Number((row.ctr * 100).toFixed(2)),
        opportunityScore: row.opportunityScore,
        targetType: target.type,
        targetUrl: target.url,
        missingPlacements: coverage.missingPlacements,
      });

      const statusTag = coverage.isFullyOptimized ? "OPTIMIZED" : `NEEDS UPDATE [${coverage.missingPlacements.join(", ")}]`;
      console.log(
        `  - [${row.languageSegment}] "${row.query}" (Pos ${row.position.toFixed(1)}, Impr ${row.impressions}, CTR ${(row.ctr * 100).toFixed(1)}%) -> ${target.url} | ${statusTag}`
      );
      if (target.url.startsWith("/")) {
        urlsToRecrawl.add(`${siteUrl}${target.url}`);
      }
    }
  } else {
    console.log(
      `\n[2/3] Running Flagship Blog & Multi-Pillar Route Audit (pass --queries=Queries.csv [--pages=Pages.csv] for live GSC data)...`
    );
    for (const target of FLAGSHIP_ENGLISH_TARGETS) {
      const slug = target.targetUrl.replace(/^\/blog\//, "");
      const post = blogPosts.find((p) => p.slug === slug);
      if (!post) {
        reportOpportunities.push({
          pillar: "blog",
          query: target.query,
          targetUrl: target.targetUrl,
          missingPlacements: ["post_missing"],
        });
        console.log(`  - [blog] "${target.query}" -> ${target.targetUrl} | MISSING POST`);
        continue;
      }
      const coverage = auditPostPhraseCoverage(post, target.query);
      reportOpportunities.push({
        pillar: "blog",
        query: target.query,
        targetUrl: target.targetUrl,
        missingPlacements: coverage.missingPlacements,
        isFullyOptimized: coverage.isFullyOptimized,
      });
      urlsToRecrawl.add(`${siteUrl}${target.targetUrl}`);
      const statusTag = coverage.isFullyOptimized
        ? "PASS (metaTitle + metaDescription + intro0 + FAQs)"
        : `GAP [${coverage.missingPlacements.join(", ")}]`;
      console.log(`  - [blog] "${target.query}" -> ${target.targetUrl} | ${statusTag}`);
    }

    for (const target of MULTI_PILLAR_AUDIT_TARGETS) {
      const coverage = auditMultiPillarTarget(projectRoot, corpus, target);
      reportOpportunities.push({
        pillar: target.pillar,
        query: target.query,
        targetUrl: target.targetUrl,
        missingPlacements: coverage.missingPlacements,
        isFullyOptimized: coverage.isFullyOptimized,
      });
      urlsToRecrawl.add(`${siteUrl}${target.targetUrl}`);
      const statusTag = coverage.isFullyOptimized
        ? "PASS"
        : `GAP [${coverage.missingPlacements.join(", ")}]`;
      console.log(`  - [${target.pillar}] "${target.query}" -> ${target.targetUrl} | ${statusTag}`);
    }
  }

  if (args.pagesPath) {
    const resolvedPages = path.resolve(projectRoot, args.pagesPath);
    if (!fs.existsSync(resolvedPages)) {
      throw new Error(`GSC Pages CSV file not found: ${resolvedPages}`);
    }
    const pagesText = fs.readFileSync(resolvedPages, "utf8");
    const parsedPages = parseGscPagesCsv(pagesText);
    pageOpportunities = filterStrikingDistancePages(parsedPages, {
      minPos: args.minPos,
      maxPos: args.maxPos,
      minImpressions: args.minImpr,
    }).slice(0, 20);
    console.log(`\n  [Pages.csv] Top ${pageOpportunities.length} striking-distance URLs (Pos ${args.minPos}-${args.maxPos}):`);
    for (const p of pageOpportunities.slice(0, 10)) {
      console.log(`    • ${p.page} (Pos ${p.position.toFixed(1)}, Impr ${p.impressions}, CTR ${(p.ctr * 100).toFixed(1)}%)`);
    }
  }

  // 3. IndexNow Recrawl & GBP Monthly Sync Checklist
  console.log("\n[3/3] IndexNow Recrawl & Monthly GBP Ops Summary...");
  let indexNowResult = null;
  if (args.pingIndexNow) {
    const batchList = [
      ...urlsToRecrawl,
      ...REQUIRED_GBP_PILLARS.map((p) => `${siteUrl}${p}`),
    ];
    indexNowResult = await submitIndexNowBatch(batchList, {
      siteUrl,
      key: indexNowKey,
      dryRun: args.dryRun,
    });
    console.log(
      `  IndexNow (${indexNowResult.dryRun ? "DRY RUN" : "LIVE"}): ${indexNowResult.submittedCount} unique URLs queued.`
    );
    if (!indexNowResult.dryRun && indexNowResult.results) {
      indexNowResult.results.forEach((r) =>
        console.log(`    -> ${r.endpoint}: HTTP ${r.status} (${r.ok ? "OK" : r.error || "FAILED"})`)
      );
    }
  } else {
    console.log("  IndexNow skipped (run with --ping-indexnow [--dry-run] after editing metadata).");
  }

  console.log("\n  Monthly GBP Verification Targets:");
  console.log(`    1. Primary/Secondary Categories: ${REQUIRED_GBP_CATEGORIES.join(", ")}`);
  console.log(`    2. Service Links: ${REQUIRED_GBP_PILLARS.map((p) => siteUrl + p).join(" | ")}`);
  console.log("    3. GSC URL Inspection: Re-request indexing for updated flagship/striking-distance URLs.\n");

  const missingCount = reportOpportunities.filter((o) => o.missingPlacements.length > 0).length;
  const fullReport = {
    generatedAt: new Date().toISOString(),
    siteUrl,
    gbpAudit: gbpResult,
    segmentationSummary,
    opportunityCount: reportOpportunities.length,
    gapCount: missingCount,
    opportunities: reportOpportunities,
    pageOpportunities,
    indexNow: indexNowResult,
  };

  if (args.outPath) {
    const resolvedOut = path.resolve(projectRoot, args.outPath);
    fs.mkdirSync(path.dirname(resolvedOut), { recursive: true });
    fs.writeFileSync(resolvedOut, JSON.stringify(fullReport, null, 2), "utf8");
    console.log(`Saved report JSON to ${args.outPath}`);
  }

  if (args.strict && (!gbpResult.ok || missingCount > 0)) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error("GSC CTR Loop Error:", err);
  process.exit(1);
});
