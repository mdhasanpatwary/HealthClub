"use client";

import { AmbulanceService, AmbulanceType } from "@/data/emergencyData";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  PhoneCall,
  MessageCircle,
  MapPin,
  CheckCircle2,
  Activity,
  Snowflake,
  Truck,
  Wind,
  Share2,
} from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { getWhatsAppUniversalUrl, handleWhatsAppClick } from "@/lib/whatsapp";
import { toast } from "sonner";
import { SITE_URL, formatBdPhoneE164 } from "@/lib/siteConfig";
import { toAsciiDigits } from "@/lib/seo/bilingualProfileHelper";
import { transliterateBengaliToEnglish } from "@/lib/transliteration";

interface AmbulanceCardProps {
  ambulance: AmbulanceService;
  locale?: "bn" | "en";
}

const AMBULANCE_BN_TO_EN_PHRASES: ReadonlyArray<readonly [RegExp, string]> = [
  [/২৪\/৭\s*সার্বক্ষণিক/g, "24/7 Available"],
  [/সার্বক্ষণিক/g, "24/7 Available"],
  [/আঞ্জুমান\s*মুফিদুল\s*ইসলাম/g, "Anjuman Mufidul Islam"],
  [/মেদিনোভা/g, "Medinova"],
  [/এ্যাম্বুলেন্স|অ্যাম্বুলেন্স/g, "Ambulance"],
  [/সেন্ট্রাল/g, "Central"],
  [/ইমার্জেন্সি/g, "Emergency"],
  [/সার্ভিস/g, "Service"],
  [/হেল্পলাইন/g, "Helpline"],
  [/ফ্রিজিং/g, "Freezing"],
  [/লাশবাহী/g, "Mortuary"],
  [/ভ্যান/g, "Van"],
  [/আইসিইউ/g, "ICU"],
  [/ভেন্টিলেটর/g, "Ventilator"],
  [/এস\.?\s*এস\.?\s*কে\s*(?:রোড|সড়ক)/g, "SSK Road"],
  [/ট্রাঙ্ক\s*রোড/g, "Trunk Road"],
  [/মহিপাল/g, "Mahipal"],
  [/ফেনী\s*সদর/g, "Feni Sadar"],
  [/ফেনী/g, "Feni"],
  [/ঢাকা/g, "Dhaka"],
  [/চট্টগ্রাম/g, "Chattogram"],
  [/হাইওয়ে/g, "Highway"],
  [/সমগ্র\s*জেলা/g, "All Districts"],
  [/উপজেলা/g, "Upazilas"],
  [/রবিন/g, "Robin"],
  [/রায়হান|রায়হান/g, "Rayhan"],
  [/ফয়সাল|ফয়সাল/g, "Foysal"],
  [/আনোয়ার|আনোয়ার/g, "Anwar"],
  [/জাহাঙ্গীর/g, "Jahangir"],
  [/\s+ও\s+/g, " & "],
];

function formatAmbulanceTextEn(raw: string | undefined, fallback: string): string {
  if (!raw || !raw.trim()) return fallback;
  let text = toAsciiDigits(raw.trim()).normalize("NFC");

  for (const [pattern, replacement] of AMBULANCE_BN_TO_EN_PHRASES) {
    text = text.replace(pattern, replacement);
  }

  // Transliterate any remaining Bengali words (e.g., new DB entries)
  if (/[\u0980-\u09FF]/.test(text)) {
    text = text.replace(/[\u0980-\u09FF]+/g, (bnWord) => {
      const tr = transliterateBengaliToEnglish(bnWord).trim();
      return tr ? tr.replace(/\b\w/g, (ch) => ch.toUpperCase()) : "";
    });
  }

  // Clean up redundant parenthetical English echoes like "Feni Sadar (Feni Sadar)" or "Trunk Road, Feni Sadar (Trunk Road)"
  text = text
    .replace(/\s*\(([^)]+)\)\s*$/g, (full, inner: string) => {
      const normalizedBefore = text.slice(0, text.length - full.length).toLowerCase();
      return normalizedBefore.includes(inner.trim().toLowerCase()) ? "" : ` (${inner.trim()})`;
    })
    .replace(/\s+/g, " ")
    .trim();

  return text || fallback;
}

export function getAmbulanceTypeMeta(type: AmbulanceType, locale: "bn" | "en" = "bn") {
  const isEn = locale === "en";
  switch (type) {
    case "ICU":
      return {
        label: isEn ? "ICU Support" : "আইসিইউ সাপোর্ট",
        badgeClass: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30",
        icon: Activity,
      };
    case "AC":
      return {
        label: isEn ? "AC Ambulance" : "এসি অ্যাম্বুলেন্স",
        badgeClass: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
        icon: Wind,
      };
    case "Non-AC":
      return {
        label: isEn ? "Non-AC Ambulance" : "নন-এসি অ্যাম্বুলেন্স",
        badgeClass: "bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/30",
        icon: Truck,
      };
    case "Freezer":
      return {
        label: isEn ? "Freezing Carrier" : "ফ্রিজিং ক্যারিয়ার",
        badgeClass: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/30",
        icon: Snowflake,
      };
    default:
      return {
        label: isEn ? `${type} Ambulance` : `${type} অ্যাম্বুলেন্স`,
        badgeClass: "bg-muted text-muted-foreground border-border",
        icon: Truck,
      };
  }
}

export function AmbulanceCard({ ambulance, locale = "bn" }: AmbulanceCardProps) {
  const isEn = locale === "en";
  const typeMeta = getAmbulanceTypeMeta(ambulance.type, locale);
  const TypeIcon = typeMeta.icon;
  const displayName = isEn ? formatAmbulanceTextEn(ambulance.name, "Feni Ambulance Service") : ambulance.name;
  const displayLocation = isEn ? formatAmbulanceTextEn(ambulance.location, "Feni Sadar, Bangladesh") : ambulance.location;
  const displayHours = isEn
    ? formatAmbulanceTextEn(ambulance.availableHours, "24/7 Available")
    : ambulance.availableHours || "২৪/৭ সার্বক্ষণিক";
  const displayPhone = isEn ? toAsciiDigits(ambulance.phone) : ambulance.phone;
  const telHref = isEn ? `tel:${formatBdPhoneE164(ambulance.phone)}` : `tel:${ambulance.phone}`;

  const whatsappMsg = isEn
    ? `Assalamu Alaikum, I am contacting you via Health Club Emergency regarding ${displayName} (${typeMeta.label}).`
    : `আসসালামু আলাইকুম, হেলথ ক্লাব জরুরি সেবা থেকে ${ambulance.name} (${typeMeta.label}) সংক্রান্ত তথ্যের জন্য যোগাযোগ করছি।`;
  const whatsappUrl = getWhatsAppUniversalUrl(ambulance.phone, whatsappMsg);

  const handleShareAmbulance = async () => {
    const basePath = isEn ? "/en/emergency/ambulances" : "/emergency/ambulances";
    const ambulancePageUrl = `${SITE_URL}${basePath}`;
    const shareText = isEn
      ? `Emergency Ambulance Service (Feni):\n🚑 Service: ${displayName} (${typeMeta.label})\n📍 Area: ${displayLocation}\n📞 Call Direct: ${displayPhone}\n⏰ Availability: ${displayHours}\n\nCall directly from Feni Ambulance Directory:\n${ambulancePageUrl}`
      : `জরুরি অ্যাম্বুলেন্স সেবা (ফেনী):\n🚑 সার্ভিস: ${ambulance.name} (${typeMeta.label})\n📍 এলাকা: ${ambulance.location}\n📞 সরাসরি কল: ${ambulance.phone}\n⏰ প্রাপ্যতা: ${ambulance.availableHours || "২৪/৭ সার্বক্ষণিক"}\n\nফেনী অ্যাম্বুলেন্স ডিরেক্টরি থেকে সরাসরি কল করুন:\n${ambulancePageUrl}`;

    trackEvent("emergency_share", {
      service_type: "ambulance",
      target_name: displayName,
      ambulance_type: ambulance.type,
    });

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: isEn
            ? `Ambulance: ${displayName} - Health Club Feni`
            : `অ্যাম্বুলেন্স: ${ambulance.name} - হেলথ ক্লাব ফেনী`,
          text: shareText,
          url: ambulancePageUrl,
        });
        toast.success(
          isEn ? "Ambulance info shared successfully" : "অ্যাম্বুলেন্সের তথ্য সফলভাবে শেয়ার করা হয়েছে"
        );
        return;
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
      }
    }

    const waShareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
    window.open(waShareUrl, "_blank", "noopener,noreferrer");
    toast.success(
      isEn ? "Opening WhatsApp to share..." : "হোয়াটসঅ্যাপে শেয়ারের জন্য খোলা হচ্ছে..."
    );
  };

  return (
    <Card className="border border-border/80 bg-background hover:border-primary/40 transition-all duration-300 shadow-xs hover:shadow-md flex flex-col justify-between h-full">
      <CardContent className="p-4 sm:p-5 flex flex-col justify-between h-full space-y-4">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-2.5">
            <div className="space-y-1">
              <h4 className="font-heading font-bold text-base text-secondary dark:text-white leading-snug">
                {displayName}
              </h4>
              <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                <span>{displayLocation}</span>
              </p>
            </div>
            <Badge
              variant="outline"
              className={`text-[11px] font-bold shrink-0 px-2.5 py-0.5 flex items-center gap-1.5 ${typeMeta.badgeClass}`}
            >
              <TypeIcon className="h-3.5 w-3.5" />
              <span>{typeMeta.label}</span>
            </Badge>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-500/5 px-2.5 py-1 rounded-lg border border-emerald-500/10 w-fit">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
            <span>{displayHours}</span>
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-border/40">
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
            <a
              href={telHref}
              onClick={() => {
                trackEvent("emergency_dial", {
                  service_type: "ambulance",
                  target_name: `${displayName} (${ambulance.type})`,
                  phone: ambulance.phone,
                  upazila: ambulance.location,
                });
              }}
              className="sm:col-span-3 inline-flex items-center justify-center gap-2 h-10 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold text-xs sm:text-sm shadow-xs transition-all active:scale-[0.98] cursor-pointer"
              aria-label={
                isEn
                  ? `Call ${displayName} (${displayPhone})`
                  : `কল দিন: ${ambulance.name} (${ambulance.phone})`
              }
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span className="truncate">
                {isEn ? `Call: ${displayPhone}` : `কল দিন: ${ambulance.phone}`}
              </span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                trackEvent("emergency_dial", {
                  service_type: "ambulance",
                  target_name: displayName,
                  phone: ambulance.phone,
                  upazila: ambulance.location,
                });
                handleWhatsAppClick(e, {
                  phone: ambulance.phone,
                  message: whatsappMsg,
                });
              }}
              aria-label={`WhatsApp: ${displayName}`}
              className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 h-10 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 text-xs font-bold transition-all active:scale-[0.98] cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>

          <button
            type="button"
            onClick={handleShareAmbulance}
            className="w-full inline-flex items-center justify-center gap-1.5 h-8 px-2.5 rounded-lg bg-muted/60 hover:bg-primary/10 text-muted-foreground hover:text-primary border border-border/60 hover:border-primary/30 text-xs font-semibold transition-all cursor-pointer"
            title={
              isEn
                ? "Share this ambulance number with family or groups"
                : "এই অ্যাম্বুলেন্সের নম্বর আত্মীয়স্বজন বা গ্রুপে শেয়ার করুন"
            }
          >
            <Share2 className="h-3.5 w-3.5 shrink-0" />
            <span>{isEn ? "Share Ambulance Info" : "অ্যাম্বুলেন্সের তথ্য শেয়ার করুন"}</span>
          </button>
        </div>
      </CardContent>
    </Card>
  );
}

