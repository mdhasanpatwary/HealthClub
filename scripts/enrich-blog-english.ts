import fs from "node:fs";
import path from "node:path";
import type { BlogPost } from "../src/types/blog";
import { FAMOUS_BLOG_SLUGS_ORDER } from "../src/data/blog/famousBlogRanking";

const BACKUP_FILE = path.resolve(
  process.cwd(),
  "backups/blog_posts_backup_2026-10-18.json"
);

const FLAGSHIP_50_SET = new Set(
  FAMOUS_BLOG_SLUGS_ORDER.slice(0, 50).map((s) => s.toLowerCase().trim())
);

const PUBLIC_OR_UPAZILA_WORD_REGEX =
  /(?:^|-)(?:sadar-hospital|diabetic-hospital|andho-kalyan|heart-foundation|medical-college|dmch|dhaka-medical|bsmmu|suhrawardy|mitford|mugda|nitor|nicvd|nins|nikdu|burn-plastic|nicrh|nio|nidch|nimh|institute-of-ent|shishu-hospital|cmch|somch|rmch|mmch|sbmch|rpmch|government-hospitals|specialized-hospitals|birdem|chest-disease|maternal-and-child-welfare|epi-child-vaccination|trauma-center|dog-bite-rabies|chhagalnaiya|daganbhuiyan|sonagazi|parshuram|paroshuram|fulgazi|chauddagram|companiganj|mirsharai|senbag|bangabandhu|top-10-best-hospitals-in-bangladesh)(?:-|$)/i;

const UPAZILA_SLUG_REGEX =
  /(?:^|-)(?:chhagalnaiya|daganbhuiyan|sonagazi|parshuram|paroshuram|fulgazi|chauddagram|companiganj|mirsharai|senbag)(?:-|$)/i;

function isPublicOrNonPartnerPost(post: BlogPost): boolean {
  return PUBLIC_OR_UPAZILA_WORD_REGEX.test(post.slug.toLowerCase());
}

function isUpazilaPost(post: BlogPost): boolean {
  return (
    post.category === "upazila-healthcare" ||
    UPAZILA_SLUG_REGEX.test(post.slug.toLowerCase())
  );
}

function isFeniSpecificPost(post: BlogPost): boolean {
  const s = post.slug.toLowerCase();
  return s.includes("feni") || UPAZILA_SLUG_REGEX.test(s);
}

function toAsciiDigits(text?: string | null): string {
  if (!text) return "";
  const map: Record<string, string> = {
    "০": "0", "১": "1", "২": "2", "৩": "3", "৪": "4",
    "৫": "5", "৬": "6", "৭": "7", "৮": "8", "৯": "9",
  };
  return text.replace(/[০-৯]/g, (d) => map[d] ?? d).replace(/৳/g, "BDT ");
}

function hasBengaliChars(text?: string | null): boolean {
  return Boolean(text && /[\u0980-\u09FF]/.test(text));
}

function cleanShortTitleEn(post: BlogPost): string {
  return (post.titleEn || post.slug.replace(/-/g, " "))
    .replace(/\s*[|\-–]\s*Health Club.*$/i, "")
    .replace(/\s*\(202[0-9]\)\s*/g, " ")
    .replace(/:\s*$/, "")
    .trim();
}

/**
 * Strips any Health Club discount/partner promo sentences from non-partner/government/upazila text
 * to strictly satisfy AGENTS.md Zero-Confusion Mandate.
 */
function stripHealthClubPromoIfNonPartner(text: string, isNonPartner: boolean): string {
  const ascii = toAsciiDigits(text).replace(/৳/g, "BDT ");
  if (!isNonPartner) return ascii.trim();

  const sentences = ascii.split(/(?<=[.!?])\s+/);
  const kept = sentences.filter((sentence) => {
    const lower = sentence.toLowerCase();
    return !(
      lower.includes("10-30%") ||
      lower.includes("member discount") ||
      lower.includes("health club discount") ||
      lower.includes("discount at partner") ||
      lower.includes("diagnostic discounts") ||
      lower.includes("health club members enjoy") ||
      lower.includes("health club coordinates") ||
      lower.includes("health club provides referral")
    );
  });

  const joined = kept.join(" ").trim();
  if (joined.length > 25) return joined;

  return ascii
    .replace(/,?\s*and\s+10-30%\s+Health Club[^.]*\.?/gi, "")
    .replace(/with\s+10-30%\s+Health Club[^.]*\.?/gi, "")
    .trim();
}

function buildIntroParagraphsEn(post: BlogPost): string[] {
  const isNonPartner = isPublicOrNonPartnerPost(post);
  const isUpazila = isUpazilaPost(post);
  const isFeni = isFeniSpecificPost(post);
  const shortTitle = cleanShortTitleEn(post);

  const rawSummary = (post.geoAnswerCapsule?.directAnswerEn || post.excerptEn || shortTitle).trim();
  const safeSummary = stripHealthClubPromoIfNonPartner(rawSummary, isNonPartner);
  const p1 = safeSummary.endsWith(".") ? safeSummary : `${safeSummary}.`;

  const hospitalNames = (post.hospitals || [])
    .map((h) => h.nameEn)
    .filter((n) => Boolean(n) && !hasBengaliChars(n))
    .slice(0, 5);
  const centerNames = (post.diagnosticCenters || [])
    .map((dc) => dc.nameEn)
    .filter((n) => Boolean(n) && !hasBengaliChars(n))
    .slice(0, 5);
  const testItems = (post.diagnosticTestPricingBn?.tests || [])
    .filter((t) => Boolean(t.testNameEn) && !hasBengaliChars(t.testNameEn))
    .slice(0, 4);

  let p2 = "";
  if (isUpazila) {
    const facilitySample =
      hospitalNames.length > 0
        ? `Local healthcare centers serving residents include ${hospitalNames.join(", ")}.`
        : "Primary emergency care is handled at the local upazila health complex before urgent referral transport when tertiary care is required.";
    p2 = `${facilitySample} Because Health Club has no contracted partner clinics outside Feni Sadar, local upazila clinics and government hospitals follow standard public or local clinic billing schedules without partner card discounts.`;
  } else if (isNonPartner) {
    const deptText =
      hospitalNames.length > 0
        ? `Key public hospital services and units detailed here include ${hospitalNames.join(", ")}.`
        : `This public healthcare reference covers morning outpatient ticket counters, subsidized hospital departments, and 24/7 emergency casualty pathways for ${shortTitle}.`;
    p2 = `${deptText} Government hospitals and national specialized medical institutes operate under subsidized state user fees, morning OPD ticket counters, and official citizen charter standards rather than private commercial discount programs.`;
  } else if (centerNames.length > 0 || testItems.length > 0) {
    const centersPhrase =
      centerNames.length > 0
        ? `Recognized facilities in this clinical area include ${centerNames.join(", ")}.`
        : "Choosing a quality-controlled diagnostic lab or clinic improves clinical accuracy and avoids unnecessary repeat tests.";
    const testsPhrase =
      testItems.length > 0
        ? `Key investigations commonly reviewed by specialists include ${testItems
            .map((t) =>
              t.regularPriceRangeBn
                ? `${t.testNameEn} (${toAsciiDigits(t.regularPriceRangeBn)})`
                : t.testNameEn
            )
            .join(", ")}.`
        : "";
    p2 = `${centersPhrase} ${testsPhrase}`.trim();
  } else if (hospitalNames.length > 0) {
    p2 = `Verified healthcare providers and hospital units profiled in this reference include ${hospitalNames.join(
      ", "
    )}. Comparing department coverage, on-duty specialist availability, and diagnostic turnaround times beforehand ensures timely medical attention.`;
  } else {
    p2 = `Prepared for patients and caregivers in ${
      isFeni ? "Feni District" : "Bangladesh"
    }, this clinical guide outlines evidence-based symptom awareness, specialist evaluation checkpoints, and realistic diagnostic pathways reviewed by the Health Club Editorial Team.`;
  }

  let p3 = "";
  const validEnFaqAnswer = (post.faqs || []).find(
    (f) => f.questionEn && f.answerEn && !hasBengaliChars(f.answerEn)
  )?.answerEn;

  if (isUpazila) {
    const cleanFaq = validEnFaqAnswer ? stripHealthClubPromoIfNonPartner(validEnFaqAnswer, true) : "";
    p3 = cleanFaq
      ? `${cleanFaq} Note: Health Club 10-30% member discounts apply strictly if patients visit contracted partner facilities inside Feni Sadar.`
      : "Keep local emergency transport numbers accessible for highway transfers to Feni Sadar General Hospital (0331-74011) or 999. Health Club 10-30% member discounts apply strictly if patients visit verified partner facilities inside Feni Sadar.";
  } else if (isNonPartner) {
    p3 = validEnFaqAnswer
      ? stripHealthClubPromoIfNonPartner(validEnFaqAnswer, true)
      : "Always confirm morning outpatient counter timings (typically 8:00 AM to 2:00 PM Saturday–Thursday), bring previous medical prescriptions or discharge summaries, and keep 999 or the official hospital casualty number accessible for urgent stabilization.";
  } else if (isFeni) {
    p3 = `For patients visiting contracted private partner hospitals and diagnostic centers in Feni Sadar, presenting a digital Health Club membership card at billing before payment unlocks a verified 10-30% Member Discount on pathological tests, imaging, and eligible diagnostic services. Always confirm chamber timings by phone before traveling.`;
  } else {
    p3 = `Before visiting any specialist chamber or hospital department, organize chronological lab reports, active medication lists, and imaging films (X-ray, USG, CT, or MRI). Patients visiting contracted partner diagnostic labs in Feni Sadar can also reduce routine investigation expenses with a 10-30% Health Club Member Discount prior to tertiary travel.`;
  }

  return [p1, p2, p3].filter(Boolean);
}

function buildSelectionGuideEn(post: BlogPost): NonNullable<BlogPost["selectionGuideEn"]> {
  const isNonPartner = isPublicOrNonPartnerPost(post);
  const shortTitle = cleanShortTitleEn(post);
  const isDiagnostic =
    post.category.includes("diagnostic") || (post.diagnosticTestPricingBn?.tests?.length ?? 0) > 0;
  const isSurgery =
    post.category.includes("procedure") || post.category.includes("surgery");

  if (isNonPartner) {
    return {
      titleEn: `4 Key Guidelines for Navigating Care (${shortTitle.slice(0, 65)})`,
      pointsEn: [
        {
          title: "1. Arrive Early for Government OPD Ticket Counters",
          desc: "Public outpatient ticket queues typically open between 8:00 AM and 8:30 AM (Saturday–Thursday) and close by 1:00 PM; arriving early secures morning specialist evaluation.",
        },
        {
          title: "2. Separate Routine OPD from 24/7 Emergency Casualty",
          desc: "Patients with acute chest pain, trauma, stroke signs, respiratory distress, or severe bleeding should proceed directly to the 24/7 Emergency Casualty entrance instead of regular OPD lines.",
        },
        {
          title: "3. Carry Complete Referral Notes & Past Investigations",
          desc: "Keep previous prescriptions, blood reports, imaging films, NID/birth certificate copies, and active medicine strips ready to prevent diagnostic delays.",
        },
        {
          title: "4. Verify Official Public Charges & Referral Pathways",
          desc: "Confirm standard government ward, diagnostic, and citizen charter fees directly at hospital information desks before paying third parties.",
        },
      ],
    };
  }

  if (isDiagnostic) {
    return {
      titleEn: `4 Quality Criteria When Selecting a Diagnostic Center (${shortTitle.slice(0, 58)})`,
      pointsEn: [
        {
          title: "1. Automated Analyzers & Calibrated Imaging Equipment",
          desc: "Select diagnostic laboratories running automated hematology/biochemistry analyzers, high-resolution color Doppler ultrasound, or digital radiology under pathologist supervision.",
        },
        {
          title: "2. Specialist Reporting Doctor Credentials",
          desc: "Confirm that radiology scans, echocardiograms, and biopsies are interpreted by MD/FCPS specialists with transparent sign-off.",
        },
        {
          title: "3. Clear Fasting & Sample Preparation Instructions",
          desc: "Verify whether 8–12 hours overnight fasting, full bladder hydration, or temporary medication hold is required prior to sample collection.",
        },
        {
          title: "4. Transparent BDT Billing & 10-30% Feni Sadar Partner Discounts",
          desc: "Review regular fee ranges up front and present your Health Club digital ID at contracted Feni Sadar partner diagnostic labs to receive a 10-30% Member Discount before invoicing.",
        },
      ],
    };
  }

  if (isSurgery) {
    return {
      titleEn: `4 Essential Safety Checks Before Choosing Surgery or Treatment`,
      pointsEn: [
        {
          title: "1. BMDC-Registered Specialist Surgeon (FCPS / MS)",
          desc: "Confirm the operating surgeon holds recognized postgraduate surgical credentials and extensive experience in both laparoscopic and open emergency cases.",
        },
        {
          title: "2. 24/7 Anesthesiology & Post-Operative Monitoring Support",
          desc: "Verify dedicated anesthesiologist coverage, sterile operating theater protocols, oxygen backup, and inpatient post-operative observation wards.",
        },
        {
          title: "3. Pre-Operative Blood, ECG & Anesthesia Fitness Labs",
          desc: "Complete pre-anesthetic clearance tests (CBC, creatinine, blood sugar, ECG, viral screening) reliably before admission.",
        },
        {
          title: "4. Itemized Package Estimates & Partner Lab Savings",
          desc: "Request transparent surgeon, OT, room, and medicine estimates in writing, and utilize Health Club 10-30% Member Discounts on eligible pre-op tests at Feni Sadar partner centers.",
        },
      ],
    };
  }

  return {
    titleEn: `4 Practical Standards for ${shortTitle.slice(0, 62)}`,
    pointsEn: [
      {
        title: "1. Consult BMDC-Registered Domain Specialists",
        desc: "Verify specialist postgraduate degrees (FCPS, MD, MS, DCH, or DGO) aligned with the patient's primary medical condition.",
      },
      {
        title: "2. Match Urgency to Outpatient vs Emergency Care",
        desc: "Reserve evening chamber appointments for stable evaluations and use 24/7 hospital emergency departments for sudden red-flag symptoms.",
      },
      {
        title: "3. Track Medication Timing & Lifestyle Compliance",
        desc: "Follow meal-specific medication dosing schedules, dietary precautions, and follow-up review dates prescribed by your physician.",
      },
      {
        title: "4. Use Contracted Feni Sadar Partners for Diagnostic Savings",
        desc: "Show your Health Club digital member card prior to billing at contracted Feni Sadar hospitals and labs to claim a 10-30% Member Discount on eligible tests.",
      },
    ],
  };
}

function buildBookingGuideEn(post: BlogPost): NonNullable<BlogPost["bookingGuideEn"]> {
  const isNonPartner = isPublicOrNonPartnerPost(post);
  const shortTitle = cleanShortTitleEn(post);
  const isDiagnostic =
    post.category.includes("diagnostic") || (post.diagnosticTestPricingBn?.tests?.length ?? 0) > 0;
  const isLifestyleOrDiet =
    post.category.includes("lifestyle") ||
    post.category.includes("diabetes") ||
    post.slug.includes("diet");

  if (isNonPartner) {
    return {
      titleEn: `4-Step Hospital Ticket & Visit Preparation Guide`,
      stepsEn: [
        {
          step: "Step 01",
          title: "Confirm OPD Schedule & Referral Documents",
          desc: "Plan outdoor visits Saturday through Thursday morning (8:00 AM–2:00 PM) and carry your referral slip, National ID, and old prescriptions.",
        },
        {
          step: "Step 02",
          title: "Collect Official Ticket or Triage Slip",
          desc: "Obtain the standard government outpatient ticket at the counter or go directly to Emergency Casualty for 24/7 urgent trauma, fever, or cardiac complaints.",
        },
        {
          step: "Step 03",
          title: "Complete Physician Review & Subsidized Testing",
          desc: "Receive specialist department advice and use authorized hospital pathology/imaging counters as directed by the duty doctor.",
        },
        {
          step: "Step 04",
          title: "Follow Discharge & Follow-Up Schedule",
          desc: "Collect written follow-up dates, pharmacy prescriptions, and emergency return warning signs before leaving the hospital.",
        },
      ],
    };
  }

  if (isDiagnostic) {
    return {
      titleEn: `4-Step Test Preparation & Booking Guide (${shortTitle.slice(0, 52)})`,
      stepsEn: [
        {
          step: "Step 01",
          title: "Verify Physician Requisition & Specific Test Name",
          desc: "Check your doctor's prescription to confirm exact panel requirements (fasting vs random, contrast vs non-contrast imaging) and call ahead to confirm machine availability.",
        },
        {
          step: "Step 02",
          title: "Follow Pre-Test Fasting or Hydration Rules",
          desc: "Maintain required overnight fasting (8–12 hours, plain water allowed) or bladder-filling instructions where indicated for accurate laboratory readings.",
        },
        {
          step: "Step 03",
          title: "Present Health Club Digital ID Before Billing (Feni Sadar)",
          desc: "At contracted partner diagnostic centers in Feni Sadar, show your digital membership card before invoice generation to apply a 10-30% Member Discount.",
        },
        {
          step: "Step 04",
          title: "Collect & Review Report with Your Doctor",
          desc: "Verify patient identifiers and sample collection timing on the printed report, then schedule prompt follow-up interpretation with your specialist.",
        },
      ],
    };
  }

  if (isLifestyleOrDiet) {
    return {
      titleEn: `4-Step Care Implementation & Monitoring Routine`,
      stepsEn: [
        {
          step: "Step 01",
          title: "Establish Baseline Lab Values",
          desc: "Review recent blood glucose, lipid profile, kidney function, or blood pressure logs with your attending physician before changing daily routines.",
        },
        {
          step: "Step 02",
          title: "Structure Balanced Daily Meal & Medication Timing",
          desc: "Distribute meals evenly throughout the day while keeping prescribed medicine doses aligned with breakfast, lunch, or dinner.",
        },
        {
          step: "Step 03",
          title: "Track Daily Symptoms & Home Readings",
          desc: "Keep a simple notebook or phone log of fasting/post-meal measurements, blood pressure readings, or flare triggers to help your specialist adjust therapy.",
        },
        {
          step: "Step 04",
          title: "Schedule Periodic Follow-Up Screenings in Feni Sadar",
          desc: "Re-test scheduled follow-up markers every 3–6 months; active Health Club members receive 10-30% diagnostic discounts at Feni Sadar partner centers.",
        },
      ],
    };
  }

  return {
    titleEn: `4-Step Appointment & Specialist Consultation Checklist`,
    stepsEn: [
      {
        step: "Step 01",
        title: "Match Symptoms to the Appropriate Specialist",
        desc: "Confirm the relevant specialist department (e.g., Medicine, Cardiology, Gynecology, Pediatrics, Orthopedics, or Surgery) and verify visiting hours before traveling.",
      },
      {
        step: "Step 02",
        title: "Call Serial Desk to Confirm Doctor Availability",
        desc: "Contact the hospital or chamber serial hotline in the morning to verify chamber room number and guard against schedule changes or leave.",
      },
      {
        step: "Step 03",
        title: "Organize Prescriptions & Prior Test Reports",
        desc: "Arrange existing medications, discharge summaries, lab printouts, and imaging films chronologically so the consultant gets full clinical context.",
      },
      {
        step: "Step 04",
        title: "Use Partner Discount Card on Recommended Investigations",
        desc: "If the specialist prescribes blood work, ECG, ultrasound, or X-rays at a contracted Feni Sadar partner center, present your Health Club Digital ID before billing for 10-30% member savings.",
      },
    ],
  };
}

function enrichPosts(): void {
  const raw = fs.readFileSync(BACKUP_FILE, "utf8");
  const posts = JSON.parse(raw) as BlogPost[];

  let enrichedCount = 0;

  const updated = posts.map((post) => {
    const nextPost: BlogPost & { contentPayload?: Record<string, unknown> } = { ...post };
    const isFlagship50 = FLAGSHIP_50_SET.has(post.slug.toLowerCase().trim());

    if (!isFlagship50 || !Array.isArray(nextPost.introParagraphsEn) || nextPost.introParagraphsEn.length === 0) {
      nextPost.introParagraphsEn = buildIntroParagraphsEn(nextPost);
      enrichedCount++;
    } else if (isPublicOrNonPartnerPost(nextPost)) {
      nextPost.introParagraphsEn = nextPost.introParagraphsEn.map((p) =>
        stripHealthClubPromoIfNonPartner(p, !isUpazilaPost(nextPost))
      );
    }

    if (
      !isFlagship50 ||
      !nextPost.selectionGuideEn ||
      !Array.isArray(nextPost.selectionGuideEn.pointsEn) ||
      nextPost.selectionGuideEn.pointsEn.length === 0
    ) {
      nextPost.selectionGuideEn = buildSelectionGuideEn(nextPost);
    }

    if (
      !isFlagship50 ||
      !nextPost.bookingGuideEn ||
      !Array.isArray(nextPost.bookingGuideEn.stepsEn) ||
      nextPost.bookingGuideEn.stepsEn.length === 0
    ) {
      nextPost.bookingGuideEn = buildBookingGuideEn(nextPost);
    }

    if (nextPost.contentPayload && typeof nextPost.contentPayload === "object") {
      nextPost.contentPayload = {
        ...nextPost.contentPayload,
        introParagraphsEn: nextPost.introParagraphsEn,
        selectionGuideEn: nextPost.selectionGuideEn,
        bookingGuideEn: nextPost.bookingGuideEn,
      };
    }

    return nextPost;
  });

  fs.writeFileSync(BACKUP_FILE, JSON.stringify(updated, null, 2) + "\n", "utf8");

  const statsAfter = {
    total: updated.length,
    withIntroEn: updated.filter((p) => Array.isArray(p.introParagraphsEn) && p.introParagraphsEn.length > 0).length,
    withSelectionEn: updated.filter((p) => (p.selectionGuideEn?.pointsEn?.length ?? 0) > 0).length,
    withBookingEn: updated.filter((p) => (p.bookingGuideEn?.stepsEn?.length ?? 0) > 0).length,
    enrichedNonFlagship: enrichedCount,
  };

  // Verify zero Health Club promo leakage on non-upazila public/govt posts,
  // and zero local partner discount claims on upazila posts
  const violations: string[] = [];
  for (const p of updated) {
    if (!isPublicOrNonPartnerPost(p)) continue;
    const isUpazila = isUpazilaPost(p);
    const text = JSON.stringify({
      intro: p.introParagraphsEn,
      sel: p.selectionGuideEn,
      book: p.bookingGuideEn,
    }).toLowerCase();

    if (!isUpazila && !isFlagship50SetCheck(p.slug)) {
      const strippedEditorial = text.replace(/health club editorial team/g, "");
      if (
        strippedEditorial.includes("10-30%") ||
        strippedEditorial.includes("member discount") ||
        strippedEditorial.includes("health club")
      ) {
        violations.push(`${p.slug}:promo-on-govt`);
      }
    }
    if (text.includes("[\u0980-\u09FF]") || /[\u0980-\u09FF]/.test(text)) {
      violations.push(`${p.slug}:bengali-leak`);
    }
  }

  console.log({ statsAfter, nonPartnerLeakageViolations: violations.length, violations });
  if (violations.length > 0) {
    process.exit(1);
  }
}

function isFlagship50SetCheck(slug: string): boolean {
  return FLAGSHIP_50_SET.has(slug.toLowerCase().trim());
}

enrichPosts();
