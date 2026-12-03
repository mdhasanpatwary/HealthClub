"use client";

import { Phone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { trackCallClick } from "@/lib/callTracking";
import { useCallRouting } from "@/context/CallRoutingContext";

interface PartnerCallButtonProps {
  partnerId: string;
  partnerName: string;
  partnerSlug?: string | null;
  partnerCategory: string;
  phone: string;
  locale?: "bn" | "en";
  className?: string;
}

export function PartnerCallButton({
  partnerId,
  partnerName,
  partnerSlug,
  partnerCategory,
  phone,
  locale = "bn",
  className,
}: PartnerCallButtonProps) {
  const isEn = locale === "en";
  const { isEnabled, hotline, resolveDialable } = useCallRouting();
  const dialablePhone = resolveDialable(phone);

  return (
    <a
      href={`tel:${dialablePhone}`}
      onClick={() => {
        trackCallClick({
          entityType: partnerCategory === "diagnostic" ? "diagnostic" : "hospital",
          entityId: partnerId,
          entityName: partnerName,
          entitySlug: partnerSlug || null,
          phoneNumber: isEnabled ? hotline : phone,
          phoneType: "reception",
          sourceComponent: "PartnerCard",
        });
      }}
      aria-label={`${isEn ? "Call" : "কল করুন"} - ${partnerName}`}
      className={buttonVariants({
        variant: "default",
        size: "sm",
        className:
          className ||
          "h-8 px-3 text-xs bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg gap-1.5 shadow-2xs cursor-pointer",
      })}
    >
      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
      <span>
        {isEnabled
          ? isEn
            ? "Call Health Club"
            : "হেলথ ক্লাবে কল"
          : isEn
            ? "Call Now"
            : "কল করুন"}
      </span>
    </a>
  );
}
