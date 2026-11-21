"use client";

import { useState } from "react";
import Link from "next/link";
import {
  PhoneCall,
  Phone,
  Sparkles,
  ShieldCheck,
  Copy,
  Check,
  Calendar,
  Clock,
  CreditCard,
  Building2,
} from "lucide-react";
import { Doctor, Partner } from "@/services/db";
import { Badge } from "@/components/ui/badge";
import { WhatsAppIcon } from "@/components/ui/SocialBrandIcons";
import { toast } from "sonner";
import { trackEvent } from "@/lib/analytics";
import { trackCallClick, trackPhoneCopy } from "@/lib/callTracking";
import { useCallRouting } from "@/context/CallRoutingContext";
import { DoctorSerialReassurance } from "./DoctorSerialReassurance";
import {
  getDoctorSerialWhatsAppUrl,
  openDoctorSerialWhatsApp,
} from "@/lib/utils/whatsappHelper";
import { getDoctorChambers, parseChamberPhones, formatDialablePhone } from "@/lib/doctorChamberUtils";
import { toBanglaNums } from "@/lib/utils";

interface DoctorSerialCtaCardProps {
  doctor: Doctor & { partner?: Partner | null; resolvedUpazila?: string };
  variant?: "full" | "sidebar" | "compact";
  className?: string;
}

/**
 * High-Converting Doctor Serial & Membership Conversion Concierge Card (TODO-392)
 * Supports one-tap calling, direct pre-filled WhatsApp concierge, partner verification,
 * and high-converting member savings triggers.
 */
export function DoctorSerialCtaCard({
  doctor,
  variant = "full",
  className = "",
}: DoctorSerialCtaCardProps) {
  const { isEnabled, hotline, whatsapp, resolveDialable, resolveCopy, getCopyMessage } =
    useCallRouting();
  const [includeDiscount, setIncludeDiscount] = useState(true);
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  // Geographic scope: Health Club partner contracts are strictly in Feni Sadar
  const isPartnerChamber = Boolean(
    doctor.partnerId &&
      (!doctor.partner?.upazila || doctor.partner?.upazila === "feni-sadar")
  );

  const chambers = getDoctorChambers(doctor);
  const isMultiChamber = chambers.length > 1;

  const phoneNumbers = parseChamberPhones(doctor.serialPhone);

  // Multi-chamber phone check: whether all chambers share the exact same hotline list
  const chamberPhoneSets = chambers.map((chamber) => parseChamberPhones(chamber.serialPhone));
  const firstChamberPhonesKey = (chamberPhoneSets[0] || []).join("|");
  const allChambersSamePhone =
    chamberPhoneSets.length > 1 &&
    chamberPhoneSets.every((phones) => phones.join("|") === firstChamberPhonesKey);
  const unifiedMultiPhones = allChambersSamePhone
    ? chamberPhoneSets[0] || []
    : [];

  const conciergeOptions = {
    doctorName: doctor.name,
    doctorNameEn: doctor.nameEn,
    specialty: doctor.specialty,
    chamberName: doctor.chamberName,
    chamberAddress: doctor.chamberAddress,
    visitingDays: doctor.visitingDays,
    visitingHours: doctor.visitingHours,
    consultationFee: doctor.consultationFee,
    isPartnerChamber,
    includeMemberDiscount: includeDiscount,
  };

  const whatsappUniversalUrl = getDoctorSerialWhatsAppUrl(
    conciergeOptions,
    isEnabled ? whatsapp : undefined
  );

  const handleCopy = async (phone: string) => {
    try {
      const targetPhone = resolveCopy(phone);
      await navigator.clipboard.writeText(targetPhone);
      setCopiedPhone(phone);
      toast.success(getCopyMessage(doctor.name));
      setTimeout(() => setCopiedPhone(null), 2500);

      trackPhoneCopy({
        entityType: "doctor",
        entityId: doctor.id,
        entityName: doctor.name,
        entitySlug: doctor.slug,
        phoneNumber: targetPhone,
        phoneType: "serial",
        sourceComponent: "DoctorSerialCtaCard:copy",
      });
    } catch {
      toast.error("নাম্বার কপি করা সম্ভব হয়নি।");
    }
  };

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.preventDefault();
    trackEvent("doctor_serial_click", {
      doctor_id: doctor.id,
      doctor_name: doctor.name,
      specialty: doctor.specialty,
      hospital: doctor.chamberName,
      phone: isEnabled ? whatsapp : "whatsapp_concierge",
    });
    openDoctorSerialWhatsApp(conciergeOptions, isEnabled ? whatsapp : undefined);
  };

  const handleCallClick = (phone: string) => {
    trackCallClick({
      entityType: "doctor",
      entityId: doctor.id,
      entityName: doctor.name,
      entitySlug: doctor.slug,
      phoneNumber: isEnabled ? hotline : phone,
      phoneType: "serial",
      sourceComponent: "DoctorSerialCtaCard",
    });
  };

  const isSidebar = variant === "sidebar";

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border-2 ${
          isPartnerChamber
            ? "border-emerald-500/40 bg-gradient-to-br from-emerald-500/10 via-card to-card shadow-md shadow-emerald-500/5"
            : "border-primary/30 bg-gradient-to-br from-primary/5 via-card to-card shadow-xs"
        } p-5 sm:p-7 space-y-6 ${className}`}
      >
        {/* Glow effect */}
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-36 h-36 rounded-full bg-primary/10 blur-2xl pointer-events-none" />

        {/* Card Header */}
        <div className="space-y-3 relative z-10">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-xl bg-primary text-white flex items-center justify-center shrink-0 shadow-xs">
                <PhoneCall className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-heading font-extrabold text-base sm:text-lg text-foreground leading-tight">
                  চেম্বার সিরিয়াল ও বুকিং সহায়তা
                </h3>
                <p className="text-xs text-muted-foreground">
                  সরাসরি হটলাইন ও হেলথ ক্লাব কনসিয়ার্জ
                </p>
              </div>
            </div>

            {isPartnerChamber ? (
              <Badge className="bg-emerald-600/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/30 text-xs font-bold gap-1 py-1 px-3 rounded-full">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>পার্টনার চেম্বার (ফেনী সদর)</span>
              </Badge>
            ) : (
              <Badge variant="outline" className="text-muted-foreground border-border text-[11px] font-semibold gap-1 py-0.5 px-2.5 rounded-full">
                <Building2 className="h-3 w-3 text-primary" />
                <span>অফিসিয়াল চেম্বার তথ্য</span>
              </Badge>
            )}
          </div>

          {/* Quick Schedule Overview Pills */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-muted/40 border border-border/50 text-foreground font-medium">
              <Calendar className="h-3.5 w-3.5 text-primary shrink-0" />
              <span className="truncate">{doctor.visitingDays || "নিয়মিত চেম্বার"}</span>
            </div>
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-muted/40 border border-border/50 text-foreground font-medium">
              <Clock className="h-3.5 w-3.5 text-primary shrink-0" />
              <span className="truncate">{doctor.visitingHours || "চেম্বার সময়সূচী"}</span>
            </div>
          </div>

          {doctor.consultationFee && (
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs">
              <span className="text-amber-900 dark:text-amber-300 font-semibold flex items-center gap-1.5">
                <CreditCard className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                <span>পরামর্শ ফি (Consultation Fee):</span>
              </span>
              <span className="font-heading font-extrabold text-amber-800 dark:text-amber-200">
                {doctor.consultationFee}
              </span>
            </div>
          )}
        </div>

        {/* Official Direct Hotlines or Central Concierge */}
        <div className="space-y-2.5 relative z-10">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-bold text-foreground">
              {isEnabled ? "হেলথ ক্লাব সিরিয়াল হটলাইন:" : "সরাসরি চেম্বার সিরিয়াল হটলাইন:"}
            </span>
            <span className="text-[11px]">এক ক্লিকে ডায়াল</span>
          </div>

          {isEnabled ? (
            <div className="space-y-2.5">
              <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold text-foreground">
                  <span className="flex items-center gap-1.5 text-emerald-800 dark:text-emerald-300">
                    <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>সেন্ট্রাল সিরিয়াল কনসিয়ার্জ</span>
                  </span>
                  <Badge className="bg-emerald-600 text-white text-[10px] font-bold">অফিসিয়াল হেল্পলাইন</Badge>
                </div>
                <p className="text-[11px] text-muted-foreground leading-snug">
                  কল বা হোয়াটসঅ্যাপ করুন। হেলথ ক্লাব টিম আপনার হয়ে ডাক্তারের চেম্বার সিরিয়াল নিশ্চিত করবে।
                </p>
              </div>
              <div className="flex items-center justify-between p-2.5 sm:p-3 rounded-2xl bg-card border-2 border-emerald-500/30 hover:border-emerald-500/60 transition-all shadow-xs">
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <Phone className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span className="font-heading font-bold text-sm sm:text-base text-foreground font-mono tracking-wide truncate">
                    {hotline}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy(hotline)}
                    className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
                    title="নাম্বার কপি করুন"
                    aria-label="নাম্বার কপি করুন"
                  >
                    {copiedPhone === hotline ? (
                      <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                  <a
                    href={`tel:${resolveDialable(hotline)}`}
                    onClick={() => handleCallClick(hotline)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-xs font-bold transition-all shadow-xs"
                  >
                    <span>কল দিন</span>
                  </a>
                </div>
              </div>
            </div>
          ) : isMultiChamber ? (
            allChambersSamePhone ? (
              <div className="space-y-2.5">
                <div className="p-3.5 rounded-2xl bg-muted/20 border border-border/80 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold text-foreground">
                    <span className="flex items-center gap-1.5 truncate">
                      <Building2 className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span className="truncate">
                        {chambers.map((c) => c.chamberName).join(" • ")}
                      </span>
                    </span>
                    <span className="text-[10px] text-primary bg-primary/10 px-2 py-0.5 rounded shrink-0">
                      সকল চেম্বারের কমন সিরিয়াল
                    </span>
                  </div>

                  <div className={`grid ${unifiedMultiPhones.length > 1 && !isSidebar ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"} gap-2 pt-0.5`}>
                    {unifiedMultiPhones.map((phone, idx) => {
                      const cleanPhone = formatDialablePhone(phone);
                      const isCopied = copiedPhone === phone;
                      return (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-2.5 sm:p-3 rounded-2xl bg-card border-2 border-primary/25 hover:border-primary/50 transition-all shadow-xs"
                        >
                          <div className="flex items-center gap-2 min-w-0 flex-1">
                            <Phone className="h-4 w-4 text-primary shrink-0" />
                            <span className="font-heading font-bold text-sm sm:text-base text-foreground font-mono tracking-wide truncate">
                              {phone}
                            </span>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleCopy(phone)}
                              className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
                              title="নাম্বার কপি করুন"
                              aria-label="নাম্বার কপি করুন"
                            >
                              {isCopied ? (
                                <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                              ) : (
                                <Copy className="h-4 w-4" />
                              )}
                            </button>
                            <a
                              href={`tel:${cleanPhone}`}
                              onClick={() => handleCallClick(phone)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-xs font-bold transition-all shadow-xs"
                            >
                              <span>কল দিন</span>
                            </a>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {chambers.map((chamber, cIdx) => {
                  const cPhones = parseChamberPhones(chamber.serialPhone);
                  return (
                    <div
                      key={cIdx}
                      className="p-3 rounded-2xl bg-muted/20 border border-border/80 space-y-2"
                    >
                      <div className="flex items-center justify-between text-xs font-bold text-foreground">
                        <span className="flex items-center gap-1.5 truncate">
                          <Building2 className="h-3.5 w-3.5 text-primary shrink-0" />
                          <span className="truncate">{chamber.chamberName}</span>
                        </span>
                        <span className="text-[10px] text-primary bg-primary/10 px-2 py-0.5 rounded shrink-0">
                          চেম্বার {toBanglaNums(cIdx + 1)}
                        </span>
                      </div>

                      <p className="text-[11px] text-muted-foreground truncate">
                        {chamber.visitingDays} ({chamber.visitingHours})
                      </p>

                      <div className="space-y-1.5 pt-0.5">
                        {cPhones.map((phone, idx) => {
                          const cleanPhone = formatDialablePhone(phone);
                          const isCopied = copiedPhone === phone;
                          return (
                            <div
                              key={idx}
                              className="flex items-center justify-between p-2 rounded-xl bg-card border border-primary/20 hover:border-primary/40 transition-all shadow-xs"
                            >
                              <div className="flex items-center gap-2 min-w-0 flex-1">
                                <Phone className="h-3.5 w-3.5 text-primary shrink-0" />
                                <span className="font-heading font-bold text-xs sm:text-sm text-foreground font-mono tracking-wide truncate">
                                  {phone}
                                </span>
                              </div>

                              <div className="flex items-center gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => handleCopy(phone)}
                                  className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
                                  title="নাম্বার কপি করুন"
                                  aria-label="নাম্বার কপি করুন"
                                >
                                  {isCopied ? (
                                    <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                                  ) : (
                                    <Copy className="h-3.5 w-3.5" />
                                  )}
                                </button>
                                <a
                                  href={`tel:${cleanPhone}`}
                                  onClick={() => handleCallClick(phone)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary hover:bg-primary-dark text-white text-[11px] font-bold transition-all shadow-xs"
                                >
                                  <span>কল দিন</span>
                                </a>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )
          ) : (
            <div className={`grid ${phoneNumbers.length > 1 && !isSidebar ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"} gap-2`}>
              {phoneNumbers.map((phone, idx) => {
                const cleanPhone = formatDialablePhone(phone);
                const isCopied = copiedPhone === phone;
                return (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2.5 sm:p-3 rounded-2xl bg-card border-2 border-primary/25 hover:border-primary/50 transition-all shadow-xs"
                  >
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      <Phone className="h-4 w-4 text-primary shrink-0" />
                      <span className="font-heading font-bold text-sm sm:text-base text-foreground font-mono tracking-wide truncate">
                        {phone}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopy(phone)}
                        className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
                        title="নাম্বার কপি করুন"
                        aria-label="নাম্বার কপি করুন"
                      >
                        {isCopied ? (
                          <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                      <a
                        href={`tel:${cleanPhone}`}
                        onClick={() => handleCallClick(phone)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-xs font-bold transition-all shadow-xs"
                      >
                        <span>কল দিন</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* WhatsApp Concierge Integration */}
        <div className="space-y-3 pt-2 border-t border-border/70 relative z-10">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span>হেলথ ক্লাব কনসিয়ার্জ সহায়তা:</span>
            </span>
            <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
              ফ্রি সার্ভিস
            </span>
          </div>

          {/* Toggle for Member Discount Inquiry */}
          <label className="flex items-start gap-2.5 p-2.5 rounded-xl bg-muted/40 border border-border/50 cursor-pointer select-none text-xs text-foreground/90">
            <input
              type="checkbox"
              checked={includeDiscount}
              onChange={(e) => setIncludeDiscount(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded text-primary focus:ring-primary border-border cursor-pointer"
            />
            <span className="leading-snug">
              সিরিয়াল রিকোয়েস্টে <strong className="text-primary font-bold">১০-৩০% মেম্বার ছাড়</strong> সুবিধার তথ্য অন্তর্ভুক্ত রাখুন
            </span>
          </label>

          {/* Primary WhatsApp Action Button */}
          <a
            href={whatsappUniversalUrl}
            onClick={handleWhatsAppClick}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-heading font-bold text-xs sm:text-sm shadow-md shadow-emerald-600/20 transition-all cursor-pointer group"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0 transition-transform group-hover:scale-110" />
            <span>হোয়াটসঅ্যাপে সরাসরি সিরিয়াল সহায়তা নিন</span>
          </a>

          <p className="text-[11px] text-muted-foreground text-center leading-relaxed">
            * ওয়ান-ক্লিকে ডাক্তারের নাম, শিডিউল ও ভিজিট ফিসহ স্বয়ংক্রিয় মেসেজ সেন্ড হবে।
          </p>
        </div>

        {/* Member Discount Transparency Reassurance & Probashi Desk */}
        <DoctorSerialReassurance
          doctorId={doctor.id}
          isPartnerChamber={isPartnerChamber}
        />
      </div>
  );
}
