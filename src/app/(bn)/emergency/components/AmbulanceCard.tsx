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
import { SITE_URL } from "@/lib/siteConfig";

interface AmbulanceCardProps {
  ambulance: AmbulanceService;
}

export function getAmbulanceTypeMeta(type: AmbulanceType) {
  switch (type) {
    case "ICU":
      return {
        label: "আইসিইউ সাপোর্ট",
        badgeClass: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30",
        icon: Activity,
      };
    case "AC":
      return {
        label: "এসি অ্যাম্বুলেন্স",
        badgeClass: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
        icon: Wind,
      };
    case "Non-AC":
      return {
        label: "নন-এসি অ্যাম্বুলেন্স",
        badgeClass: "bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/30",
        icon: Truck,
      };
    case "Freezer":
      return {
        label: "ফ্রিজিং ক্যারিয়ার",
        badgeClass: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/30",
        icon: Snowflake,
      };
    default:
      return {
        label: `${type} অ্যাম্বুলেন্স`,
        badgeClass: "bg-muted text-muted-foreground border-border",
        icon: Truck,
      };
  }
}

export function AmbulanceCard({ ambulance }: AmbulanceCardProps) {
  const typeMeta = getAmbulanceTypeMeta(ambulance.type);
  const TypeIcon = typeMeta.icon;
  const whatsappMsg = `আসসালামু আলাইকুম, হেলথ ক্লাব জরুরি সেবা থেকে ${ambulance.name} (${typeMeta.label}) সংক্রান্ত তথ্যের জন্য যোগাযোগ করছি।`;
  const whatsappUrl = getWhatsAppUniversalUrl(ambulance.phone, whatsappMsg);

  const handleShareAmbulance = async () => {
    const ambulancePageUrl = `${SITE_URL}/emergency/ambulances`;
    const shareText = `জরুরি অ্যাম্বুলেন্স সেবা (ফেনী):\n🚑 সার্ভিস: ${ambulance.name} (${typeMeta.label})\n📍 এলাকা: ${ambulance.location}\n📞 সরাসরি কল: ${ambulance.phone}\n⏰ প্রাপ্যতা: ${ambulance.availableHours || "২৪/৭ সার্বক্ষণিক"}\n\nফেনী অ্যাম্বুলেন্স ডিরেক্টরি থেকে সরাসরি কল করুন:\n${ambulancePageUrl}`;

    trackEvent("emergency_share", {
      service_type: "ambulance",
      target_name: ambulance.name,
      ambulance_type: ambulance.type,
    });

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `অ্যাম্বুলেন্স: ${ambulance.name} - হেলথ ক্লাব ফেনী`,
          text: shareText,
          url: ambulancePageUrl,
        });
        toast.success("অ্যাম্বুলেন্সের তথ্য সফলভাবে শেয়ার করা হয়েছে");
        return;
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
      }
    }

    const waShareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
    window.open(waShareUrl, "_blank", "noopener,noreferrer");
    toast.success("হোয়াটসঅ্যাপে শেয়ারের জন্য খোলা হচ্ছে...");
  };

  return (
    <Card className="border border-border/80 bg-background hover:border-primary/40 transition-all duration-300 shadow-xs hover:shadow-md flex flex-col justify-between h-full">
      <CardContent className="p-4 sm:p-5 flex flex-col justify-between h-full space-y-4">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-2.5">
            <div className="space-y-1">
              <h4 className="font-heading font-bold text-base text-secondary dark:text-white leading-snug">
                {ambulance.name}
              </h4>
              <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                <span>{ambulance.location}</span>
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
            <span>{ambulance.availableHours || "২৪/৭ সার্বক্ষণিক"}</span>
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-border/40">
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
            <a
              href={`tel:${ambulance.phone}`}
              onClick={() => {
                trackEvent("emergency_dial", {
                  service_type: "ambulance",
                  target_name: `${ambulance.name} (${ambulance.type})`,
                  phone: ambulance.phone,
                  upazila: ambulance.location,
                });
              }}
              className="sm:col-span-3 inline-flex items-center justify-center gap-2 h-10 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold text-xs sm:text-sm shadow-xs transition-all active:scale-[0.98] cursor-pointer"
              aria-label={`কল দিন: ${ambulance.name} (${ambulance.phone})`}
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span className="truncate">
                কল দিন: {ambulance.phone}
              </span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                trackEvent("emergency_dial", {
                  service_type: "ambulance",
                  target_name: ambulance.name,
                  phone: ambulance.phone,
                  upazila: ambulance.location,
                });
                handleWhatsAppClick(e, {
                  phone: ambulance.phone,
                  message: whatsappMsg,
                });
              }}
              aria-label={`WhatsApp: ${ambulance.name}`}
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
            title="এই অ্যাম্বুলেন্সের নম্বর আত্মীয়স্বজন বা গ্রুপে শেয়ার করুন"
          >
            <Share2 className="h-3.5 w-3.5 shrink-0" />
            <span>অ্যাম্বুলেন্সের তথ্য শেয়ার করুন</span>
          </button>
        </div>
      </CardContent>
    </Card>
  );
}

