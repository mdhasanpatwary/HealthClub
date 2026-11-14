# Health Club (হেলথ ক্লাব) — Master Implementation TODO List (Active Tasks)

> ### ⚡ PERMANENT CORE DIRECTIVE: SEO, AEO & GEO FIRST-PRIORITY ARCHITECTURE
> In **ALL code development** (pages, layouts, UI components, schemas, metadata, routing) AND **all article/content writing** (medical guides, directories, doctor profiles, health tips, FAQs), **SEO** (Google, Bing), **AEO** (Ask/Answer Engines: Siri, Google Assistant, voice search, position-zero snippets), and **GEO** (Generative Engine Optimization: ChatGPT, Gemini, Grok, Perplexity, Copilot) are the **STRICT FIRST PRIORITY**.
>
> Modern users increasingly discover healthcare and local medical services through AI software and answer engines. Every page, component, and guide must feature:
> 1. **GEO Readiness**: Explicit entity naming (Health Club, Feni Sadar, BMDC credentials), Direct Answer Capsules (BLUF: 40–60 word factual summaries under H2/H3s), high-density comparison tables, unique local information gain, pure server-rendered HTML (RSC) for AI scrapers (`GPTBot`, `PerplexityBot`, `Google-Extended`, etc.), and live `/llms.txt` / `/llms-full.txt` knowledge bases.
> 2. **AEO Readiness**: Conversational question headings (*"কী"*, *"কেন"*, *"কীভাবে"*, *"খরচ কত"*, *"কোথায় করাবেন"*), structured `FAQPage` schemas matching on-page text verbatim, and Schema.org `speakable` selectors for voice synthesis.
> 3. **SEO Excellence**: Single `h1`, strict semantic hierarchy, dynamic OpenGraph/Twitter cards, comprehensive JSON-LD schemas (`MedicalWebPage`, `Physician`, `Hospital`, `BreadcrumbList`), canonical indexing, and sub-second Core Web Vitals.
> 4. **Strict Business Integrity**: Health Club benefits must strictly display **"১০-৩০% মেম্বার ছাড়"** text/badges (NEVER calculated or fixed discounted Taka amounts). Contracted partner claims are strictly restricted to **Feni Sadar**. Strict **500-line code limit** per file.

> 📋 **Completed Tasks Archive**: All completed tasks (TODO-01 through TODO-474) have been moved to [todo-completed.md](todo-completed.md).
> ⚡ **Workflow Rule**: When any task in this file is completed, mark it `[x]` and transfer it to `todo-completed.md` under its respective phase/cluster to keep this file concise and fast to parse.

---

## 🚀 Phase 44: 101 Nationwide Generalized Healthcare & SEO Growth Articles (TODO-425 to TODO-525)

> ✅ **Phase 44 Complete**: All 101 articles (TODO-425 to TODO-525) successfully published, verified, and transferred to [todo-completed.md](todo-completed.md).

---

## 📈 Phase 45: High-Impression GSC Query CTR Optimization & Diagnostic Test Guides (TODO-526 to TODO-533)

> **Strategic Objective**: Convert high Google Search Console (GSC) impressions (CBC test: 923 imp, Thyroid: 736 imp, Varicocele: 637 imp, Cataract: 557 imp, Kidney: 484 imp, etc.) into organic clicks, top-3 SERP rankings, and Health Club member registrations. This is achieved by solving geographic intent mismatch, optimizing bilingual SERP snippets, publishing high-intent diagnostic pillar guides (100% database-driven), and injecting internal links from high-traffic directory hubs.

### 🎯 Group 1: CTR Revision for Existing High-Impression Diagnostic & Surgical Guides

- [ ] **TODO-526**: **Dual-Intent Title & Meta Snippet Optimization for Top Existing Diagnostic Posts**
  - **Target Guides**:
    1. `feni-blood-test-cbc-cost-guide` (923 imp, 0 clicks) -> Revise title to: `সিবিসি টেস্ট খরচ কত ২০২৬ | CBC Test Price in Bangladesh [সরকারি ও বেসরকারি ল্যাব রেট ও রিপোর্ট পড়ার নিয়ম]`
    2. `feni-thyroid-tsh-test-cost-guide` (1,068 combined imp across Thyroid & TSH, 0 clicks) -> Revise title to: `থাইরয়েড ও TSH টেস্ট খরচ কত ২০২৬ | Thyroid Test Price in Bangladesh [টেস্টের নিয়ম ও ল্যাব ফি]`
    3. `feni-kidney-creatinine-urea-test-guide` (690 combined imp across Kidney & Creatinine, 2 clicks) -> Revise title to: `কিডনি ও ক্রিয়েটিনিন টেস্ট খরচ কত ২০২৬ | Kidney Function Test Price in BD [স্বাভাবিক মান ও ল্যাব তালিকা]`
    4. `feni-lipid-profile-cholesterol-test-guide` (308 imp, 0 clicks) -> Revise title to: `লিপিড প্রোফাইল টেস্ট খরচ কত ২০২৬ | Lipid Profile Test Price in BD [কোলেস্টেরল চার্ট ও নিয়ম]`
    5. `feni-cataract-eye-surgery-cost-guide` (557 imp, 7 clicks - 1.2% CTR) -> Revise title to: `চোখের ছানি অপারেশন খরচ কত ২০২৬ | Cataract Surgery Cost in Bangladesh [ফ্যাকো ও লেন্সের দাম]`
    6. `feni-endoscopy-colonoscopy-test-cost-guide` (270+ combined imp) -> Revise title to: `এন্ডোস্কোপি ও কোলনোস্কোপি খরচ কত ২০২৬ | Endoscopy & Colonoscopy Cost in Bangladesh [ব্যথাহীন টেস্ট ও প্রস্তুতি]`
  - **Details**:
    - Update both static fallback files and database records (`BlogPost` table).
    - Ensure 140–155 character bilingual descriptions with explicit price ranges (e.g. সরকারি ৳১৫০-২০০, বেসরকারি ৳৩৫০-৬০০), test preparation hooks (খালি পেটের নিয়ম), and Health Club 10-30% member discount.

- [ ] **TODO-527**: **AEO / BLUF Answer Capsules & Structured Comparison Tables for Diagnostic Posts**
  - **Target Posts**: CBC, Thyroid, Kidney, Lipid, Endoscopy, Cataract.
  - **Details**:
    - Place 40–50 word concise direct answer capsules right under the main pricing H2 questions.
    - Format 4-column structured HTML tables comparing: `হাসপাতাল / ল্যাবের ধরন | পরীক্ষার নাম | আনুমানিক সাধারণ ফি (টাকা) | ডেলিভারি সময় | হেলথ ক্লাব মেম্বার সুবিধা (১০-৩০% মেম্বার ছাড়)`.
    - Validate FAQPage Schema with exact conversational queries from GSC (`সিবিসি টেস্ট করতে কত টাকা লাগে`, `থাইরয়েড পরীক্ষা করতে কত টাকা লাগে`, `কিডনি টেস্ট নাম এন্ড প্রাইস`).

### 🧬 Group 2: High-Impression Uncovered Diagnostic Clusters (100% Database-Driven)

- [ ] **TODO-528**: **Publish Semen Analysis & Male Fertility Test Guide (Database-Driven)**
  - **Target Queries**: `বীর্য পরীক্ষার খরচ কত`, `সিমেন এনালাইসিস টেস্ট খরচ বাংলাদেশ`, `শুক্রাণু টেস্ট করতে কত টাকা লাগে` (550+ impressions).
  - **Slug**: `semen-analysis-test-cost-bangladesh-guide`
  - **Bangla Title**: বীর্য পরীক্ষার খরচ ও সিমেন এনালাইসিস রিপোর্ট বোঝার উপায় ২০২৬ | Semen Analysis Test Price in Bangladesh [স্বাভাবিক মান ও প্রস্তুতি]
  - **English Title**: Semen Analysis Test Cost, Normal Sperm Count & Report Interpretation Guide in Bangladesh 2026
  - **Details**: Sperm count, motility, morphology, 3-5 days abstinence preparation, lab pricing in Bangladesh, and 10-30% member discount.

- [ ] **TODO-529**: **Publish Urine Routine Examination (R/E) & Culture Test Guide (Database-Driven)**
  - **Target Queries**: `ইউরিন টেস্ট খরচ`, `urine rme test খরচ কত`, `ইউরিন কালচার টেস্ট কেন করা হয়`, `প্রস্রাব পরীক্ষা কত টাকা লাগে` (700+ impressions).
  - **Slug**: `urine-rme-culture-sensitivity-test-cost-guide`
  - **Bangla Title**: প্রস্রাব পরীক্ষা (Urine R/E ও কালচার) খরচ ও রিপোর্ট গাইড ২০২৬ | Urine Test Price in Bangladesh [ইউটিআই ও পুঁজ কোষের লক্ষণ]
  - **English Title**: Urine R/E & Urine Culture Sensitivity Test Cost, UTI Signs & Normal Range in Bangladesh 2026
  - **Details**: Routine Examination (R/E) vs Culture & Sensitivity (C/S), Pus cells / RBC interpretation, sample collection rules (midstream urine), and 10-30% member discount.

- [ ] **TODO-530**: **Publish Liver Function Test (LFT), Jaundice & SGPT Guide (Database-Driven)**
  - **Target Queries**: `লিভার ফাংশন টেস্ট খরচ`, `জন্ডিস টেস্ট কত টাকা`, `sgpt পরীক্ষা খরচ`, `বাংলাদেশে লিভার টেস্ট খরচ কত` (650+ impressions).
  - **Slug**: `liver-function-lft-sgpt-jaundice-test-cost-guide`
  - **Bangla Title**: লিভার ফাংশন টেস্ট (LFT) ও জন্ডিস পরীক্ষার খরচ ২০২৬ | Liver Function & SGPT Test Price in BD [বিলিরুবিন ও নরমাল রেঞ্জ]
  - **English Title**: Liver Function Test (LFT), SGPT & Jaundice Test Cost Guide in Bangladesh 2026
  - **Details**: Serum Bilirubin, SGPT (ALT), SGOT (AST), Alkaline Phosphatase, Albumin, fatty liver warning signs, lab fee comparisons, and 10-30% member discount.

- [ ] **TODO-531**: **Publish Non-Invasive Cardiology (Echocardiogram & ECG) Guide (Database-Driven)**
  - **Target Queries**: `ইকো টেস্ট খরচ কত`, `ইকো পরীক্ষা কত টাকা`, `বাচ্চাদের ইকো টেস্ট খরচ কত`, `ইকোকার্ডিওগ্রাম খরচ` (400+ impressions).
  - **Slug**: `echocardiogram-echo-ecg-heart-test-cost-guide`
  - **Bangla Title**: ইকোকার্ডিওগ্রাম (ইকো) ও ইসিজি টেস্ট খরচ কত ২০২৬ | Echocardiogram (Echo) & ECG Test Price in Bangladesh [ল্যাব ও হার্ট গাইড]
  - **English Title**: 2D Color Doppler Echocardiogram (Echo) & ECG Test Cost in Bangladesh 2026
  - **Details**: 2D Color Doppler Echo, Pediatric Echo, ECG, ETT indications, government vs private cardiology hospital rates, and 10-30% member discount.

- [ ] **TODO-532**: **Publish EEG (Electroencephalogram) & Neurodiagnostic Test Guide (Database-Driven)**
  - **Target Queries**: `ইইজি টেস্ট খরচ কত`, `eeg টেস্ট করতে কত টাকা লাগে`, `বাংলাদেশে ইইজি টেস্টের দাম` (400+ impressions).
  - **Slug**: `eeg-electroencephalogram-test-cost-bangladesh-guide`
  - **Bangla Title**: ইইজি (EEG) টেস্ট খরচ কত ২০২৬ | EEG Test Price in Bangladesh [মৃগীরোগ, খিঁচুনি ও ঘুমের নিয়ম]
  - **English Title**: Electroencephalogram (EEG) Test Cost, Epilepsy Diagnosis & Preparation in Bangladesh 2026
  - **Details**: Routine EEG, Video EEG, Sleep Deprived EEG for seizure/epilepsy, patient preparation (head wash, sleep cycle), government vs top neuro lab pricing, and 10-30% member discount.

### 🔗 Group 3: Contextual Internal Linking & Topical Authority Transfer

- [ ] **TODO-533**: **Inject Contextual Diagnostic Referral Links into High-Traffic Directory Hubs**
  - **Target Pages**:
    - Hospital Directory Hubs (`ফেনী সদর হাসপাতাল ডাক্তারের তালিকা` — 464 imp, 34 clicks) -> Link to General Diagnostic & Blood Test Guides
    - Gynecologist Directory Hub (`ফেনীতে ভালো গাইনী ডাক্তার` — 271 imp, 24 clicks) -> Link to Urine R/E, CBC, Anomaly Scan, Semen Analysis Guides
    - Medicine Specialist Directory Hub (`ফেনীতে মেডিসিন বিশেষজ্ঞ ডাক্তার` — 133 imp, 13 clicks) -> Link to CBC, Thyroid, Kidney, Liver Function, Lipid Profile Guides
    - Eye Specialist Directory Hub (`ফেনী চক্ষু হাসপাতাল` / `চক্ষু বিশেষজ্ঞ`) -> Link to Cataract Eye Surgery Guide
  - **Details**:
    - Add semantic `<section>` with contextual anchor links (e.g. `সিবিসি টেস্টের খরচ ও রিপোর্ট গাইড`, `থাইরয়েড পরীক্ষার খরচ ও নরমাল রেঞ্জ`) into directory layouts.
    - Directly transfers high PageRank and crawl frequency to diagnostic posts, boosting average ranking positions from Page 2 (pos 8-20) to Top 3.

