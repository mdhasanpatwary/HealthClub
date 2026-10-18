import Link from "next/link";
import {
  HelpCircle,
  CheckCircle2,
  AlertCircle,
  FileSpreadsheet,
  Activity,
  ArrowRight,
  ShieldAlert,
} from "lucide-react";
import { Doctor, Partner } from "@/services/db";
import {
  resolveDoctorDepartmentKey,
  getDoctorSymptomKeywords,
  getDoctorClinicalScope,
} from "@/data/doctorSeoData";
import { CLINICAL_FOCUS_MAP, DEPT_LABEL_MAP } from "./consultantData";
import { SYMPTOMS_DATA } from "@/data/symptomsData";

interface DoctorWhenToConsultProps {
  doctor: Doctor & { partner?: Partner | null };
}

/**
 * When to Consult This Specialist ("কখন এই ডাক্তারের শরণাপন্ন হবেন?")
 * Targeted clinical symptom engine engineered for Google Local SEO, AEO & Generative AI search citations.
 */
export function DoctorWhenToConsult({ doctor }: DoctorWhenToConsultProps) {
  const deptKey = resolveDoctorDepartmentKey(doctor);
  const clinicalFocus = CLINICAL_FOCUS_MAP[deptKey] || CLINICAL_FOCUS_MAP.other;
  const deptLabel = DEPT_LABEL_MAP[deptKey] || doctor.specialty;
  const symptomKeywords = getDoctorSymptomKeywords(doctor);
  const clinicalScope = getDoctorClinicalScope(doctor);

  // Match registered symptom entities from symptom catalog
  const matchedSymptomGuides = SYMPTOMS_DATA.filter(
    (sym) =>
      sym.specialtySlug === deptKey ||
      sym.alternativeSpecialtySlug === deptKey
  ).slice(0, 4);

  return (
    <section
      id="when-to-consult-section"
      aria-labelledby="when-to-consult-heading"
      className="rounded-3xl border border-border/80 bg-card p-5 sm:p-7 shadow-xs space-y-5"
    >
      {/* Header */}
      <div className="flex items-center gap-3 pb-3 border-b border-border/60">
        <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
          <HelpCircle className="h-5 w-5" />
        </div>
        <div>
          <h2
            id="when-to-consult-heading"
            className="font-heading font-bold text-base sm:text-lg text-foreground flex items-center gap-2"
          >
            <span>কখন এই ডাক্তারের শরণাপন্ন হবেন?</span>
            <span className="hidden sm:inline-block text-xs font-medium text-muted-foreground">
              (When to Consult This Specialist)
            </span>
          </h2>
          <p className="text-xs text-muted-foreground">
            {doctor.name} ({doctor.specialty}) এর পরামর্শ নেওয়ার প্রধান স্বাস্থ্য সমস্যাসমূহ
          </p>
        </div>
      </div>

      {/* Voice / AEO / GEO Direct Answer Capsule (BLUF) */}
      <div
        id="when-to-consult-bluf"
        className="geo-answer-capsule p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-500/20 text-xs sm:text-sm text-foreground/90 leading-relaxed font-medium space-y-1.5"
      >
        <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold text-xs uppercase tracking-wider">
          <Activity className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <span>সংক্ষিপ্ত বিশেষজ্ঞ নির্দেশনা (Direct Clinical Answer)</span>
        </div>
        <p>
          ফেনীতে <strong>{doctor.name}</strong> মূলত {clinicalFocus.bn} নিচের যেকোনো উপসর্গ
          বা শারীরিক লক্ষণ দেখা দিলে অথবা প্রাথমিক চিকিৎসায় রোগ না সারলে অবিলম্বে {doctor.chamberName || "চেম্বারে"} যোগাযোগ
          করে সিরিয়াল নেওয়া বাঞ্ছনীয়।
        </p>
        {clinicalScope.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1" aria-label="চিকিৎসা পরিধি">
            {clinicalScope.map((scope, idx) => (
              <span
                key={idx}
                className="inline-flex items-center text-[10px] sm:text-[11px] font-semibold bg-white/70 dark:bg-card/70 text-emerald-800 dark:text-emerald-300 px-2 py-0.5 rounded-md border border-emerald-500/20"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 shrink-0" aria-hidden="true" />
                {scope}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Bulleted Symptoms List (Target Keywords for Google Snippet algorithm) */}
      <div className="space-y-3">
        <h3 className="font-heading font-bold text-xs sm:text-sm text-foreground flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
          <span>প্রধান শারীরিক উপসর্গ ও সমস্যাসমূহ (Target Symptoms)</span>
        </h3>
        <ul
          role="list"
          className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-muted-foreground"
        >
          {symptomKeywords.map((symptom, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 p-3 rounded-2xl bg-muted/40 border border-border/50 text-foreground/90 font-medium hover:bg-muted/70 transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-primary mt-1 shrink-0" aria-hidden="true" />
              <span className="leading-snug">{symptom}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Structured Clinical Scope & Chronic Care Bullets */}
      <div className="space-y-3 pt-2">
        <h3 className="font-heading font-bold text-xs sm:text-sm text-foreground flex items-center gap-2">
          <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
          <span>কখন কালক্ষেপণ না করে দ্রুত বিশেষজ্ঞ পরামর্শ নেবেন?</span>
        </h3>
        <ul role="list" className="space-y-2 text-xs text-muted-foreground">
          <li className="flex items-start gap-2 text-foreground/85">
            <span className="font-bold text-primary">•</span>
            <span>
              <strong>দীর্ঘস্থায়ী উপসর্গ:</strong> সমস্যাটি ৩–৫ দিনের বেশি সময় ধরে স্থায়ী হলে বা নিয়মিত ওষুধ সেবনের পরেও না কমলে।
            </span>
          </li>
          <li className="flex items-start gap-2 text-foreground/85">
            <span className="font-bold text-primary">•</span>
            <span>
              <strong>ল্যাব টেস্টের অস্বাভাবিক ফলাফল:</strong> রক্ত পরীক্ষা, এক্স-রে, ইসিজি, আল্ট্রাসনোগ্রাম বা হরমোন রিপোর্টে অস্বাভাবিক মান পরিলক্ষিত হলে।
            </span>
          </li>
          <li className="flex items-start gap-2 text-foreground/85">
            <span className="font-bold text-primary">•</span>
            <span>
              <strong>ক্রনিক রোগের নিয়মিত ফলোআপ:</strong> উচ্চ রক্তচাপ, ডায়াবেটিস, হার্টের রোগ, কিডনি সমস্যা বা বাত-ব্যথার নিয়মিত প্রেসক্রিপশন সমন্বয়ের জন্য।
            </span>
          </li>
          <li className="flex items-start gap-2 text-foreground/85">
            <span className="font-bold text-primary">•</span>
            <span>
              <strong>বিশেষজ্ঞ রেফারেল:</strong> পল্লী চিকিৎসক বা প্রাথমিক স্বাস্থ্যসেবা কেন্দ্র থেকে সুনির্দিষ্ট {deptLabel} কনসালট্যান্ট দেখানোর পরামর্শ পেলে।
            </span>
          </li>
        </ul>
      </div>

      {/* Relevant Symptom Directory Links */}
      {matchedSymptomGuides.length > 0 && (
        <div className="pt-3 border-t border-border/60 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
              <FileSpreadsheet className="h-3.5 w-3.5 text-primary" />
              <span>সম্পর্কিত উপসর্গ নির্দেশিকা (Symptom Guides)</span>
            </span>
            <Link
              href="/symptoms"
              prefetch={false}
              className="text-[11px] font-bold text-primary hover:underline flex items-center gap-0.5"
            >
              <span>সকল উপসর্গ</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {matchedSymptomGuides.map((guide) => (
              <Link
                key={guide.id}
                href={`/symptoms/${guide.slug}`}
                prefetch={false}
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl bg-background border border-border/80 hover:border-primary text-foreground hover:text-primary transition-colors shadow-2xs"
              >
                <span>{guide.popularQueryBn || guide.titleBn}</span>
                <ArrowRight className="h-3 w-3 text-muted-foreground" />
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Emergency Triage Disclaimer */}
      <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
        <ShieldAlert className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>জরুরি সতর্কতা:</strong> তীব্র বুকে ব্যথা ও ঘাম, আকস্মিক শ্বাসরোধ, শরীরের কোনো অঙ্গ অবশ হয়ে যাওয়া বা অচেতন হয়ে পড়ার মতো জরুরি পরিস্থিতিতে চেম্বার সিরিয়ালের জন্য অপেক্ষা না করে অবিলম্বে নিকটস্থ ফেনী সদর হাসপাতাল জরুরি বিভাগ বা কার্ডিয়াক কেয়ার ইউনিটে যান।
        </p>
      </div>
    </section>
  );
}
