"use client";

import { Phone, Check, Copy } from "lucide-react";
import { formatDialablePhone } from "@/lib/doctorChamberUtils";

interface DoctorSerialPhoneListProps {
  phones: string[];
  copiedPhone: string | null;
  onCopy: (phone: string) => void;
  onCallClick: (phone: string) => void;
  isSidebar?: boolean;
  compact?: boolean;
}

export function DoctorSerialPhoneList({
  phones,
  copiedPhone,
  onCopy,
  onCallClick,
  isSidebar = false,
  compact = false,
}: DoctorSerialPhoneListProps) {
  if (phones.length === 0) return null;

  return (
    <div
      className={`grid ${
        phones.length > 1 && !isSidebar && !compact ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
      } gap-2`}
    >
      {phones.map((phone, idx) => {
        const cleanPhone = formatDialablePhone(phone);
        const isCopied = copiedPhone === phone;

        return (
          <div
            key={idx}
            className={`flex items-center justify-between ${
              compact ? "p-2 rounded-xl" : "p-2.5 sm:p-3 rounded-2xl"
            } bg-card border-2 border-primary/25 hover:border-primary/50 transition-all shadow-xs`}
          >
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <Phone className={`${compact ? "h-3.5 w-3.5" : "h-4 w-4"} text-primary shrink-0`} />
              <span
                className={`font-heading font-bold ${
                  compact ? "text-xs sm:text-sm" : "text-sm sm:text-base"
                } text-foreground font-mono tracking-wide truncate`}
              >
                {phone}
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => onCopy(phone)}
                className={`${
                  compact ? "p-1.5 rounded-lg" : "p-2 rounded-xl"
                } text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer`}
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
                onClick={() => onCallClick(phone)}
                className={`inline-flex items-center gap-1 ${
                  compact ? "px-2.5 py-1 rounded-lg text-[11px]" : "px-3 py-1.5 rounded-xl text-xs"
                } bg-primary hover:bg-primary-dark text-white font-bold transition-all shadow-xs`}
              >
                <span>কল দিন</span>
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );
}
