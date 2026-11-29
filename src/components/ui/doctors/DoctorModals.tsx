"use client";

import { useState } from "react";
import {
  Phone, PhoneCall, Calendar, Building2, Layers, Copy, Check
} from "lucide-react";
import { Doctor } from "@/services/db";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/SocialBrandIcons";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { DoctorAvailabilityBadge, DoctorNoticeBanner } from "./DoctorAvailabilityBadge";
import { DoctorModalMemberPrompt } from "./DoctorModalMemberPrompt";
import { trackEvent } from "@/lib/analytics";
import { trackCallClick, trackPhoneCopy } from "@/lib/callTracking";
import { toast } from "sonner";
import { useCallRouting } from "@/context/CallRoutingContext";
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
  const { isEnabled, hotline, whatsapp, resolveDialable, resolveCopy, getCopyMessage } =
    useCallRouting();
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  const handleCopy = async (e: React.MouseEvent, phone: string) => {
    e.preventDefault();
    e.stopPropagation();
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
        phoneNumber: targetPhone.trim(),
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

  const conciergeOptions = {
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
  };

  return (
    <Dialog open onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent
        showCloseButton
        className="w-full max-w-md max-h-[90vh] overflow-y-auto bg-card border border-border rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4"
      >
        <DialogHeader className="pr-8 text-left">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
              {isMultiChamber ? (
                <Layers className="h-6 w-6" />
              ) : (
                <PhoneCall className="h-6 w-6" />
              )}
            </div>
            <div className="space-y-1">
              <DialogTitle className="font-heading font-bold text-base text-foreground flex items-center gap-2">
                <span>চেম্বার সিরিয়াল ও বুকিং</span>
                {isMultiChamber && (
                  <span className="text-[10px] font-bold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full">
                    {toBanglaNums(chambers.length)}টি চেম্বার
                  </span>
                )}
              </DialogTitle>
              <DialogDescription className="text-xs text-primary font-semibold">
                {doctor.name}
              </DialogDescription>
              <div className="pt-0.5">
                <DoctorAvailabilityBadge doctor={doctor} size="sm" />
              </div>
            </div>
          </div>
        </DialogHeader>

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

        {/* In-Funnel Member Savings Smart Prompt */}
        <DoctorModalMemberPrompt doctorId={doctor.id} onClose={onClose} />

        {/* Primary WhatsApp Action Button (Top & In Focus) */}
        <div className="p-3.5 rounded-2xl bg-gradient-to-br from-emerald-500/15 via-emerald-500/5 to-transparent border-2 border-emerald-500/30 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-extrabold text-emerald-900 dark:text-emerald-200 flex items-center gap-1.5">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>দ্রুততম সিরিয়াল বুকিং</span>
            </span>
            <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-500/15 px-2 py-0.5 rounded-full border border-emerald-500/30">
              ফ্রি সার্ভিস
            </span>
          </div>
          <a
            href={getDoctorSerialWhatsAppUrl(conciergeOptions, isEnabled ? whatsapp : undefined)}
            onClick={(e) => {
              e.preventDefault();
              trackEvent("doctor_serial_click", {
                doctor_id: doctor.id,
                doctor_name: doctor.name,
                specialty: doctor.specialty,
                hospital: doctor.chamberName,
                phone: isEnabled ? whatsapp : "whatsapp_concierge",
                channel: "whatsapp",
                source_component: "DoctorSerialModal:whatsapp",
              });
              openDoctorSerialWhatsApp(conciergeOptions, isEnabled ? whatsapp : undefined);
              onClose();
            }}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white font-heading font-extrabold text-xs sm:text-sm shadow-md shadow-emerald-600/20 transition-all cursor-pointer ring-2 ring-emerald-500/20"
          >
            <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" />
            <span>হোয়াটসঅ্যাপে সরাসরি সিরিয়াল নিন</span>
          </a>
          <p className="text-[10px] text-muted-foreground text-center">
            * ওয়ান-ক্লিকে ডাক্তারের তথ্যসহ প্রি-ফিল্ড মেসেজে সিরিয়াল নিশ্চিত করুন
          </p>
        </div>

        {/* Multi-Chamber List with Specific Calling Hotlines or Central Concierge */}
        {isEnabled ? (
          <div className="space-y-2.5">
            <div className="p-3.5 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-heading font-bold text-xs text-emerald-800 dark:text-emerald-300">
                  হেলথ ক্লাব সেন্ট্রাল সিরিয়াল হেল্পলাইন
                </span>
                <span className="text-[10px] font-bold bg-emerald-600 text-white px-2 py-0.5 rounded-md">
                  অফিসিয়াল কনসিয়ার্জ
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground leading-snug">
                কল বা হোয়াটসঅ্যাপ করুন। হেলথ ক্লাব টিম আপনার হয়ে ডাক্তারের চেম্বার সিরিয়াল নিশ্চিত করবে।
              </p>
            </div>
            <div className="flex items-center justify-between p-2.5 sm:p-3 rounded-2xl border-2 border-emerald-500/30 bg-card hover:bg-emerald-500/5 transition-colors">
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <Phone className="h-4 w-4 text-emerald-600 shrink-0" />
                <span className="font-heading font-bold text-sm sm:text-base text-foreground font-mono truncate">
                  {hotline}
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={(e) => handleCopy(e, hotline)}
                  className="p-1.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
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
                  onClick={() => {
                    trackCallClick({
                      entityType: "doctor",
                      entityId: doctor.id,
                      entityName: doctor.name,
                      entitySlug: doctor.slug,
                      phoneNumber: hotline,
                      phoneType: "serial",
                      sourceComponent: "DoctorSerialModal",
                    });
                  }}
                  className="text-xs font-bold text-white bg-primary hover:bg-primary-dark px-3 py-1.5 rounded-xl transition-colors cursor-pointer"
                >
                  কল দিন
                </a>
              </div>
            </div>
          </div>
        ) : isMultiChamber ? (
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

        <Button
          variant="outline"
          className="w-full rounded-2xl cursor-pointer"
          onClick={onClose}
        >
          বন্ধ করুন
        </Button>
      </DialogContent>
    </Dialog>
  );
}
