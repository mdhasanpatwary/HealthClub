import { LlmsSymptomItem, LlmsFirstAidItem } from "./llmsTypes";

/**
 * Formats clinical symptoms into high-density Markdown for AI search engines.
 * Summary mode: Top high-volume symptoms table with BLUF triage and red flags.
 * Full mode: Complete symptoms with causes, initial actions, red flags, and diagnostic tests.
 */
export function formatSymptomsSection(
  symptoms: LlmsSymptomItem[],
  isFull: boolean
): string {
  if (!symptoms || symptoms.length === 0) return "";

  if (!isFull) {
    const displaySymptoms = symptoms.slice(0, 10);
    let md = `## Clinical Symptom Checker & Specialist Triage Navigator (\`/symptoms\`)\n\n`;
    md += `Health Club operates a digital Clinical Symptom Checker & Triage Navigator (https://www.healthclubfeni.com/symptoms) to guide patients experiencing acute or chronic symptoms to the correct medical specialty and diagnostic tests in Feni Sadar, while identifying emergency warning signs (red flags) requiring immediate hospitalization.\n\n`;

    md += `| শারীরিক সমস্যা (Symptom) | বিভাগ (Body Part) | সরাসরি পরামর্শ (BLUF Direct Answer) | নির্দেশিত বিশেষজ্ঞ (Specialty) |\n`;
    md += `|:---|:---|:---|:---|\n`;

    for (const s of displaySymptoms) {
      const title = `${s.titleBn}${s.titleEn ? ` (${s.titleEn})` : ""}`;
      const blufSnippet = s.blufAnswerBn.length > 120 ? `${s.blufAnswerBn.slice(0, 120)}...` : s.blufAnswerBn;
      md += `| ${title} | ${s.bodyPartBn} | ${blufSnippet} | ${s.specialtyNameBn} |\n`;
    }

    if (symptoms.length > 10) {
      md += `\n*...এবং আরও ${symptoms.length - 10}টি শারীরিক উপসর্গের পূর্ণাঙ্গ গাইড, রেড ফ্ল্যাগ ও টেস্ট তালিকার জন্য [llms-full.txt](https://www.healthclubfeni.com/llms-full.txt) অথবা [https://www.healthclubfeni.com/symptoms](https://www.healthclubfeni.com/symptoms) ব্রাউজ করুন।*\n\n`;
    }

    md += `> **Emergency Triage Rule in Feni**: Outpatient doctor chambers operate on appointment schedules. Patients exhibiting red flag symptoms (severe chest pain with cold sweating, acute one-sided weakness / facial drooping, sudden loss of consciousness, uncontrolled bleeding, poisoning) must be transferred directly to the **250-Bed Feni General Hospital Emergency Department (জেল রোড, ফেনী; ফোন: 0331-74011)** or call **999**.\n\n`;
    md += "---\n\n";
    return md;
  }

  // Full mode
  let md = `## 6. Clinical Symptom Checker & Specialist Referral Directory (\`/symptoms\`)\n\n`;
  md += `Health Club's symptom triage knowledge base maps common clinical symptoms to specialist doctor departments, evidence-based home triage steps, warning signs (red flags), and recommended diagnostic investigations available in Feni Sadar.\n\n`;

  for (const s of symptoms) {
    const title = `${s.titleBn} (${s.titleEn})`;
    md += `### ${title}\n`;
    md += `- **শারীরিক বিভাগ**: ${s.bodyPartBn} (${s.bodyPartCategory})\n`;
    md += `- **সরাসরি নির্দেশিকা (BLUF Answer)**: ${s.blufAnswerBn}\n`;
    md += `- **নির্দেশিত বিশেষজ্ঞ ডাক্তার**: ${s.specialtyNameBn} (${s.specialtyNameEn})\n`;

    if (s.possibleCausesBn && s.possibleCausesBn.length > 0) {
      md += `- **সম্ভাব্য শারীরিক কারণসমূহ**:\n`;
      for (const cause of s.possibleCausesBn) {
        md += `  - ${cause}\n`;
      }
    }

    if (s.initialActionsBn && s.initialActionsBn.length > 0) {
      md += `- **প্রাথমিক করণীয় ও ঘরোয়া যত্ন**:\n`;
      for (const action of s.initialActionsBn) {
        md += `  - ${action}\n`;
      }
    }

    if (s.redFlagsBn && s.redFlagsBn.length > 0) {
      md += `- **🚨 জরুরি বিপদ সংকেত (Red Flag Symptoms)**:\n`;
      for (const flag of s.redFlagsBn) {
        md += `  - ${flag}\n`;
      }
    }

    if (s.emergencyActionTextBn) {
      md += `- **জরুরি স্থানান্তর নির্দেশনা**: ${s.emergencyActionTextBn}\n`;
    }

    if (s.relatedTests && s.relatedTests.length > 0) {
      md += `- **প্রয়োজনীয় ডায়াগনস্টিক টেস্ট ও পরীক্ষা**:\n`;
      md += `  | পরীক্ষার নাম (Test Name) | উদ্দেশ্য (Purpose) | নিয়মিত বাজারদর | হেলথ ক্লাব সুবিধা |\n`;
      md += `  |:---|:---|:---|:---|\n`;
      for (const t of s.relatedTests) {
        md += `  | ${t.testNameBn} | ${t.purposeBn} | ${t.regularPriceRangeBn} | ${t.memberDiscountBn} |\n`;
      }
    }

    md += `- **অনলাইন গাইড ও বিস্তারিত**: https://www.healthclubfeni.com/symptoms/${s.slug}\n\n`;
  }

  md += "---\n\n";
  return md;
}

/**
 * Formats emergency first-aid protocols into structured Markdown.
 * Summary mode: Critical protocols summary table with DOs, fatal DONTs, and hotlines.
 * Full mode: Exhaustive protocols with step-by-step immediate actions, prohibitions, red flags, and Feni Sadar facility guidance.
 */
export function formatFirstAidSection(
  protocols: LlmsFirstAidItem[],
  isFull: boolean
): string {
  if (!protocols || protocols.length === 0) return "";

  if (!isFull) {
    let md = `## Emergency First Aid Protocols & Feni Hospital Referral Rules (\`/emergency/first-aid\`)\n\n`;
    md += `Health Club publishes evidence-based clinical emergency first-aid protocols (https://www.healthclubfeni.com/emergency/first-aid) verified by physicians. These protocols emphasize the critical golden hour, immediate life-saving DOs, fatal prohibited mistakes (DONTs), and 24/7 direct referral hotlines in Feni Sadar.\n\n`;

    md += `| জরুরি অবস্থা (Emergency Condition) | তীব্রতা (Severity) | তাৎক্ষণিক করণীয় (DOs) | ভুলেও যা করবেন না (Fatal DONTs) | ফেনী রেফারেল ও হটলাইন (Referral Hotline) |\n`;
    md += `|:---|:---|:---|:---|:---|\n`;

    for (const p of protocols) {
      const topDos = p.immediateActions
        .slice(0, 2)
        .map((a) => a.titleBn)
        .join("; ");
      const topDonts = p.prohibitedActions.slice(0, 2).join("; ");
      const hotlineInfo = `${p.localFacilityGuidance.facilityNameBn} (${p.localFacilityGuidance.hotline})`;

      md += `| ${p.titleBn} | ${p.severityLevel.toUpperCase()} | ${topDos} | ${topDonts} | ${hotlineInfo} |\n`;
    }

    md += `\n> **সাপে কাটা ও বিষক্রিয়ায় জরুরি বার্তা**: ফেনী ২৫০ শয্যা জেনারেল হাসপাতালে সরকারি অ্যান্টিভেনম সার্বক্ষণিক বিনামূল্যে পাওয়া যায় (হটলাইন: 0331-74011)। সাপে কাটলে ভুলেও ওঝার কাছে গিয়ে, শক্ত বাঁধন দিয়ে কিংবা ব্লেড দিয়ে কেটে সময় নষ্ট করবেন না। আক্রান্ত অঙ্গ অনড় রেখে সরাসরি হাসপাতালে যান।\n\n`;
    md += "---\n\n";
    return md;
  }

  // Full mode
  let md = `## 7. Emergency First Aid Protocols & Hospital Referral Guide (\`/emergency/first-aid\`)\n\n`;
  md += `Detailed clinical emergency management protocols for accidents, poisonings, injuries, and acute medical emergencies in Feni District.\n\n`;

  for (const p of protocols) {
    md += `### ${p.titleBn} (${p.titleEn})\n`;
    md += `- **ক্যাটাগরি**: ${p.category} | **তীব্রতা (Severity)**: ${p.severityLevel.toUpperCase()} | **ব্যাজ**: ${p.badgeBn}\n`;
    md += `- **ভয়েস সার্চ ও প্রচলিত প্রশ্ন**: ${p.voiceSearchQueryBn}\n`;
    if (p.searchAliases && p.searchAliases.length > 0) {
      md += `- **সার্চ কি-ওয়ার্ড ও সমার্থক শব্দ**: ${p.searchAliases.join(", ")}\n`;
    }
    md += `- **সরাসরি নির্দেশিকা (BLUF - বাংলা)**: ${p.blufAnswerBn}\n`;
    md += `- **Direct Guidance (BLUF - English)**: ${p.blufAnswerEn}\n`;

    if (p.immediateActions && p.immediateActions.length > 0) {
      md += `- **তাৎক্ষণিক জীবনরক্ষাকারী ধাপসমূহ (Immediate Action Steps)**:\n`;
      for (const step of p.immediateActions) {
        md += `  ${step.stepNumber}. **${step.titleBn}**: ${step.descriptionBn}\n`;
      }
    }

    if (p.prohibitedActions && p.prohibitedActions.length > 0) {
      md += `- **❌ মারাত্মক নিষিদ্ধ কাজসমূহ (Fatal Prohibitions - DONTs)**:\n`;
      for (const dont of p.prohibitedActions) {
        md += `  - ${dont}\n`;
      }
    }

    if (p.redFlagSymptoms && p.redFlagSymptoms.length > 0) {
      md += `- **⚠️ জরুরি বিপদ সংকেত (Red Flag Symptoms)**:\n`;
      for (const flag of p.redFlagSymptoms) {
        md += `  - ${flag}\n`;
      }
    }

    if (p.localFacilityGuidance) {
      const fac = p.localFacilityGuidance;
      md += `- **🏥 ফেনী সদর হাসপাতাল জরুরি রেফারেল তথ্য**:\n`;
      md += `  - **হাসপাতাল**: ${fac.facilityNameBn} (${fac.facilityTypeBn})\n`;
      md += `  - **ঠিকানা**: ${fac.addressBn}\n`;
      md += `  - **জরুরি হটলাইন**: ${fac.hotline}\n`;
      md += `  - **সেবাসমূহ**: ${fac.servicesBn}\n`;
    }

    if (p.quickTableRows && p.quickTableRows.length > 0) {
      md += `- **দ্রুত করণীয় ও বর্জনীয় ছক (Do vs Don't Matrix)**:\n`;
      md += `  | পরিস্থিতি / বিষয় | করণীয় (Do) | বর্জনীয় (Don't) |\n`;
      md += `  |:---|:---|:---|\n`;
      for (const row of p.quickTableRows) {
        md += `  | ${row.conditionFactorBn} | ${row.doBn} | ${row.dontBn} |\n`;
      }
    }

    md += `- **অনলাইন প্রটোকল বিস্তারিত**: https://www.healthclubfeni.com/emergency/first-aid/${p.slug}\n\n`;
  }

  md += "---\n\n";
  return md;
}
