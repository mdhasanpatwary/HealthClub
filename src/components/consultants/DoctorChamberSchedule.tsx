"use client";

import {
  Calendar,
  Clock,
  MapPin,
  Building2,
  Phone,
  Clock3,
  CreditCard,
  Layers,
} from "lucide-react";
import { Doctor, Partner } from "@/services/db";
import { Card } from "@/components/ui/card";
import { DoctorAvailabilityBadge } from "@/components/ui/doctors/DoctorAvailabilityBadge";
import {
  getDoctorChambers,
  parseChamberPhones,
  formatDialablePhone,
  type DoctorChamberItem,
} from "@/lib/doctorChamberUtils";
import { toBanglaNums } from "@/lib/utils";
import { isAvailableOnDay } from "@/lib/doctorAvailability";
import { trackCallClick } from "@/lib/callTracking";
import { useCallRouting } from "@/context/CallRoutingContext";

interface DoctorChamberScheduleProps {
  doctor: Doctor & { partner?: Partner | null };
  /** Whether to render direct serial hotline buttons inside the chamber schedule card. Defaults to false since DoctorSerialCtaCard renders dedicated hotlines. */
  showHotlines?: boolean;
}

/**
 * Chamber Schedule, Address, Visiting Timings & Serial Hotlines.
 * Fully supports single or multiple chambers (e.g., DD Lab + Vital-1).
 */
export function DoctorChamberSchedule({
  doctor,
  showHotlines = false,
}: DoctorChamberScheduleProps) {
  const chambers = getDoctorChambers(doctor);
  const isMultiChamber = chambers.length > 1;

  // Single chamber fallback if none found
  const displayChambers =
    chambers.length > 0
      ? chambers
      : [
          {
            chamberName: doctor.chamberName,
            chamberAddress: doctor.chamberAddress,
            roomNo: doctor.roomNo || undefined,
            visitingDays: doctor.visitingDays,
            visitingHours: doctor.visitingHours,
            serialPhone: doctor.serialPhone,
            consultationFee: doctor.consultationFee || undefined,
          },
        ];

  return (
    <Card className="rounded-3xl border-border/80 bg-card p-5 sm:p-7 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-border/60">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
            {isMultiChamber ? (
              <Layers className="h-5 w-5" />
            ) : (
              <Calendar className="h-5 w-5" />
            )}
          </div>
          <div>
            <h2 className="font-heading font-bold text-base sm:text-lg text-foreground flex items-center gap-2 flex-wrap">
              <span>চেম্বার সিরিয়াল ও ভিজিটিং সময় (Chamber Serial &amp; Visiting Hours)</span>
              {isMultiChamber && (
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                  {toBanglaNums(displayChambers.length)}টি চেম্বার
                </span>
              )}
            </h2>
            <p className="text-xs text-muted-foreground">
              {isMultiChamber
                ? displayChambers.map((c) => c.chamberName).join(" • ")
                : doctor.chamberName}
            </p>
          </div>
        </div>
        <DoctorAvailabilityBadge doctor={doctor} size="sm" />
      </div>

      {/* Chambers List */}
      <div className="space-y-6">
        {displayChambers.map((chamber, idx) => (
          <ChamberScheduleItem
            key={idx}
            chamber={chamber}
            index={idx}
            isMultiChamber={isMultiChamber}
            showHotlines={showHotlines}
            doctorId={doctor.id}
            doctorName={doctor.name}
            doctorSlug={doctor.slug}
          />
        ))}
      </div>
    </Card>
  );
}

interface ChamberScheduleItemProps {
  chamber: DoctorChamberItem;
  index: number;
  isMultiChamber: boolean;
  showHotlines?: boolean;
  doctorId?: string;
  doctorName?: string;
  doctorSlug?: string | null;
}

function ChamberScheduleItem({
  chamber,
  index,
  isMultiChamber,
  showHotlines = false,
  doctorId,
  doctorName,
  doctorSlug,
}: ChamberScheduleItemProps) {
  const { isEnabled, hotline, resolveDialable } = useCallRouting();
  const phoneNumbers = parseChamberPhones(chamber.serialPhone);
  const displayPhones = isEnabled ? [hotline] : phoneNumbers;
  const isChamberToday = isAvailableOnDay(chamber.visitingDays);
  const isChamberFriday = isAvailableOnDay(chamber.visitingDays, 5);

  return (
    <div
      className={`space-y-4 ${
        isMultiChamber
          ? "p-4 sm:p-5 rounded-2xl border border-border/70 bg-muted/20"
          : ""
      }`}
    >
      {/* Chamber Header & Address */}
      <div className="bg-muted/40 border border-border/60 rounded-2xl p-4 sm:p-5 space-y-3">
        <div className="flex items-start gap-3">
          <Building2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-heading font-bold text-sm sm:text-base text-foreground">
                {chamber.chamberName}
              </h3>
              {isMultiChamber && (
                <span className="text-[11px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-lg">
                  চেম্বার {toBanglaNums(index + 1)}
                </span>
              )}
              {isChamberToday && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>আজ রোগী দেখেন</span>
                </span>
              )}
              {isChamberFriday && (
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-primary dark:text-emerald-400 bg-primary/10 border border-primary/25 px-2 py-0.5 rounded-full">
                  <span>শুক্রবার চেম্বার</span>
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
              <span>{chamber.chamberAddress}</span>
            </p>
            {chamber.roomNo && (
              <p className="text-xs font-semibold text-primary inline-flex items-center gap-1 mt-1 bg-primary/10 px-2.5 py-0.5 rounded-lg">
                <span>রুম নং:</span>
                <span>{chamber.roomNo}</span>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Timing & Visiting Schedule Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 space-y-1">
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-xs">
            <Clock3 className="h-4 w-4 shrink-0" />
            <span>রোগী দেখার দিন</span>
          </div>
          <p className="font-heading font-bold text-sm sm:text-base text-foreground pt-1">
            {chamber.visitingDays || "যোগাযোগ সাপেক্ষে"}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-primary/5 border border-primary/20 space-y-1">
          <div className="flex items-center gap-2 text-primary font-bold text-xs">
            <Clock className="h-4 w-4 shrink-0" />
            <span>সময়সূচী</span>
          </div>
          <p className="font-heading font-bold text-sm sm:text-base text-foreground pt-1">
            {chamber.visitingHours || "সিরিয়ালে জানানো হবে"}
          </p>
        </div>
      </div>

      {/* Consultation Fee & Visit Breakdown */}
      {chamber.consultationFee && (
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-500/5 border border-amber-500/25 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-800 dark:text-amber-300">
              <CreditCard className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>ভিজিট ফি বিবরণী (Consultation Fee)</span>
            </div>
            <span className="font-heading font-extrabold text-base sm:text-lg text-amber-700 dark:text-amber-300">
              {chamber.consultationFee}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
            <div className="p-2.5 rounded-xl bg-background/80 border border-border/50 space-y-0.5">
              <span className="text-[10px] text-muted-foreground block font-semibold">
                নতুন রোগী কনসালটেশন
              </span>
              <span className="font-bold text-foreground block">
                {chamber.consultationFee.includes("-")
                  ? chamber.consultationFee.split("-")[1].trim()
                  : chamber.consultationFee}
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-background/80 border border-border/50 space-y-0.5">
              <span className="text-[10px] text-muted-foreground block font-semibold">
                পুরাতন / ফলোআপ রোগী
              </span>
              <span className="font-bold text-foreground block">
                {chamber.consultationFee.includes("-")
                  ? `${chamber.consultationFee.split("-")[0].trim()} (বা চেম্বার নিয়ম)`
                  : "চেম্বারের নিয়মানুযায়ী নির্ধারিত ফলোআপ ছাড়"}
              </span>
            </div>
          </div>

          <p className="text-[11px] text-muted-foreground/90 leading-relaxed">
            * চেম্বারের সরাসরি হটলাইনে কল দিয়ে সিরিয়াল নিশ্চিত করে নির্ধারিত সময়ে উপস্থিত হওয়ার পরামর্শ দেওয়া হচ্ছে।
          </p>
        </div>
      )}

      {/* Direct Serial Helpline List for this specific chamber (only when showHotlines=true) */}
      {showHotlines && displayPhones.length > 0 && (
        <div className="space-y-2.5 pt-1">
          <h4 className="font-heading font-bold text-xs text-foreground uppercase tracking-wider text-muted-foreground flex items-center justify-between">
            <span>
              {isEnabled
                ? "হেলথ ক্লাব সিরিয়াল হটলাইন"
                : isMultiChamber
                ? `${chamber.chamberName} - সিরিয়াল ও বুকিং নাম্বার`
                : "চেম্বার সিরিয়াল ও বুকিং নাম্বার"}
            </span>
            <span className="text-[10px] text-primary font-semibold">
              {isEnabled ? "সেন্ট্রাল কল" : "সরাসরি কল"}
            </span>
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {displayPhones.map((phone, pIdx) => (
              <a
                key={pIdx}
                href={`tel:${isEnabled ? resolveDialable(hotline) : formatDialablePhone(phone)}`}
                onClick={() => {
                  trackCallClick({
                    entityType: "doctor",
                    entityId: doctorId,
                    entityName: doctorName || chamber.chamberName,
                    entitySlug: doctorSlug || null,
                    phoneNumber: isEnabled ? hotline : phone.trim(),
                    phoneType: "serial",
                    sourceComponent: "DoctorChamberSchedule",
                  });
                }}
                className="flex items-center justify-between p-3 rounded-2xl border-2 border-primary/20 bg-primary/5 hover:bg-primary/10 transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-primary" />
                  <span className="font-heading font-bold text-sm text-foreground font-mono">
                    {phone}
                  </span>
                </div>
                <span className="text-[11px] font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-xl group-hover:bg-primary group-hover:text-white transition-colors">
                  কল দিন
                </span>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
