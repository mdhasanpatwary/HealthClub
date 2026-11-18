"use client";

import { Phone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { trackCallClick } from "@/lib/callTracking";

interface PartnerCallButtonProps {
  partnerId: string;
  partnerName: string;
  partnerSlug?: string | null;
  partnerCategory: string;
  phone: string;
  className?: string;
}

export function PartnerCallButton({
  partnerId,
  partnerName,
  partnerSlug,
  partnerCategory,
  phone,
  className,
}: PartnerCallButtonProps) {
  const cleanPhone = phone.replace(/[^0-9]/g, "");

  return (
    <a
      href={`tel:${cleanPhone}`}
      onClick={() => {
        trackCallClick({
          entityType: partnerCategory === "diagnostic" ? "diagnostic" : "hospital",
          entityId: partnerId,
          entityName: partnerName,
          entitySlug: partnerSlug || null,
          phoneNumber: phone,
          phoneType: "reception",
          sourceComponent: "PartnerCard",
        });
      }}
      aria-label={`কল করুন - ${partnerName}`}
      className={buttonVariants({
        variant: "default",
        size: "sm",
        className:
          className ||
          "h-8 px-3 text-xs bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg gap-1.5 shadow-2xs cursor-pointer",
      })}
    >
      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
      <span>কল করুন</span>
    </a>
  );
}
