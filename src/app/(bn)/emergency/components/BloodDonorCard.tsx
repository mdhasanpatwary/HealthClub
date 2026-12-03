"use client";

import { BloodDonor } from "@/data/emergencyData";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PhoneCall, MessageCircle, MapPin, Clock, Droplet, Share2, ShieldCheck } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { getWhatsAppUniversalUrl, handleWhatsAppClick } from "@/lib/whatsapp";
import { toast } from "sonner";
import { SITE_URL } from "@/lib/siteConfig";

interface BloodDonorCardProps {
  donor: BloodDonor;
  areaLabel: string;
}

export function BloodDonorCard({ donor, areaLabel }: BloodDonorCardProps) {
  const whatsappMsg = `আসসালামু আলাইকুম ${donor.name}, হেলথ ক্লাব জরুরি সেবা থেকে আপনার সাথে রক্তদানের বিষয়ে যোগাযোগ করছি।`;
  const whatsappUrl = getWhatsAppUniversalUrl(donor.phone, whatsappMsg);

  const handleShareDonor = async () => {
    const donorPageUrl = `${SITE_URL}/emergency/blood-donors?group=${encodeURIComponent(donor.bloodGroup)}`;
    const shareText = `জরুরি রক্তের প্রয়োজন!\n🩸 রক্তের গ্রুপ: ${donor.bloodGroup}\n👤 রক্তদাতা: ${donor.name}\n📍 এলাকা: ${areaLabel}\n📞 সরাসরি কল: ${donor.phone}\n\nফেনী রক্তদাতা ডিরেক্টরি থেকে আরও ডোনার দেখুন:\n${donorPageUrl}`;

    trackEvent("emergency_share", {
      service_type: "blood_donor",
      target_name: donor.name,
      blood_group: donor.bloodGroup,
    });

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `রক্তদাতা: ${donor.name} (${donor.bloodGroup}) - হেলথ ক্লাব ফেনী`,
          text: shareText,
          url: donorPageUrl,
        });
        toast.success("রক্তদাতার তথ্য সফলভাবে শেয়ার করা হয়েছে");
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
    <Card className="border border-border/80 bg-background hover:border-rose-500/30 transition-all duration-300 shadow-xs flex flex-col justify-between h-full">
      <CardContent className="p-4 space-y-3 flex flex-col justify-between h-full">
        <div className="space-y-2.5">
          <div className="flex items-start justify-between gap-2">
            <div className="space-y-0.5 min-w-0">
              <h4 className="font-heading font-bold text-sm text-secondary dark:text-white truncate">
                {donor.name}
              </h4>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <MapPin className="h-3 w-3 shrink-0 text-muted-foreground" />
                <span className="truncate">{areaLabel}</span>
              </p>
            </div>
            <Badge className="bg-rose-600/10 text-rose-600 dark:text-rose-400 border-rose-600/20 font-mono font-black text-sm px-2.5 py-0.5 shrink-0 flex items-center gap-1">
              <Droplet className="h-3 w-3 fill-rose-600/30" />
              <span>{donor.bloodGroup}</span>
            </Badge>
          </div>

          <div className="flex items-center justify-between gap-1 text-[11px] text-muted-foreground pt-1 border-t border-border/50">
            <div className="flex items-center gap-1.5 truncate">
              <Clock className="h-3 w-3 shrink-0" />
              <span className="truncate">
                সর্বশেষ দান: {donor.lastDonated}
              </span>
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded-md shrink-0">
              <ShieldCheck className="h-3 w-3" />
              <span>যাচাইকৃত</span>
            </span>
          </div>
        </div>

        <div className="space-y-1.5 pt-2">
          <div className="grid grid-cols-2 gap-2">
            <a
              href={`tel:${donor.phone}`}
              onClick={() => {
                trackEvent("emergency_dial", {
                  service_type: "blood_donor",
                  target_name: `${donor.name} (${donor.bloodGroup})`,
                  phone: donor.phone,
                  upazila: donor.upazila,
                });
              }}
              className="inline-flex items-center justify-center gap-1.5 h-8.5 px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shadow-2xs cursor-pointer"
              aria-label={`রক্তদাতা ${donor.name}-কে কল করুন`}
            >
              <PhoneCall className="h-3.5 w-3.5 shrink-0" />
              <span>কল করুন</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                trackEvent("emergency_dial", {
                  service_type: "blood_donor",
                  target_name: `${donor.name} (${donor.bloodGroup})`,
                  phone: donor.phone,
                  upazila: donor.upazila,
                });
                handleWhatsAppClick(e, {
                  phone: donor.phone,
                  message: whatsappMsg,
                });
              }}
              className="inline-flex items-center justify-center gap-1.5 h-8.5 px-2.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 text-xs font-bold transition-colors cursor-pointer"
              aria-label={`রক্তদাতা ${donor.name}-কে হোয়াটসঅ্যাপে বার্তা পাঠান`}
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>

          <button
            type="button"
            onClick={handleShareDonor}
            className="w-full inline-flex items-center justify-center gap-1.5 h-7.5 px-2 rounded-lg bg-muted/60 hover:bg-rose-500/10 text-muted-foreground hover:text-rose-600 border border-border/60 hover:border-rose-500/30 text-[11px] font-semibold transition-all cursor-pointer"
            title="এই রক্তদাতার তথ্য আত্মীয়স্বজন বা গ্রুপে শেয়ার করুন"
          >
            <Share2 className="h-3 w-3 shrink-0" />
            <span>রক্তদাতার তথ্য শেয়ার করুন</span>
          </button>
        </div>
      </CardContent>
    </Card>
  );
}

