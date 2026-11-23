"use client";

import { useState } from "react";
import Link from "next/link";
import { DoctorSpecialtyGroup, DoctorSpecialistItem } from "@/types/blog";
import {
  Stethoscope,
  HeartPulse,
  Activity,
  UserCheck,
  Baby,
  Bone,
  Phone,
  MapPin,
  Clock,
  Calendar,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Eye,
  Ear,
  Brain,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BlogReviewCardWrapper } from "./BlogReviewCardWrapper";

interface DoctorSpecialtySectionProps {
  doctorGroups: DoctorSpecialtyGroup[];
  titleBn?: string;
  subtitleBn?: string;
}

const DEPARTMENT_ICONS: Record<string, React.ElementType> = {
  medicine: Stethoscope, pulmonology: Activity, respiratory: Activity, "chest-medicine": Activity,
  cardiology: HeartPulse, "clinical-cardiology": HeartPulse, "hypertension-vascular": Activity, "echo-preventive": Sparkles,
  surgery: Activity, "general-laparoscopy": Activity, "colorectal-proctology": ShieldCheck, "pediatric-breast-urology": Sparkles,
  gynecology: UserCheck, "high-risk-pregnancy": Baby, "infertility-laparoscopy": Sparkles, "maternal-fetal-care": UserCheck,
  pediatrics: Baby, "general-pediatrics": Baby, "neonatology-nicu": ShieldCheck, "pediatric-subspecialties": Sparkles,
  orthopedics: Bone, rheumatology: Bone, "trauma-fracture": Bone, "spine-arthroscopy": Activity, "arthritis-joint-care": Sparkles,
  dermatology: Sparkles, "general-dermatology": Sparkles, "dermatosurgery-cosmetology": ShieldCheck, "vd-sexology": Activity, "skin-allergy": Sparkles,
  ophthalmology: Eye, "cataract-phaco": Eye, "glaucoma-retina": ShieldCheck, "pediatric-cornea": Sparkles,
  ent: Ear, "ear-hearing": Ear, "nose-sinus": Activity, "throat-head-neck": ShieldCheck,
  neurology: Brain, "stroke-paralysis": Activity, "headache-epilepsy": Sparkles, "neuropathy-neuro-rehab": ShieldCheck,
  diabetes: Activity, "endocrinology-diabetes": Activity, "thyroid-gestational": Sparkles, "diabetic-complications-diet": ShieldCheck,
  psychiatry: Brain, "general-psychiatry": Brain, "child-adolescent-psychiatry": Sparkles, "addiction-counseling-psychiatry": ShieldCheck,
  "gynae-obs-opd": UserCheck, "pediatrics-opd": Baby, "medicine-cardiology-opd": Stethoscope, "surgery-ortho-ent-eye-opd": Activity,
};

export function DoctorSpecialtySection({
  doctorGroups,
  titleBn,
  subtitleBn,
}: DoctorSpecialtySectionProps) {
  const [selectedDept, setSelectedDept] = useState<string>("all");

  const validGroups = (doctorGroups || []).filter(
    (group) => Array.isArray(group.doctors) && group.doctors.length > 0
  );

  if (validGroups.length === 0) {
    return null;
  }

  const getGroupKey = (group: DoctorSpecialtyGroup, idx: number) => {
    return group.department || (group as unknown as { specialtyId?: string }).specialtyId || `dept-group-${idx}`;
  };

  const filteredGroups =
    selectedDept === "all"
      ? validGroups
      : validGroups.filter((group, idx) => {
          const dept = getGroupKey(group, idx);
          return selectedDept === dept || selectedDept === `${dept}-${idx}`;
        });

  return (
    <section id="specialist-doctors" className="scroll-mt-24 space-y-8">
      <div>
        <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider mb-1.5">
          <Sparkles className="h-4 w-4" />
          <span>যাচাইকৃত বিশেষজ্ঞ তালিকা</span>
        </div>
        <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
          {titleBn
            ? titleBn.includes("কোথায়")
              ? titleBn
              : titleBn.replace(/^([০-৯১-৯\d]+[\.\s]*)/, "$1কোথায় দেখাবেন: ")
            : "২. কোথায় দেখাবেন: ফেনীর শীর্ষ বিশেষজ্ঞ ডাক্তারদের তালিকা ও চেম্বার শিডিউল"}
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
          {subtitleBn || "ফেনী সদর হাসপাতাল রোড ও এসএসকে রোডের প্রধান চেম্বারগুলোতে বিএমডিসি নিবন্ধিত অভিজ্ঞ বিশেষজ্ঞ চিকিৎসকরা নিয়মিত রোগী দেখেন; সিরিয়ালের জন্য চেম্বার হটলাইনে সরাসরি যোগাযোগ করুন।"}
        </p>
      </div>

      {/* Department Quick Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          type="button"
          onClick={() => setSelectedDept("all")}
          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
            selectedDept === "all"
              ? "bg-primary text-primary-foreground shadow-xs"
              : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
          }`}
        >
          সকল বিশেষজ্ঞ
        </button>
        {validGroups.map((group, idx) => {
          const dept = getGroupKey(group, idx);
          const Icon = DEPARTMENT_ICONS[dept] || DEPARTMENT_ICONS[group.department] || Stethoscope;
          const hasMultiple = validGroups.filter((g, i) => getGroupKey(g, i) === dept).length > 1;
          const tabKey = hasMultiple ? `tab-${dept}-${idx}` : `tab-${dept}`;
          const isSelected = selectedDept === tabKey || (selectedDept === dept && !hasMultiple);
          const label =
            group.departmentNameBn ||
            (group as unknown as { specialtyNameBn?: string; groupName?: string }).specialtyNameBn ||
            (group as unknown as { groupName?: string }).groupName ||
            group.departmentNameEn ||
            (group as unknown as { specialtyNameEn?: string }).specialtyNameEn ||
            "বিশেষজ্ঞ তালিকা";
          return (
            <button
              key={tabKey}
              type="button"
              onClick={() => setSelectedDept(hasMultiple ? tabKey : dept)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                isSelected
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Specialty Groups */}
      <div className="space-y-10 sm:space-y-12">
        {filteredGroups.map((group, idx) => {
          const dept = getGroupKey(group, idx);
          const Icon = DEPARTMENT_ICONS[dept] || DEPARTMENT_ICONS[group.department] || Stethoscope;
          const hasMultiple = doctorGroups.filter((g, i) => getGroupKey(g, i) === dept).length > 1;
          const sectionId = hasMultiple ? `dept-${dept}-${idx + 1}` : `dept-${dept}`;
          const groupKey = hasMultiple ? `group-${dept}-${idx}` : `group-${dept}`;
          const title =
            group.departmentNameBn ||
            (group as unknown as { specialtyNameBn?: string; groupName?: string }).specialtyNameBn ||
            (group as unknown as { groupName?: string }).groupName ||
            group.departmentNameEn ||
            (group as unknown as { specialtyNameEn?: string }).specialtyNameEn ||
            "বিশেষজ্ঞ তালিকা";
          const desc =
            group.descriptionBn ||
            (group as unknown as { groupSubtitle?: string }).groupSubtitle ||
            `অভিজ্ঞ ${title} চিকিৎসকদের চেম্বার ও বিস্তারিত তালিকা।`;
          return (
            <div
              key={groupKey}
              id={sectionId}
              className="scroll-mt-24 space-y-5"
            >
              <div className="flex items-center gap-3 border-b border-border/70 pb-3">
                <div className="p-2 rounded-xl bg-primary/10 text-primary shrink-0">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-foreground">
                    {title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {desc}
                  </p>
                </div>
              </div>

              {/* Structured Doctor Schedule & Roster Table */}
              <div className="overflow-x-auto rounded-xl border border-border/70 bg-card shadow-xs">
                <table className="w-full min-w-[760px] text-left text-xs sm:text-sm">
                  <thead className="bg-muted/70 text-foreground font-semibold border-b border-border">
                    <tr>
                      <th scope="col" className="w-[30%] min-w-[210px] px-3.5 py-2.5 sm:px-4 sm:py-3">
                        ডাক্তার ও পদবি
                      </th>
                      <th scope="col" className="w-[28%] min-w-[200px] px-3.5 py-2.5 sm:px-4 sm:py-3">
                        বিশেষত্ব ও ডিগ্রি
                      </th>
                      <th scope="col" className="w-[18%] min-w-[140px] px-3.5 py-2.5 sm:px-4 sm:py-3">
                        রুম / চেম্বার
                      </th>
                      <th scope="col" className="w-[14%] min-w-[120px] px-3.5 py-2.5 sm:px-4 sm:py-3">
                        সময়সূচি
                      </th>
                      <th scope="col" className="w-[10%] min-w-[90px] px-3.5 py-2.5 sm:px-4 sm:py-3 text-right">
                        ভিজিট / টিকেট
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {(group.doctors || []).map((doc, docIdx) => {
                      const d = getDoctorFields(doc);
                      return (
                        <tr key={`table-${doc.id || docIdx}`} className="hover:bg-muted/30 transition-colors">
                          <td className="px-3.5 py-2.5 sm:px-4 sm:py-3 align-top">
                            {doc.consultantProfileUrl ? (
                              <Link
                                href={doc.consultantProfileUrl}
                                prefetch={false}
                                className="font-semibold text-foreground hover:text-primary transition-colors block"
                              >
                                {d.name}
                              </Link>
                            ) : (
                              <span className="font-semibold text-foreground block">
                                {d.name}
                              </span>
                            )}
                            <span className="text-[11px] text-primary font-medium block leading-snug mt-0.5">
                              {d.designation}
                            </span>
                          </td>
                          <td className="px-3.5 py-2.5 sm:px-4 sm:py-3 align-top">
                            <span className="text-foreground block font-medium leading-snug">
                              {d.specialty}
                            </span>
                            <span className="text-[11px] text-muted-foreground block line-clamp-2 leading-relaxed mt-0.5">
                              {d.degrees}
                            </span>
                          </td>
                          <td className="px-3.5 py-2.5 sm:px-4 sm:py-3 text-muted-foreground align-top">
                            <span className="font-medium text-foreground block">
                              {d.chamberName || (d.chamberAddress ? d.chamberAddress.split(",")[0] : "")}
                            </span>
                            {d.chamberName && d.chamberAddress && (
                              <span className="text-[11px] text-muted-foreground block">
                                {d.chamberAddress.split(",")[0]}
                              </span>
                            )}
                          </td>
                          <td className="px-3.5 py-2.5 sm:px-4 sm:py-3 text-muted-foreground align-top">
                            <span className="block">{d.visitingHours}</span>
                            {d.visitingDays && (
                              <span className="text-[11px] text-primary block mt-0.5 font-medium">
                                {d.visitingDays}
                              </span>
                            )}
                          </td>
                          <td className="px-3.5 py-2.5 sm:px-4 sm:py-3 text-right font-medium text-emerald-600 dark:text-emerald-400 whitespace-nowrap align-top">
                            {d.fee}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Doctor Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-6 items-stretch">
                {(group.doctors || []).map((doctor, docIdx) => (
                  <DoctorCard
                    key={doctor.id ? `card-${doctor.id}` : `doc-card-${docIdx}`}
                    doctor={doctor}
                    rank={doctor.rank ?? docIdx + 1}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function getDoctorFields(doc: DoctorSpecialistItem) {
  const d = doc as unknown as {
    name?: string;
    designation?: string;
    degrees?: string;
    specialtyFocus?: string;
    chamberName?: string;
    chamberAddress?: string;
    visitingHours?: string;
    visitingDays?: string;
    consultationFee?: string;
    directCallPhone?: string;
  };
  return {
    name: doc.nameBn || d.name || doc.nameEn || "",
    designation: doc.designationBn || d.designation || "",
    degrees: doc.degreesBn || d.degrees || "",
    specialty: doc.specialtyBn || d.specialtyFocus || doc.specialtyEn || "",
    chamberName: doc.chamberNameBn || d.chamberName || "",
    chamberAddress: doc.chamberAddressBn || d.chamberAddress || "",
    visitingHours: doc.visitingHoursBn || d.visitingHours || "",
    visitingDays: doc.visitingDaysBn || d.visitingDays || "",
    fee: doc.consultationFeeBn || d.consultationFee || "",
    cleanPhone: (doc.serialPhone || d.directCallPhone || "").split(",")[0].trim().replace(/[^0-9]/g, ""),
  };
}

function DoctorCard({
  doctor,
  rank,
}: {
  doctor: DoctorSpecialistItem;
  rank: number;
}) {
  const d = getDoctorFields(doctor);

  return (
    <BlogReviewCardWrapper
      sectionId={`doctor-${doctor.id}`}
      rank={rank}
      partnerStatus={doctor.partnerStatus}
      wrapperClassName="h-full flex flex-col"
      contentPadding="p-0 sm:p-5"
      contentSpacing="space-y-4"
      className="flex-1 flex flex-col justify-between"
    >
      <div className="space-y-3">
        {/* Badges */}
        <div className="flex flex-wrap items-center gap-1.5">
          {doctor.featuredBadgeBn && (
            <Badge
              variant="outline"
              className="text-[11px] font-semibold bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/20 hover:text-emerald-950 dark:hover:bg-emerald-500/25 dark:hover:text-emerald-100 transition-colors cursor-default"
            >
              <CheckCircle2 className="h-3 w-3 mr-1" />
              {doctor.featuredBadgeBn}
            </Badge>
          )}
          <Badge
            variant="outline"
            className="text-[11px] font-medium text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-colors cursor-default"
          >
            {d.specialty}
          </Badge>
        </div>

        {/* Doctor Name & Designation */}
        <div>
          <h4 className="font-heading text-base sm:text-lg font-bold text-foreground hover:text-primary transition-colors">
            {doctor.consultantProfileUrl ? (
              <Link
                href={doctor.consultantProfileUrl}
                prefetch={false}
              >
                {d.name}
              </Link>
            ) : (
              <span>{d.name}</span>
            )}
          </h4>
          <p className="text-xs text-primary font-medium mt-0.5">
            {d.designation}
          </p>
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
            {d.degrees}
          </p>
        </div>

        {/* Chamber Details */}
        <div className="rounded-xl bg-muted/40 p-3 space-y-2 text-xs border border-border/50">
          <div className="flex items-start gap-2 text-foreground/90">
            <MapPin className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold">{d.chamberName}</span>
              <p className="text-[11px] text-muted-foreground mt-0.5">
                {d.chamberAddress}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-3.5 w-3.5 text-primary shrink-0" />
            <span className="text-[11px] truncate">{d.visitingDays || "শনি থেকে বৃহস্পতিবার"}</span>
          </div>

          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="h-3.5 w-3.5 text-primary shrink-0" />
            <span className="text-[11px] truncate">{d.visitingHours}</span>
          </div>

          <div className="pt-1 flex items-center justify-between border-t border-border/50 text-[11px]">
            <span className="text-muted-foreground">
              ভিজিট ফি:
            </span>
            <span className="font-bold text-primary">
              {d.fee}
            </span>
          </div>

          {doctor.partnerStatus && (
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 p-2 rounded-lg">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>
                হেলথ ক্লাব কার্ডধারীদের জন্য হাসপাতালে ১০-৩০% বিশেষ ছাড়
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons: Serial Call & Consultant Link */}
      <div className={`pt-1 ${doctor.consultantProfileUrl && d.cleanPhone ? "grid grid-cols-2 gap-2" : "flex flex-col gap-2"}`}>
        {d.cleanPhone && (
          <a
            href={`tel:${d.cleanPhone}`}
            className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-primary text-primary-foreground text-xs font-bold shadow-xs hover:bg-primary/90 transition-colors w-full"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>সিরিয়াল কল</span>
          </a>
        )}

        {doctor.consultantProfileUrl ? (
          <Link
            href={doctor.consultantProfileUrl}
            prefetch={false}
            className="inline-flex items-center justify-center gap-1 py-2 px-3 rounded-xl border border-border bg-muted/50 hover:bg-muted text-foreground text-xs font-semibold transition-colors w-full"
          >
            <span>প্রোফাইল</span>
            <ExternalLink className="h-3 w-3" />
          </Link>
        ) : !d.cleanPhone ? (
          <Link
            href="/consultants"
            prefetch={false}
            className="inline-flex items-center justify-center gap-1 py-2 px-3 rounded-xl border border-border bg-muted/50 hover:bg-muted text-foreground text-xs font-semibold transition-colors w-full"
          >
            <span>ডাক্তার তালিকা</span>
            <ExternalLink className="h-3 w-3" />
          </Link>
        ) : null}
      </div>
    </BlogReviewCardWrapper>
  );
}
