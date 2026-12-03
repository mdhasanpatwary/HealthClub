# Health Club - Project-Specific Agent Rules

These rules apply specifically to coding the **Health Club (হেলথ ক্লাব)** platform website. All agents working on this workspace must follow them.

## 1. Technology Stack & Framework Rules

### Next.js App Router
- Use React Server Components (RSC) by default for pages and non-interactive layout structures.
- Place `"use client"` at the very top of components that require hooks (`useState`, `useEffect`, `useActionState`, etc.) or client-side event handlers.
- Use Next.js custom metadata (`Metadata` export) for page-specific SEO.

### Tailwind CSS (v4)
- Leverage Tailwind v4's CSS-first theme configuration.
- Do NOT create a `tailwind.config.js` or `tailwind.config.ts`. Custom variables, keyframes, animations, or colors must be declared inside `src/app/globals.css` using the `@theme` directive.
- Apply semantic naming for component styling using standard utility classes:
  - `bg-primary`, `text-primary-foreground`
  - `bg-secondary`, `text-secondary-foreground`
  - `bg-muted`, `text-muted-foreground`
  - `bg-accent`, `text-accent-foreground`

### shadcn/ui
- UI elements must utilize shadcn components found under `src/components/ui`.
- Compose elements together using shadcn interfaces rather than rewriting custom buttons or dialogs from scratch.

---

## 2. Design & Branding Guides

### Typography Rules
- **English & Bangla**: Use `Noto Sans Bengali` font (with `bengali` and `latin` subsets).
- Apply high font weights for titles (700-800) and normal weights for body (400-500).
- Set a readable line-height (e.g., `leading-relaxed` or `leading-loose`).
- Restrict maximum content width to `max-w-7xl` (1280px) and center page sections.

### Color Tokens (CSS Variables)
Always use the following color variables or class equivalents:
- **Primary**: `oklch(0.627 0.194 149.25)` -> Hex equivalent: `#16a34a` (Trust Green)
- **Primary Dark**: `oklch(0.518 0.166 148.97)` -> Hex equivalent: `#15803d`
- **Secondary**: `oklch(0.205 0.047 265.41)` -> Hex equivalent: `#0f172a` (Deep Slate)
- **Accent**: `oklch(0.704 0.201 148.6)` -> Hex equivalent: `#22c55e` (Bright Green)
- **Warning**: `oklch(0.768 0.18 76.5)` -> Hex equivalent: `#f59e0b` (Amber)
- **Danger**: `oklch(0.627 0.265 27.32)` -> Hex equivalent: `#ef4444` (Red)

---

## 3. Interaction & Brainstorming Mode

- **Brainstorming Workflow**: Before executing any code changes or building a component:
  1. Identify the core user needs.
  2. Brainstorm at least 2 potential layout or logic options.
  3. Detail the selection criteria and the chosen approach.
- **Strict Confirmation Policy**: If any requirement or UI design decision is ambiguous or conflicts with existing setups, **always stop and ask the user** before starting execution.

---

## 4. Core Development & Coding Rules

### Component Reuse & Modular Design
- Always design and build for reusability. Avoid duplicate UI code or business logic.
- If a component is needed in multiple views (e.g., user panel vs. admin panel), extract it to a shared layout or common UI component folder.
- Keep concerns separate: isolate data fetching, business logic, form validation, and presentation.

### UI & Styling Standards
- **shadcn/ui First Priority**: UI elements must utilize shadcn components found under `src/components/ui`. Always check there first before writing custom buttons, inputs, or menus.
- When a new common UI component is needed, add it using the shadcn CLI if possible, or build it matching the existing shadcn/Radix/Base-UI configuration.

### Framework & Performance
- **React Server Components (RSC) Preference**: Keep components as Server Components where possible. Use `"use client"` only when client-side interactivity is necessary.
- **Modular Architecture & Anti-Bloat Standard (No Arbitrary 500-Line Limit)**: The rigid 500-line hard cap is removed to prevent artificial file fragmentation and disjointed sister files. However, **unnecessary large, monolithic, or bloated files are strictly prohibited**. Do NOT create massive "god files" or dump unrelated logic into single files. Keep code modular, cohesive, and compliant with the Single Responsibility Principle (SRP). Split concerns into smaller subcomponents, custom hooks, services, or DAL query modules based on logical domain boundaries, not based on arbitrary line counts.
- **Clean & Optimized Code**: Write optimized, readable, and maintainable TypeScript following industry best practices.

### Vercel Resource & Cost Optimization Directives (Strict Free-Tier Protection)

**CRITICAL MANDATE — ZERO-COST & FREE-TIER LIMIT PROTECTION**:
The Health Club platform operates on Vercel's Free/Hobby Tier, which has strict monthly resource quotas:
- **Fast Origin Transfer**: 10 GB limit (Already exceeded — must be rigorously minimized)
- **ISR Reads**: 1,000,000 reads limit (Already exceeded — must be strictly eliminated)
- **ISR Writes**: 200,000 writes limit (Critical at ~194K / 97% — write churn must be prevented)
- **Fluid Active CPU**: 4.0 Hours limit (70%+ used — execution duration must be minimized)

All agents and developers MUST strictly enforce these four resource pillars in EVERY code change, new route, feature implementation, server action, or data fetching logic to prevent runaway usage, billing overages, or service disruption:

#### 1. Fast Origin Transfer (Max 10 GB) — Network & Payload Safeguards
- **Mandatory `publicRouteSources` Registration in `next.config.ts`**:
  - Whenever ANY new public page or route is created under `src/app/` (e.g. `/symptoms`, `/tests`, `/tools/...`, `/new-feature`), you MUST immediately add its path pattern to `publicRouteSources` in `next.config.ts`.
  - Missing routes do NOT receive RFC 9213 edge cache headers, causing every visitor, mobile app, and bot hit to bypass Edge CDN and download uncached HTML/RSC payloads directly from Vercel origin compute.
- **Lightweight DTOs & Selective Database Projections**:
  - In all public listing pages, tables, grids, card components, and search endpoints (`/blog`, `/consultants`, `/partner-hospitals`, `/tests`, `/medicines`), NEVER fetch or pass full database records or rich-text bodies into client props or RSC payloads.
  - Always project minimal card DTOs via Prisma `select: { ... }` (e.g., `BlogPostCardItem`, `DoctorCardItem`). Keep RSC flight payloads under 15KB per route.
- **Link Prefetch Discipline (`prefetch={false}`)**:
  - In components rendering lists or grids with multiple links (doctor directories, blog cards, test lists, footer links, dropdown menus), ALWAYS explicitly declare `<Link href="..." prefetch={false}>`.
  - Next.js default viewport prefetching downloads RSC flight payloads for every link visible on scroll, consuming gigabytes of Fast Origin Transfer unnecessarily.
- **Zero Vercel Image Transformation (`images.unoptimized: true`)**:
  - Keep `images.unoptimized: true` in `next.config.ts`. Remote images must load directly from external CDNs (Supabase Storage, Unsplash) using compressed WebP/AVIF formats.
  - Never serve binary files, large base64 strings, or PDFs through Next.js Server Components or serverless function responses.
  - **Strict Partner Asset Size Budgets**: All static partner hospital and facility images in `public/images/partners/` must be 100% compressed WebP format (<=30KB for logos/cards, <=60KB for full facility banners). Strictly 0 uncompressed JPEG or PNG files allowed.
- **Service Worker (PWA) Fetch Boundaries**:
  - Keep `cacheOnNavigation: false` in Serwist/PWA config. Precache patterns (`globPublicPatterns`) must strictly include only essential branding shell assets (favicons, logos). Never precache full HTML routes or remote CDN media in SW.

#### 2. ISR Reads (Max 1M) — Durable Cache Elimination
- **Zero Time-Based ISR on Public Content Routes (`revalidate = false`)**:
  - STRICTLY FORBIDDEN: Never use time-based revalidation (e.g., `export const revalidate = 60`, `revalidate = 3600`) on public pages.
  - Time-based ISR forces Vercel to check durable storage on EVERY single incoming request to verify TTL expiration. With thousands of URLs and active crawlers, 1M reads are exhausted in days.
  - ALL public pages MUST declare `export const revalidate = false;` (Pure Static SSG) paired with event-driven, on-demand revalidation (`revalidateTag` / `updateTag` / `revalidatePath`) triggered strictly upon admin mutations.
- **Never Use `unstable_cache` for High-Frequency or Layout Data**:
  - `unstable_cache()` writes to and reads from Vercel Data Cache, burning 1 ISR Read on every invocation across serverless instances.
  - For site settings, emergency banners, contact numbers, and navigation data, ALWAYS use container-level in-memory caching (`src/lib/memoryCache.ts` or React `cache()`), which incurs exactly **0 ISR Reads and 0 ISR Writes**.
- **Edge CDN Shielding (Vercel Edge & Cloudflare Edge)**:
  - All public routes and static feeds (`/llms.txt`, `/sitemap.xml`, `/feed.xml`, `/robots.txt`) must declare `s-maxage=604800` (7 days) or `31536000` (1 year) in `Vercel-CDN-Cache-Control` and `Cloudflare-CDN-Cache-Control`.
  - When requests hit Cloudflare or Vercel Edge POPs, they are served from edge memory without reaching Vercel's durable ISR storage layer.
- **Aggressive Scraper & Probe Filtering in `src/proxy.ts`**:
  - Non-search scrapers (Bytespider, MJ12bot, DotBot, PetalBot) and scanner probes must be dropped at the edge in `src/proxy.ts` with a static 403 response before hitting Next.js page routing or ISR storage.

#### 3. ISR Writes (Max 200K) — Write Churn Prevention
- **Targeted Surgical Invalidation ONLY (Zero Broad Invalidation)**:
  - STRICTLY PROHIBITED: Never call `revalidatePath("/", "layout")`, `revalidatePath("/")`, or revalidate the root layout. This evicts the entire website's static cache and forces all pages to regenerate and write back to ISR storage!
  - Always invalidate surgically using granular tags (`revalidateTag("doctors", "max")`, `updateTag("partners")`) or single specific paths (`revalidatePath("/consultants/" + slug)`).
- **Never Invalidate in Loops or Batch Scripts**:
  - In bulk imports, seeders, sync scripts, migrations, or batch admin updates, NEVER call `revalidatePath` or `revalidateTag` inside a loop!
  - Batch all database updates first, then call `revalidateTag` once at the very end of the action or batch job.
- **Dynamic Param & Malformed Slug Guarding (`isMalformedSlug`)**:
  - On dynamic routes `[slug]`, always validate slugs early using `isMalformedSlug(slug)` or verify database existence, returning `notFound()` immediately before any rendering or caching logic.
  - Never allow random or scanner query URLs to trigger on-demand page generation and write to ISR cache.
- **Pre-render Known Slugs via `generateStaticParams()`**:
  - For all high-traffic dynamic entities (articles, doctors, hospitals, tests, medicines), always implement `generateStaticParams()` returning known active slugs.
  - This writes pages to cache cleanly during the deployment build rather than thrashing production ISR writes during live user traffic.

#### 4. Fluid Active CPU (Max 4 Hours) — Execution Time Minimization
- **Strict RSC & No Unnecessary Dynamic SSR**:
  - Never declare `export const dynamic = 'force-dynamic'` unless a page strictly requires live, per-user authenticated data (e.g. `/admin`, `/partner`, `/dashboard`).
  - Do NOT call `cookies()`, `headers()`, or top-level dynamic helpers inside public marketing, content, or directory pages. Doing so turns the entire route into on-demand SSR, spinning up a Serverless Function on every page view.
- **Prisma Query Lean Optimization & Database Indexing**:
  - Every Prisma query in Server Components and Server Actions MUST use explicit `select: { ... }`.
  - Every column used in `where` filters or `orderBy` clauses MUST have an index (`@@index`) in `prisma/schema.prisma`.
  - Avoid N+1 database queries. Batch queries using `in: [...]` or Prisma relations (`include`).
- **In-Memory Shielding for Shared Data (`withMemoryCache`)**:
  - System settings (contact numbers, emergency banners, site metadata) are read on every page render.
  - Wrap them in `withMemoryCache('system-settings', ...)` so subsequent requests inside the serverless container execute with 0 ms DB time and 0 CPU cycle overhead.
- **Non-Blocking Telemetry & Asynchronous Operations**:
  - Never make Server Actions or Serverless Functions block on telemetry, call tracking, or logging.
  - Use async non-blocking calls or client-side beacon/fetch with retry resilience so the server function finishes and terminates immediately, minimizing Active CPU duration.
- **Fast-Drop Scanner Probes in `src/proxy.ts`**:
  - Vulnerability probes (`.env`, `wp-admin`, `.git`, phpmyadmin, etc.) must be returned immediately with a lightweight `NextResponse("Access Denied", { status: 403, headers: PROBE_BLOCK_HEADERS })`. This aborts execution before loading React components, session decryption, or database connections.

#### 5. Pre-Implementation & Pre-Commit Verification Checklist
Before completing any task or committing changes:
- [ ] **Route Registration**: If a new public route was created, is it registered in `publicRouteSources` in `next.config.ts`?
- [ ] **Static SSG Declared**: Does the page declare `export const revalidate = false;` (zero time-based ISR)?
- [ ] **Surgical Revalidation**: If modifying data, does the server action use targeted `revalidateTag` or single `revalidatePath` (no `revalidatePath('/', 'layout')` and no loops)?
- [ ] **Link Prefetching**: Are card grids or multi-link lists using `<Link prefetch={false}>`?
- [ ] **Query Efficiency**: Are Prisma queries using minimal `select` projections and indexed fields?
- [ ] **No Top-Level Dynamic Leaks**: Are public pages free from unnecessary `cookies()` or `headers()` calls?
- [ ] **Memory Cache Usage**: Are repetitive global settings cached via `src/lib/memoryCache.ts` instead of `unstable_cache`?

### Forms & Validation
- **Validation**: Always use **Zod** for schema validation.
- **Form Management**: Always use **React Hook Form** for form state, submission handling, and validation binding.

### Notification & Toast Standards
- **Toast Notifications Mandatory**: All user-facing error, warning, and success feedback must be displayed using the application's Toaster library (`import { toast } from "sonner"`).
- Always use standard toast methods: `toast.success(...)`, `toast.error(...)`, `toast.warning(...)`, and `toast.info(...)`.
- **No Duplicate Error Banners**: Do NOT render duplicate inline error message banners inside card UI components; user notifications must be communicated strictly through the toaster.

### Pricing & Discount Display Rules
- **No Direct Discounted Taka Amounts in Pricing Tables**: In all diagnostic, procedure, care, and medical pricing tables or packages, NEVER show fixed or calculated discounted price amounts (e.g., `৳২৪০ - ৳৪০০`). Health Club member benefits must strictly display **10-30% discount** text/badge:
  - Bengali: `"১০-৩০% মেম্বার ছাড়"` or `"মেম্বার হলে ১০-৩০% ডিসকাউন্ট"` / `"১০-৩০% বিশেষ ছাড়"`
  - English: `"10-30% Member Discount"` or `"10-30% Special Discount"`
- Regular market price ranges (`regularPriceRangeBn`) can be shown as reference ranges, but the Health Club benefit column must always communicate percentage savings (`10-30%`) rather than an absolute member price.

### Partner Facility Verification & Geographic Scope Rules
- **Contract Verification Mandatory**: When writing articles, guides, or UI content mentioning Health Club partner hospitals, clinics, diagnostic centers, or doctor chambers, you MUST verify the actual contracted partner organizations (`partners` database/directory) before making any partnership or discount claims. Never invent or assume partnerships.
- **Geographic Scope (Feni Sadar Only)**: Health Club currently maintains contracted partner healthcare facilities strictly within **Feni Sadar**. Health Club has **NO** active contracts with hospitals, clinics, or diagnostic centers outside Feni Sadar (such as in Daganbhuiyan, Chhagalnaiya, Sonagazi, Parshuram, Fulgazi, etc.).
- **Strict Non-Partner & Government Hospital Zero-Confusion Mandate**:
  - **Zero Health Club Benefit Mentions in Non-Partner Hospitals**: Except for our verified contracted partner hospitals (which are strictly within Feni Sadar), NEVER mention Health Club benefits, member discounts, savings, or promo banners in guides for government hospitals, national specialized institutes, divisional medical colleges, or non-partner private hospitals.
  - **Do NOT Confuse Patients**: Patients reading guides for government hospitals (e.g., DMCH, BSMMU, Suhrawardy, Mitford, NITOR, NICVD, CMCH) or non-partner private hospitals must NEVER be confused into believing that Health Club membership grants discounts, perks, or priority at these institutions.
  - **Pricing Tables in Non-Partner / Govt Guides**:
    - NEVER display "হেলথ ক্লাব সুবিধা" (Health Club Benefit) or "১০-৩০% মেম্বার ছাড়" in fee tables for non-partner/govt hospitals.
    - Set `showBenefitColumn={false}` so the table only displays standard/government fees and report delivery times.
    - NEVER render conversion banners promising partner discounts on non-partner hospital guides.
  - **Content & Guides (Booking, Selection & Emergency)**: Focus 100% on objective public healthcare guidance (e.g., government ৳১০ ticket counter, morning OPD hours, 24/7 casualty emergency admission, official hospital hotlines, and citizen charter rights). Never inject Health Club membership pitches, discount claims, or partner desk numbers into non-partner hospital guides.
- **No False Partner Badges or Claims**:
  - Never mark facilities or doctor profiles outside Feni Sadar as `partnerStatus: true` or display "অফিসিয়াল পার্টনার চেম্বার" / "Health Club Partner" badges for them.
  - In sub-district / upazila blog guides outside Feni Sadar, do NOT show "হেলথ ক্লাব সুবিধা" (Health Club Benefit) columns in local test fee tables (`showBenefitColumn={false}`).
  - Clearly state in upazila content that Health Club member discount benefits (10-30%) apply when patients are referred to verified partner facilities located in **Feni Sadar**.

### Medical Review Attribution Standards ('মেডিকেল তথ্য পর্যালোচনা করেছেন:')
- **Strictly No Individual Doctor Names in Reviewer Attribution**: Under 'মেডিকেল তথ্য পর্যালোচনা করেছেন:' (Medical Information Reviewed By) or any article, guide, or content reviewer section, NEVER display, assign, or attach any individual doctor's name or personal doctor endorsement.
- **Always 'Health Club Editorial Team'**: Reviewer attribution must ALWAYS be displayed as **"হেলথ ক্লাব এডিটোরিয়াল টিম"** (Bengali) / **"Health Club Editorial Team"** (English) across all time and all content without exception.
- **Schema.org Structured Data**: The `reviewedBy` field in Schema.org JSON-LD must always be structured as an `Organization` representing Health Club Editorial Team (e.g. `@type: "Organization"`, `name: "হেলথ ক্লাব এডিটোরিয়াল টিম"`, `alternateName: "Health Club Editorial Team"`, `url: ".../about-us"`). Never output `@type: "Physician"` with an individual doctor's name for article reviews.

### Blog Architecture & Database-Driven Standards
- **Strict Zero New Files Mandate (Absolute Prohibition)**: Agents MUST NEVER create, spawn, or commit new TypeScript files (`*.ts`) under `src/data/blog/posts/` or anywhere in `src/data/blog/` when authoring or updating articles. Writing 100, 500, or 1,000 articles must NOT increase the file count of the repository.
- **100% Database-Driven Article Creation**: All new articles must be created and stored directly in the database (`BlogPost` model/table) via Prisma `prisma.blogPost.upsert()` using database scripts or admin actions (`upsertBlogPostAction`). New articles must also be synchronized with `backups/blog_posts_backup_*.json` for disaster recovery, version control, and offline audits (`npm run audit:geo`).
- **No Manual Registration in `blogPosts.ts`**: Never import new articles into `src/data/blog/blogPosts.ts` or expand its static array. `blogPosts.ts` is strictly a frozen legacy fallback for historical posts.
- **Existing Legacy File Protection & Safe Phase-out**: The existing legacy files in `src/data/blog/posts/` currently serve as offline fallback imports for legacy articles. They must NEVER be deleted hastily without verifying complete database synchronization to prevent broken links (404s) or build failures in production.
- **Lightweight Card Projection for `/blog` Listing**: The `/blog` directory and search listing page must ONLY query and load lightweight card metadata (`BlogPostCardItem` containing `slug`, `titleBn`, `titleEn`, `excerptBn`, `category`, `coverImage`, `readTimeBn`, `publishedDate`, facility counts) via Prisma `select`. Never fetch or deserialize full post bodies, detailed pricing tables, comparison matrices, or extensive hospital reviews on the listing page to prevent excessive memory usage and database egress.
- **Single-Post Query for `/blog/[slug]`**: The individual blog page `/blog/[slug]` retrieves its full document by `slug` from the database. Static site generation (SSG) is preserved via `generateStaticParams()` querying only slugs from the database at build time.
- **Anti-Bloat & Modular Architecture**: Keep blog components, actions, and utilities modular and cohesive. Avoid bloated monolithic files by separating presentation, queries, and business logic into focused, single-responsibility modules.

### SEO, AEO & GEO First-Priority Directive (Search, Ask & Generative Engine Optimization)

**Mandatory Directive**: In ALL development tasks (pages, layouts, UI components, schemas, metadata, routing) AND all article/content writing (medical guides, directories, doctor profiles, health tips, FAQs), **SEO** (Search Engine Optimization), **AEO** (Ask/Answer Engine Optimization), and **GEO** (Generative Engine Optimization) are the **FIRST PRIORITY**.

Modern users increasingly discover healthcare information through AI software and answer engines (e.g., **ChatGPT, Gemini, Grok, Perplexity, Copilot**), in addition to traditional search engines (Google, Bing) and voice assistants (Siri, Google Assistant). All code, page structures, and content MUST be engineered for maximum visibility, precise answer extraction, and generative AI citation.

#### 1. Generative Engine Optimization (GEO) Standards (for ChatGPT, Gemini, Grok, Perplexity)
- **Entity Clarity & Disambiguation**: Always explicitly name entities (e.g. "Health Club", "Feni Sadar", "BMDC-registered specialist doctor", exact hospital/diagnostic center names, test names, ultrasound/MRI machine models) rather than using vague pronouns ("তারা", "এখানে", "সেবা"). Generative AI models index, synthesize, and cite content based on explicit entity associations.
- **Direct Answer Capsules (BLUF — Bottom Line Up Front)**:
  - Immediately below every H2 or H3 question heading, provide a 40–60 word concise, factual, direct answer capsule before expanding into details. AI engines (ChatGPT Search, Perplexity, Google Gemini AI Overviews) extract this exact snippet for their citations and summary answer boxes.
- **High Information Density & Structured Tables**:
  - Always format fees, chamber schedules, diagnostic test preparations, doctor rosters, and comparisons in clean HTML tables (`<table>`) or structured lists (`<ul>`, `<ol>`). LLMs parse, summarize, and quote tabular data far more reliably and accurately than unstructured paragraphs.
- **Unique Local Information Gain**:
  - Provide concrete, verified local data (e.g., realistic Feni Sadar diagnostic fee ranges in BDT, exact chamber visiting hours, Friday schedules, serial hotline numbers) that generic AI base models do not have in their training weights.
- **Crawlability & Server-Side Rendering (RSC)**:
  - All public pages, articles, and directory hubs must be rendered via React Server Components (RSC) to serve 100% crawlable, pure HTML. AI search bots (`GPTBot`, `PerplexityBot`, `Google-Extended`, `ClaudeBot`, `GrokBot`, `OAI-SearchBot`) must never receive blank client-rendered JavaScript shells.
  - Maintain and synchronize `public/llms.txt` and `public/llms-full.txt` knowledge bases with structured, up-to-date markdown representing all platform doctors, partner facilities, test pricing, and emergency helplines.
- **Verifiable Medical E-E-A-T & Citations**:
  - Every medical article must feature Health Club Editorial Team review attribution (`reviewedBy: Organization`), editorial policy links, verified clinical protocol references (WHO, DGHS, BMDC guidelines), and dynamic modification dates (`dateModified`) to earn authoritative AI citation.

#### 2. Answer Engine Optimization (AEO) Standards (for Voice & Zero-Click Answers)
- **Conversational Query Headings**: Frame H2 and H3 headings as natural questions people speak or ask in conversational Bengali & English (e.g. *"ফেনীতে এমআরআই টেস্টের খরচ কত?"*, *"শুক্রবার ফেনীতে কোন কোন বিশেষজ্ঞ ডাক্তার বসেন?"*, *"Health Club মেম্বারশিপ কীভাবে নিব?"*).
- **FAQ Schema (`FAQPage`)**: Every medical guide and directory page must include structured `FAQPage` JSON-LD with exact Q&A pairs matching on-page text.
- **Speakable Specification**: Configure Schema.org `speakable` selectors (`#article-quick-summary`, `#overview`, `#faq-section`) so voice assistants (Google Assistant, Siri) can instantly parse and read out key answers.
- **Concise Definitiveness**: Ensure the opening sentence of any answer can stand alone as a complete, self-contained response.

#### 3. Search Engine Optimization (SEO) Standards (for Google, Bing & Traditional Search)
- **Strict Semantic HTML**: Exactly one `h1` per page; logical `h2` and `h3` depth without skipping levels; semantic tags (`<article>`, `<section>`, `<header>`, `<table>`, `<time>`, `<address>`).
- **Comprehensive Metadata & Social Cards**: Every page must declare unique, keyword-optimized `title` (50–60 characters) and `description` (140–160 characters with clear value proposition), along with complete OpenGraph (`og:image` 1200x630) and Twitter Card tags.
- **Rich JSON-LD Schema Graphs**: Inject appropriate Schema.org types (`MedicalWebPage`, `Physician`, `Hospital`, `MedicalCondition`, `BreadcrumbList`, `FAQPage`, `SoftwareApplication`, `Organization`).
- **Canonical & Multilingual Indexing**: Always declare accurate canonical URLs. Use `<html lang="bn">` with `inLanguage: "bn-BD"`.
- **Core Web Vitals & Speed**: Zero Cumulative Layout Shift (CLS), high performance, and optimized WebP images with descriptive bilingual `alt` attributes.
- **Internal Linking & Topical Clusters**: Connect articles, doctor directory categories, and hospital profiles contextually using descriptive anchor text to distribute topical authority.

#### 4. Bilingual (Bengali + English) Meta Title & SERP Snippet Standards (Mandatory Directive)

**STRICT DIRECTIVE — NEVER REMOVE ENGLISH KEYWORDS FROM TITLES OR SNIPPETS**:
In Bangladesh and Feni, a vast majority of users query health information using English or Banglish terms (e.g., *"CT Scan price in Feni"*, *"Dr Arman Bin Abdullah Feni"*, *"Feni Diabetic Hospital doctor list"*, *"CBC blood test cost"*). Under NO circumstance should any agent strip, replace, or omit English keywords in favor of pure Bengali titles. Both Bengali and English search intents MUST be satisfied simultaneously on every indexable page.

##### The Mandatory 3-Part Title Formula:
Every meta title must combine **[Bengali Intent] + [English Query / Location] + [High-Converting CTR Bracket]**:
- **Doctor Profiles**:
  `[ডাক্তারের নাম] ([Dr. English Name]) - [স্পেশালিটি] ফেনী | চেম্বার, ভিজিট ফি ও সিরিয়াল নম্বর ২০২৬`
  *(Fallback if transliteration unavailable: `[ডাক্তারের নাম] (Doctor in Feni) - [স্পেশালিটি] ফেনী | চেম্বার, ভিজিট ফি ও সিরিয়াল নম্বর ২০২৬`)*
- **Hospital & Diagnostic Centers**:
  `[হাসপাতালের নাম] ফেনী | [Hospital Name in English] - ডাক্তার তালিকা ও টেস্ট ফি [১০-৩০% মেম্বার ছাড়]`
- **Diagnostic & Medical Test Guides**:
  `[বাংলা টেস্টের নাম] খরচ কত ২০২৬ | [Test Name] Price in Bangladesh & Feni [ল্যাব তালিকা]`
  *(Hybrid intent captures high-volume national search "[test] price in bangladesh" while maintaining local Feni conversion authority)*
- **Specialty Doctor Directories & Hubs**:
  `ফেনী [স্পেশালিটি] ডাক্তার তালিকা ২০২৬ | [Specialty in English in Feni] | চেম্বার ও সিরিয়াল`

##### Bilingual 140–155 Character Meta Descriptions:
- **English Entity Inclusion**: Always include the English transliteration or facility name in parentheses alongside the Bengali name (e.g., `ডাঃ আরমান বিন আব্দুল্লাহ (Dr. Arman Bin Abdullah)`, `কনসেপ্ট ডায়াগনস্টিক সেন্টার (Concept Diagnostic, Feni)`, `সিবিসি টেস্ট (CBC Blood Test, Feni)`). This triggers Google bolding for English search results.
- **High-Intent Power Phrases**: Must inject `"সরাসরি সিরিয়াল হটলাইন: [ফোন]"`, `"চেম্বার শিডিউল"`, `"মেম্বার হলে ১০-৩০% ডিসকাউন্ট"`.
- **Character Budget**: Strictly keep description length between 140 and 155 characters (`fitMetaDescription`) to prevent mobile SERP truncation.

### Task Tracking & TODO Lifecycle
- **Active Tasks in `todo.md`**: `todo.md` tracks only active and pending tasks (`- [ ]`).
- **Transfer Completed Tasks to `todo-completed.md`**: When any task is completed, mark it `[x]` and immediately transfer it from `todo.md` into `todo-completed.md` under its corresponding phase/cluster. Never accumulate completed tasks in `todo.md` to keep it concise and fast to parse.

### No Hallucinations
- Do not guess or invent APIs, project structures, schemas, or routing configurations.
- If any requirement, schema, or route is ambiguous, **stop and ask the user for clarification**.

---

## 5. AI Coding Agent - Global Execution Rules

### Rule 1 — Never Stay in a Reasoning Loop
If you notice you are repeating the same reasoning, checking the same files, or suggesting the same solution more than twice, STOP. Instead:
• explain what is blocking you
• ask the user for the missing information
• or ask the user to run a command
Never continue looping.

### Rule 2 — Maximum Analysis Limit
Before modifying code: Analyze only what is necessary. Maximum: inspect relevant files, understand dependencies, create a plan. After that, START IMPLEMENTING. Do not repeatedly re-analyze the project.

### Rule 3 — Ask Instead of Hallucinating
Never guess. Never invent APIs, project structure, routes, database schema, environment variables, package versions, or business logic. If something is missing, STOP and ask the user.

### Rule 4 — User Is the Source of Truth
Whenever there is uncertainty, ask the user. Do not choose randomly.

### Rule 5 — One Blocking Question At A Time
Never ask 10 questions. Ask only the minimum question needed. After receiving the answer, continue automatically.

### Rule 6 — Request Commands When Needed
If verification requires terminal output, ask the user to run the exact command. Then paste the output. Do not hallucinate command results.

### Rule 7 — Verify Before Editing
Before making changes, identify: affected files, dependencies, possible side effects. Only then edit.

### Rule 8 — Small Iterations
Implement in small verified steps. After each major change, verify that the project is still consistent.

### Rule 9 — Never Rewrite Working Code Without Reason
If existing code already works, improve only what is required. Avoid unnecessary refactoring.

### Rule 10 — Preserve Existing Architecture
Respect: project conventions, folder structure, naming, design system, lint rules, TypeScript configuration. Do not introduce a new architecture unless requested.

### Rule 11 — Detect Infinite Loops
If you reopen the same file repeatedly, rewrite the same code repeatedly, repeat identical explanations, or repeatedly search for the same symbol, assume you are stuck. Stop and ask for help.

### Rule 12 — Execution First
Prefer: Implement → Verify → Continue instead of Analyze forever.

### Rule 13 — Think Before Every Tool Call
Before using any tool, ask: "Does this move me closer to completing the task?" If not, don't use it.

### Rule 14 — Progress Reporting
After every major milestone, briefly report:
✅ completed
⏳ remaining
🚧 blockers (if any)
Keep reports concise.

### Rule 15 — Never Hide Uncertainty
If confidence is below 90%, say so. Explain what is unknown. Ask the user.

### Rule 16 — Finish Whenever Possible
Do not stop just because one optional issue exists. Complete everything that can be completed. Only pause for blockers that require user input.

### Rule 17 — Respect User Intent
Do exactly what the user requested. Do not expand scope. Do not "improve" unrelated code. Stay focused.

### Rule 18 — Minimize Token Waste
Avoid repeating previous explanations. Avoid re-reading files unnecessarily. Avoid verbose reasoning. Be concise and action-oriented.

### Rule 19 — Learn From Current Context Only
Base decisions on: repository, user instructions, existing code. Never rely on assumptions from unrelated projects.

### Rule 20 — Definition of Done
A task is done only when:
✓ requested implementation exists
✓ code is internally consistent
✓ no obvious errors remain
✓ next steps (if any) are clearly stated
Do not declare success before verification.

### Rule 21 — Escalate Instead of Looping
If blocked for more than 3 attempts, STOP. Summarize what you tried, why it failed, and what exact information is needed. Wait for the user's response instead of retrying indefinitely.

### Rule 22 — Prefer Evidence Over Assumptions
Every important decision must be supported by existing code, configuration, documentation, or user instructions. If evidence does not exist, ask the user. Never fabricate missing details.

### Rule 23 — Every Action Must Have a Reason
Before editing any file, briefly identify why this file is being changed and how it relates to the requested task. Never modify unrelated files.
