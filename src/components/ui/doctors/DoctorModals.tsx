"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Phone, PhoneCall, Calendar, Building2, X, Sparkles, ArrowRight, Layers, Copy, Check
} from "lucide-react";
import { Doctor } from "@/services/db";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/SocialBrandIcons";
import { DoctorAvailabilityBadge, DoctorNoticeBanner } from "./DoctorAvailabilityBadge";
import { trackEvent } from "@/lib/analytics";
import { trackCallClick, trackPhoneCopy } from "@/lib/callTracking";
import { toast } from "sonner";
import {
  getDoctorSerialWhatsAppUrl,
  openDoctorSerialWhatsApp,
} from "@/lib/utils/whatsappHelper";
import { getDoctorChambers, parseChamberPhones, formatDialablePhone } from "@/lib/doctorChamberUtils";
import { toBanglaNums } from "@/lib/utils";

import { DoctorAvatar } from "./DoctorAvatar";
export { DoctorAvatar };

interface DoctorSerialModalProps {
  doctor: Doctor;
  onClose: () => void;
}

export function DoctorSerialModal({ doctor, onClose }: DoctorSerialModalProps) {
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleCopy = async (e: React.MouseEvent, phone: string) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(phone);
      setCopiedPhone(phone);
      toast.success(`সিরিয়াল নাম্বার কপি করা হয়েছে: ${phone}`);
      setTimeout(() => setCopiedPhone(null), 2500);

      trackPhoneCopy({
        entityType: "doctor",
        entityId: doctor.id,
        entityName: doctor.name,
        entitySlug: doctor.slug,
        phoneNumber: phone.trim(),
        phoneType: "serial",
        sourceComponent: "DoctorSerialModal:copy",
      });
    } catch {
      toast.error("নাম্বার কপি করা সম্ভব হয়নি।");
    }
  };

  const chambers = getDoctorChambers(doctor);
  const isMultiChamber = chambers.length > 1;

  const chamberPhoneSets = chambers.map((chamber) => parseChamberPhones(chamber.serialPhone));
  const firstChamberPhonesKey = (chamberPhoneSets[0] || []).join("|");
  const allChambersSamePhone =
    chamberPhoneSets.length > 1 &&
    chamberPhoneSets.every((phones) => phones.join("|") === firstChamberPhonesKey);
  const unifiedMultiPhones = allChambersSamePhone
    ? chamberPhoneSets[0] || []
    : [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="serial-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-md max-h-[90vh] overflow-y-auto bg-card border border-border rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4 animate-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-1.5 text-muted-foreground hover:text-foreground rounded-full hover:bg-muted cursor-pointer"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3 pr-6">
          <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
            {isMultiChamber ? (
              <Layers className="h-6 w-6" />
            ) : (
              <PhoneCall className="h-6 w-6" />
            )}
          </div>
          <div className="space-y-1">
            <h4 id="serial-modal-title" className="font-heading font-bold text-base text-foreground flex items-center gap-2">
              <span>চেম্বার সিরিয়াল ও বুকিং</span>
              {isMultiChamber && (
                <span className="text-[10px] font-bold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full">
                  {toBanglaNums(chambers.length)}টি চেম্বার
                </span>
              )}
            </h4>
            <p className="text-xs text-primary font-semibold">
              {doctor.name}
            </p>
            <div className="pt-0.5">
              <DoctorAvailabilityBadge doctor={doctor} size="sm" />
            </div>
          </div>
        </div>

        {doctor.notice && (
          <DoctorNoticeBanner notice={doctor.notice} />
        )}

        {/* Single Chamber info summary */}
        {!isMultiChamber && (
          <div className="bg-muted/40 p-3.5 rounded-2xl space-y-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-2 font-medium text-foreground">
              <Building2 className="h-4 w-4 text-primary shrink-0" />
              <span>{doctor.chamberName}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5 text-primary shrink-0" />
              <span>
                {doctor.visitingDays} ({doctor.visitingHours})
              </span>
            </div>
            {doctor.consultationFee && (
              <div className="text-primary font-bold">
                পরামর্শ ফি: {doctor.consultationFee}
              </div>
            )}
          </div>
        )}

        {/* In-Funnel Member Savings Smart Prompt (Presented BEFORE Dialing) */}
        <div className="relative overflow-hidden rounded-2xl border-2 border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-primary/5 to-teal-500/10 p-3.5 space-y-2.5">
          <div className="flex items-start gap-2.5">
            <div className="h-7 w-7 rounded-xl bg-primary text-white flex items-center justify-center shrink-0 shadow-xs mt-0.5">
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="space-y-1 min-w-0 flex-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                  মেম্বারশিপ সুবিধা
                </span>
                <span className="text-[10px] font-bold text-amber-700 dark:text-amber-400 bg-amber-500/15 border border-amber-500/30 px-2 py-0.5 rounded-full">
                  ১০০% ফ্রি কার্ড
                </span>
              </div>
              <h5 className="font-heading font-bold text-xs sm:text-sm text-foreground leading-snug">
                ডাক্তারের টেস্টে ১০-৩০% মেম্বার ছাড় চান?
              </h5>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                ডাক্তার দেখানোর পর প্রেসক্রিপশনের টেস্টে ফেনী সদরের পার্টনার হাসপাতালে <strong className="text-foreground font-semibold">১০-৩০% নিশ্চিত ছাড়</strong> পেতে এখনই ফ্রি ডিজিটাল কার্ড সাথে রাখুন।
              </p>
            </div>
          </div>

          <Link
            prefetch={false}
            href="/membership"
            onClick={() => {
              trackEvent("membership_funnel", {
                step: "serial_cta_click",
                source: `doctor_serial_modal_${doctor.id}`,
              });
              onClose();
            }}
            className="flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-xl bg-primary hover:bg-primary-dark text-white text-xs font-bold transition-all shadow-md shadow-primary/20 hover:shadow-primary/30"
          >
            <span>১ মিনিটে ফ্রি মেম্বার কার্ড নিন</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Multi-Chamber List with Specific Calling Hotlines */}
        {isMultiChamber ? (
          allChambersSamePhone ? (
            <div className="space-y-2.5">
              <div className="p-3.5 rounded-2xl border border-border/80 bg-muted/20 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex items-center gap-2">
                      <Building2 className="h-3.5 w-3.5 text-primary shrink-0" />
                      <h5 className="font-heading font-bold text-xs text-foreground truncate">
                        {chambers.map((c) => c.chamberName).join(" • ")}
                      </h5>
                    </div>
                    <p className="text-[11px] text-muted-foreground pl-5.5">
                      উভয় চেম্বারের জন্য সরাসরি হটলাইন
                    </p>
                  </div>
                  <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-md shrink-0">
                    কমন সিরিয়াল
                  </span>
                </div>

                <div className="space-y-1.5 pt-1">
                  {unifiedMultiPhones.map((phone, pIdx) => (
                    <div
                      key={pIdx}
                      className="flex items-center justify-between p-2 rounded-xl border border-primary/20 bg-background hover:bg-primary/5 transition-colors"
                    >
                      <div className="flex items-center gap-2 min-w-0 flex-1">
                        <Phone className="h-3.5 w-3.5 text-primary shrink-0" />
                        <span className="font-heading font-bold text-xs sm:text-sm text-foreground font-mono truncate">
                          {phone}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => handleCopy(e, phone)}
                          className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
                          title="নাম্বার কপি করুন"
                          aria-label="নাম্বার কপি করুন"
                        >
                          {copiedPhone === phone ? (
                            <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                        <a
                          href={`tel:${formatDialablePhone(phone)}`}
                          onClick={() => {
                            trackCallClick({
                              entityType: "doctor",
                              entityId: doctor.id,
                              entityName: doctor.name,
                              entitySlug: doctor.slug,
                              phoneNumber: phone.trim(),
                              phoneType: "serial",
                              sourceComponent: "DoctorSerialModal",
                            });
                          }}
                          className="text-[11px] font-bold text-primary bg-primary/10 hover:bg-primary hover:text-white px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                        >
                          কল দিন
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-xs text-muted-foreground font-medium flex items-center justify-between">
                <span>যে চেম্বারে দেখাতে চান তার হটলাইনে কল দিন:</span>
              </p>
              {chambers.map((chamber, cIdx) => {
                const phones = parseChamberPhones(chamber.serialPhone);
                return (
                  <div
                    key={cIdx}
                    className="p-3.5 rounded-2xl border border-border/80 bg-muted/20 space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-0.5 min-w-0">
                        <div className="flex items-center gap-2">
                          <Building2 className="h-3.5 w-3.5 text-primary shrink-0" />
                          <h5 className="font-heading font-bold text-xs text-foreground truncate">
                            {chamber.chamberName}
                          </h5>
                        </div>
                        <p className="text-[11px] text-muted-foreground pl-5.5">
                          {chamber.chamberAddress}
                        </p>
                      </div>
                      <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-md shrink-0">
                        চেম্বার {toBanglaNums(cIdx + 1)}
                      </span>
                    </div>

                    <div className="pl-5.5 text-[11px] text-muted-foreground">
                      <span className="font-semibold text-foreground">সময়: </span>
                      <span>{chamber.visitingDays} ({chamber.visitingHours})</span>
                    </div>

                    <div className="space-y-1.5 pt-1">
                      {phones.map((phone, pIdx) => (
                        <div
                          key={pIdx}
                          className="flex items-center justify-between p-2 rounded-xl border border-primary/20 bg-background hover:bg-primary/5 transition-colors"
                        >
                          <div className="flex items-center gap-2 min-w-0 flex-1">
                            <Phone className="h-3.5 w-3.5 text-primary shrink-0" />
                            <span className="font-heading font-bold text-xs sm:text-sm text-foreground font-mono truncate">
                              {phone}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={(e) => handleCopy(e, phone)}
                              className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
                              title="নাম্বার কপি করুন"
                              aria-label="নাম্বার কপি করুন"
                            >
                              {copiedPhone === phone ? (
                                <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                              ) : (
                                <Copy className="h-3.5 w-3.5" />
                              )}
                            </button>
                            <a
                              href={`tel:${formatDialablePhone(phone)}`}
                              onClick={() => {
                                trackCallClick({
                                  entityType: "doctor",
                                  entityId: doctor.id,
                                  entityName: doctor.name,
                                  entitySlug: doctor.slug,
                                  phoneNumber: phone.trim(),
                                  phoneType: "serial",
                                  sourceComponent: "DoctorSerialModal",
                                });
                              }}
                              className="text-[11px] font-bold text-primary bg-primary/10 hover:bg-primary hover:text-white px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                            >
                              কল দিন
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )
        ) : (
          /* Single Chamber Direct Dialing Hotlines */
          <div className="space-y-2.5">
            <p className="text-xs text-muted-foreground font-medium flex items-center justify-between">
              <span>সরাসরি চেম্বার বা রিসিপশনে কল করে সিরিয়াল নিন:</span>
              <span className="text-[10px] text-primary font-semibold">হটলাইন কল</span>
            </p>
            {parseChamberPhones(doctor.serialPhone).map((phone, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 rounded-2xl border-2 border-primary/20 bg-primary/5 hover:bg-primary/10 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <Phone className="h-4 w-4 text-primary shrink-0" />
                  <span className="font-heading font-bold text-sm sm:text-base text-foreground tracking-wide font-mono truncate">
                    {phone}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => handleCopy(e, phone)}
                    className="p-1.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
                    title="নাম্বার কপি করুন"
                    aria-label="নাম্বার কপি করুন"
                  >
                    {copiedPhone === phone ? (
                      <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                  <a
                    href={`tel:${formatDialablePhone(phone)}`}
                    onClick={() => {
                      trackCallClick({
                        entityType: "doctor",
                        entityId: doctor.id,
                        entityName: doctor.name,
                        entitySlug: doctor.slug,
                        phoneNumber: phone.trim(),
                        phoneType: "serial",
                        sourceComponent: "DoctorSerialModal",
                      });
                    }}
                    className="text-xs font-bold text-primary bg-primary/10 hover:bg-primary hover:text-white px-3 py-1.5 rounded-xl transition-colors cursor-pointer"
                  >
                    কল দিন
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Direct WhatsApp Concierge Button (TODO-392) */}
        <div className="space-y-1.5 pt-1">
          <a
            href={getDoctorSerialWhatsAppUrl({
              doctorName: doctor.name,
              doctorNameEn: doctor.nameEn,
              specialty: doctor.specialty,
              chamberName: doctor.chamberName,
              chamberAddress: doctor.chamberAddress,
              visitingDays: doctor.visitingDays,
              visitingHours: doctor.visitingHours,
              consultationFee: doctor.consultationFee,
              isPartnerChamber: Boolean(doctor.partnerId),
              includeMemberDiscount: true,
            })}
            onClick={(e) => {
              e.preventDefault();
              trackEvent("doctor_serial_click", {
                doctor_id: doctor.id,
                doctor_name: doctor.name,
                specialty: doctor.specialty,
                hospital: doctor.chamberName,
                phone: "whatsapp_concierge",
              });
              openDoctorSerialWhatsApp({
                doctorName: doctor.name,
                doctorNameEn: doctor.nameEn,
                specialty: doctor.specialty,
                chamberName: doctor.chamberName,
                chamberAddress: doctor.chamberAddress,
                visitingDays: doctor.visitingDays,
                visitingHours: doctor.visitingHours,
                consultationFee: doctor.consultationFee,
                isPartnerChamber: Boolean(doctor.partnerId),
                includeMemberDiscount: true,
              });
              onClose();
            }}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-heading font-bold text-xs sm:text-sm shadow-sm shadow-emerald-600/20 transition-all cursor-pointer"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>হোয়াটসঅ্যাপে সরাসরি সিরিয়াল সহায়তা</span>
          </a>
          <p className="text-[10px] text-muted-foreground text-center">
            * হেলথ ক্লাব কনসিয়ার্জ টিমের মাধ্যমে বিনামূল্যে সিরিয়াল সহায়তা
          </p>
        </div>

        <Button
          variant="outline"
          className="w-full rounded-2xl cursor-pointer"
          onClick={onClose}
        >
          বন্ধ করুন
        </Button>
      </div>
    </div>
  );
}
