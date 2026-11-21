"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Phone,
  PhoneCall,
  Truck,
  MapPin,
  Clock,
  Navigation,
  Share2,
  CreditCard,
  ChevronRight,
  CheckCircle2,
  ExternalLink,
  Copy,
  Check,
} from "lucide-react";
import { Partner } from "@/services/db";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatDiscount } from "@/lib/utils";
import { toast } from "sonner";
import { SITE_URL } from "@/lib/siteConfig";
import { trackCallClick, trackPhoneCopy } from "@/lib/callTracking";
import { useCallRouting } from "@/context/CallRoutingContext";
import { WhatsAppIcon } from "@/components/ui/SocialBrandIcons";
import HospitalSocialLinks from "./HospitalSocialLinks";

interface HospitalContactSidebarProps {
  partner: Partner;
  relatedPartners?: Partner[];
}

export default function HospitalContactSidebar({
  partner,
  relatedPartners = [],
}: HospitalContactSidebarProps) {
  const { isEnabled, hotline, whatsapp, resolveDialable, resolveCopy, getCopyMessage } =
    useCallRouting();
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);
  const isPharmacy = partner.category === "pharmacy";
  const isDiagnostic = partner.category === "diagnostic";

  const handleCopyPhone = async (phone: string, phoneType: "reception" | "emergency" | "ambulance") => {
    try {
      const isEmergency = phoneType === "emergency" || phoneType === "ambulance";
      const targetPhone = resolveCopy(phone, isEmergency);
      await navigator.clipboard.writeText(targetPhone);
      setCopiedPhone(phone);
      toast.success(getCopyMessage(partner.name, isEmergency));
      setTimeout(() => setCopiedPhone(null), 2500);

      trackPhoneCopy({
        entityType: partner.category === "diagnostic" ? "diagnostic" : "hospital",
        entityId: partner.id,
        entityName: partner.name,
        entitySlug: partner.slug,
        phoneNumber: targetPhone,
        phoneType,
        sourceComponent: "HospitalContactSidebar:copy",
      });
    } catch {
      toast.error("নাম্বার কপি করা সম্ভব হয়নি।");
    }
  };

  const getMapUrl = () => {
    if (partner.mapLink) return partner.mapLink;
    const query = `${partner.name}, ${partner.address}, Feni`;
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  };

  const deskTitle = isPharmacy
    ? "ফার্মেসি কাউন্টারে যোগাযোগ"
    : isDiagnostic
    ? "ডায়াগনস্টিক সেন্টারে যোগাযোগ"
    : "হাসপাতাল ডেস্কে যোগাযোগ";

  const callBtnLabel = isPharmacy
    ? "ফার্মেসিতে কল করুন"
    : isDiagnostic
    ? "ডায়াগনস্টিকে কল করুন"
    : "হাসপাতালে কল করুন";

  const handleShare = async () => {
    const profileUrl =
      typeof window !== "undefined"
        ? window.location.href
        : `${SITE_URL}/partner-hospitals/${encodeURIComponent(partner.slug || partner.id)}`;
    const shareTitle = `${partner.name} - হেলথ ক্লাব পার্টনার`;
    const shareText = `${partner.name}, ${partner.address}। ডিসকাউন্ট: ${partner.discount}। হেল্পলাইন: ${partner.phone}`;

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: profileUrl,
        });
        return;
      } catch {
        // user cancelled or share failed, fallback to copy
      }
    }

    try {
      await navigator.clipboard.writeText(profileUrl);
      const copiedMsg = isPharmacy
        ? "ফার্মেসি প্রোফাইলের লিংক ক্লিপবোর্ডে কপি করা হয়েছে!"
        : isDiagnostic
        ? "ডায়াগনস্টিক প্রোফাইলের লিংক ক্লিপবোর্ডে কপি করা হয়েছে!"
        : "হাসপাতাল প্রোফাইলের লিংক ক্লিপবোর্ডে কপি করা হয়েছে!";
      toast.success(copiedMsg);
    } catch {
      toast.error("লিংক কপি করা যায়নি।");
    }
  };

  return (
    <div className="space-y-4">
      {/* Quick Action & Contact Card */}
      <Card className="p-4 sm:p-5 rounded-3xl border-border/80 bg-background dark:bg-slate-900/90 shadow-sm space-y-4">
        <div>
          <span className="text-[10px] font-bold text-primary uppercase tracking-wider font-mono">
            সরাসরি যোগাযোগ
          </span>
          <h3 className="text-base font-bold text-secondary dark:text-white font-heading mt-0.5">
            {deskTitle}
          </h3>
        </div>

        {/* Primary Call Button & Central Concierge */}
        <div className="space-y-2">
          {isEnabled && (
            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-[11px] text-emerald-800 dark:text-emerald-300">
              <span className="font-bold">সেন্ট্রাল হেল্পলাইন:</span> কল বা হোয়াটসঅ্যাপ করলে হেলথ ক্লাব প্রতিনিধি তথ্য ও ছাড় নিশ্চিত করবেন।
            </div>
          )}
          <div className="flex items-center gap-1.5">
            <a
              href={`tel:${resolveDialable(partner.phone)}`}
              onClick={() => {
                trackCallClick({
                  entityType: partner.category === "diagnostic" ? "diagnostic" : "hospital",
                  entityId: partner.id,
                  entityName: partner.name,
                  entitySlug: partner.slug,
                  phoneNumber: isEnabled ? hotline : partner.phone,
                  phoneType: "reception",
                  sourceComponent: "HospitalContactSidebar",
                });
              }}
              className={buttonVariants({
                variant: "default",
                size: "lg",
                className: "flex-1 h-11 rounded-2xl bg-primary hover:bg-primary-dark text-white font-bold text-sm shadow-sm cursor-pointer",
              })}
            >
              <Phone className="h-4 w-4 mr-2 shrink-0" />
              <span>{isEnabled ? "হেলথ ক্লাবে কল দিন" : callBtnLabel}</span>
            </a>
            <Button
              type="button"
              size="icon"
              variant="outline"
              onClick={() => handleCopyPhone(partner.phone, "reception")}
              className="h-11 w-11 rounded-2xl border-primary/25 hover:border-primary/50 text-muted-foreground hover:text-foreground shrink-0 cursor-pointer"
              title="নাম্বার কপি করুন"
              aria-label="নাম্বার কপি করুন"
            >
              {copiedPhone === partner.phone ? (
                <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
          </div>

          {isEnabled && (
            <a
              href={`https://wa.me/880${whatsapp.replace(/[^0-9]/g, "").replace(/^(880|88|0)/, "")}?text=${encodeURIComponent(
                `আসসালামু আলাইকুম, আমি হেলথ ক্লাব ওয়েবসাইট থেকে ${partner.name} (${
                  isDiagnostic ? "ডায়াগনস্টিক" : "হাসপাতাল"
                }) সংক্রান্ত তথ্য ও মেম্বার ছাড় সুবিধার জন্য যোগাযোগ করছি।`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className:
                  "w-full h-11 rounded-2xl border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-bold text-xs sm:text-sm shadow-2xs cursor-pointer gap-2",
              })}
            >
              <WhatsAppIcon className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>হোয়াটসঅ্যাপে তথ্য ও সিরিয়াল নিন</span>
            </a>
          )}

          {/* Emergency 24/7 Call Button */}
          {partner.emergencyPhone && (
            <div className="flex items-center gap-1.5">
              <a
                href={`tel:${partner.emergencyPhone}`}
                onClick={() => {
                  trackCallClick({
                    entityType: partner.category === "diagnostic" ? "diagnostic" : "hospital",
                    entityId: partner.id,
                    entityName: `${partner.name} (ইমার্জেন্সি)`,
                    entitySlug: partner.slug,
                    phoneNumber: partner.emergencyPhone!,
                    phoneType: "emergency",
                    sourceComponent: "HospitalContactSidebar",
                  });
                }}
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className: "flex-1 h-11 rounded-2xl border-red-500/30 bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 font-bold text-xs sm:text-sm shadow-2xs cursor-pointer truncate",
                })}
              >
                <PhoneCall className="h-4 w-4 mr-2 shrink-0" />
                <span className="truncate">২৪/৭ হটলাইন: {partner.emergencyPhone}</span>
              </a>
              <Button
                type="button"
                size="icon"
                variant="outline"
                onClick={() => handleCopyPhone(partner.emergencyPhone!, "emergency")}
                className="h-11 w-11 rounded-2xl border-red-500/30 hover:border-red-500/50 text-muted-foreground hover:text-foreground shrink-0 cursor-pointer"
                title="জরুরি হটলাইন কপি করুন"
                aria-label="জরুরি হটলাইন কপি করুন"
              >
                {copiedPhone === partner.emergencyPhone ? (
                  <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
          )}

          {/* Dedicated Ambulance Call Button */}
          {partner.ambulancePhone && (
            <div className="flex items-center gap-1.5">
              <a
                href={`tel:${partner.ambulancePhone}`}
                onClick={() => {
                  trackCallClick({
                    entityType: partner.category === "diagnostic" ? "diagnostic" : "hospital",
                    entityId: partner.id,
                    entityName: `${partner.name} (অ্যাম্বুলেন্স)`,
                    entitySlug: partner.slug,
                    phoneNumber: partner.ambulancePhone!,
                    phoneType: "ambulance",
                    sourceComponent: "HospitalContactSidebar",
                  });
                }}
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className: "flex-1 h-11 rounded-2xl border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400 font-bold text-xs sm:text-sm shadow-2xs cursor-pointer truncate",
                })}
              >
                <Truck className="h-4 w-4 mr-2 shrink-0" />
                <span className="truncate">জরুরি অ্যাম্বুলেন্স: {partner.ambulancePhone}</span>
              </a>
              <Button
                type="button"
                size="icon"
                variant="outline"
                onClick={() => handleCopyPhone(partner.ambulancePhone!, "ambulance")}
                className="h-11 w-11 rounded-2xl border-amber-500/30 hover:border-amber-500/50 text-muted-foreground hover:text-foreground shrink-0 cursor-pointer"
                title="অ্যাম্বুলেন্স নাম্বার কপি করুন"
                aria-label="অ্যাম্বুলেন্স নাম্বার কপি করুন"
              >
                {copiedPhone === partner.ambulancePhone ? (
                  <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
          )}

          {/* Location / Google Maps */}
          <a
            href={getMapUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({
              variant: "outline",
              className: "w-full h-10 rounded-2xl border-border hover:border-primary/40 hover:bg-muted/80 text-foreground font-semibold text-xs cursor-pointer",
            })}
          >
            <Navigation className="h-3.5 w-3.5 mr-2 text-primary shrink-0" />
            <span>গুগল ম্যাপে দিকনির্দেশনা</span>
            <ExternalLink className="h-3 w-3 ml-auto text-muted-foreground" />
          </a>

          {/* Share Profile */}
          <Button
            variant="ghost"
            onClick={handleShare}
            className="w-full h-9 rounded-xl text-xs text-muted-foreground hover:text-foreground cursor-pointer"
          >
            <Share2 className="h-3.5 w-3.5 mr-2 shrink-0" />
            <span>প্রোফাইল শেয়ার করুন</span>
          </Button>
        </div>

        {/* Address & Working Hours Breakdown */}
        <div className="pt-3 border-t border-border/60 space-y-2.5 text-xs">
          <div className="flex items-start gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-foreground">
                ঠিকানা ও অবস্থান
              </p>
              <p className="text-[11px] leading-relaxed text-muted-foreground mt-0.5">
                {partner.address}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2 text-muted-foreground">
            <Clock className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-foreground">
                রোগী দেখার ও সেবা সময়
              </p>
              <p className="text-[11px] leading-relaxed text-muted-foreground mt-0.5">
                {partner.workingHours ||
                  (partner.category === "pharmacy"
                    ? "সকাল ৮:০০ - রাত ১১:৩০ (প্রতিদিন)"
                    : "২৪ ঘণ্টা খোলা (জরুরি ও ইনডোর)")}
              </p>
            </div>
          </div>
        </div>

        {/* Social Media & Online Connect Links */}
        <HospitalSocialLinks partner={partner} variant="sidebar" />
      </Card>

      {/* Member Privilege & Discount Guide */}
      <Card className="p-4 sm:p-5 rounded-3xl border-primary/20 bg-gradient-to-b from-primary/10 via-background to-background shadow-xs space-y-3.5">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-primary text-white shadow-xs">
            <CreditCard className="h-4 w-4" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-secondary dark:text-white font-heading">
              হেলথ ক্লাব সদস্য সুবিধা
            </h4>
            <p className="text-[10px] text-primary font-bold">
              {formatDiscount(partner.discount)} নিশ্চিত ছাড়
            </p>
          </div>
        </div>

        <div className="space-y-2 text-[11px] text-muted-foreground">
          <div className="flex items-start gap-2">
            <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
            <span>
              {isPharmacy
                ? "ঔষধ ক্রয়ের পূর্বে ফার্মেসির ক্যাশ কাউন্টারে আপনার ডিজিটাল মেম্বার কার্ড প্রদর্শন করুন।"
                : "বিলিং বা ক্যাশ কাউন্টারে আপনার ডিজিটাল কার্ড বা মেম্বার আইডি কিউআর কোড প্রদর্শন করুন।"}
            </span>
          </div>
          <div className="flex items-start gap-2">
            <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
            <span>
              {isPharmacy
                ? "সকল প্রেসক্রিপশন মেডিসিন, ভিটামিন ও স্বাস্থ্য সামগ্রীতে নির্ধারিত ছাড় প্রযোজ্য।"
                : "সকল প্যাথলজি পরীক্ষা, ডাক্তার চেম্বার ও ইনডোর বেড ভাড়ায় প্রযোজ্য।"}
            </span>
          </div>
        </div>

        <Link
          prefetch={false}
          href="/membership"
          className={buttonVariants({
            variant: "outline",
            size: "sm",
            className: "w-full h-9 rounded-xl border-primary/30 text-primary hover:bg-primary hover:text-white font-semibold text-xs cursor-pointer shadow-2xs",
          })}
        >
          <span>মেম্বারশিপ কার্ড সংগ্রহ করুন</span>
          <ChevronRight className="h-3.5 w-3.5 ml-1" />
        </Link>
      </Card>

      {/* Other Partner Facilities in Network */}
      {relatedPartners.length > 0 && (
        <Card className="p-4 sm:p-5 rounded-3xl border-border/80 bg-background dark:bg-slate-900/90 shadow-2xs space-y-3">
          <h4 className="text-xs sm:text-sm font-bold text-secondary dark:text-white font-heading">
            ফেনীর অন্যান্য পার্টনার প্রতিষ্ঠান
          </h4>

          <div className="space-y-2.5">
            {relatedPartners.map((p) => (
              <Link
                key={p.id}
                href={`/partner-hospitals/${encodeURIComponent(p.slug || p.id)}`}
                prefetch={false}
                className="group block p-2.5 rounded-xl border border-border/60 hover:border-primary/40 bg-muted/20 hover:bg-muted/50 transition-all"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-foreground group-hover:text-primary transition-colors truncate">
                    {p.name}
                  </span>
                  <span className="text-[10px] font-bold text-primary bg-primary/10 px-1.5 py-0.5 rounded shrink-0">
                    {formatDiscount(p.discount)}
                  </span>
                </div>
                <p className="text-[10px] text-muted-foreground truncate mt-0.5">
                  {p.address}
                </p>
              </Link>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
