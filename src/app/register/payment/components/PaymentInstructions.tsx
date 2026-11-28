"use client";

import { useState } from "react";
import { Smartphone, Copy, Check, QrCode, ExternalLink } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import type { PublicPaymentSettings } from "@/app/actions/systemSettingsActions";
import { PaymentQrModal } from "./PaymentQrModal";

interface PaymentInstructionsProps {
  paymentSettings: PublicPaymentSettings;
  feeAmount: string;
  displayFee: string;
}

export function PaymentInstructions({
  paymentSettings,
  feeAmount,
  displayFee,
}: PaymentInstructionsProps) {
  const [copiedNumber, setCopiedNumber] = useState(false);
  const [copiedAmount, setCopiedAmount] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);

  const handleCopyNumber = () => {
    navigator.clipboard.writeText(paymentSettings.bkashPersonal);
    setCopiedNumber(true);
    toast.success("বিকাশ নম্বর কপি করা হয়েছে!");
    setTimeout(() => setCopiedNumber(false), 2000);
  };

  const handleCopyAmount = (amt: string) => {
    navigator.clipboard.writeText(amt);
    setCopiedAmount(true);
    toast.success("টাকার পরিমাণ কপি করা হয়েছে!");
    setTimeout(() => setCopiedAmount(false), 2000);
  };

  return (
    <div className="bg-[#e2125d]/5 border border-[#e2125d]/20 rounded-xl p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="font-bold text-sm text-[#e2125d] font-heading flex items-center gap-1.5">
          ১. Send Money করুন (পার্সোনাল বিকাশ)
        </h4>
        <span className="text-[10px] font-bold text-[#e2125d] bg-[#e2125d]/10 px-2 py-0.5 rounded-md">
          ফি: {displayFee}
        </span>
      </div>
      <p className="text-xs text-muted-foreground leading-relaxed">
        আপনার বিকাশ অ্যাপ থেকে নিচের নম্বরে <strong>Send Money</strong> করুন। নম্বর বা কিউআর কোড স্ক্যান করে পাঠাতে পারেন:
      </p>

      {/* Dynamic bKash Personal Number Card */}
      <div className="bg-white dark:bg-slate-900 border border-border p-3 rounded-xl shadow-xs space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-0.5">
            <span className="text-[10px] text-muted-foreground font-semibold">
              বিকাশ পার্সোনাল নম্বর (Send Money)
            </span>
            <span className="font-mono font-extrabold text-base text-secondary dark:text-white tracking-wide">
              {paymentSettings.bkashPersonal}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleCopyNumber}
              aria-label="Copy bKash number"
              className="h-8 px-2.5 text-xs font-bold cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 gap-1 border-border"
            >
              {copiedNumber ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5 text-muted-foreground" />}
              <span>{copiedNumber ? "কপি হয়েছে" : "নম্বর কপি"}</span>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              onClick={() => setShowQrModal((prev) => !prev)}
              aria-label="Show QR Code"
              title="QR কোড দেখুন"
              className="h-8 w-8 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 text-[#e2125d]"
            >
              <QrCode className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* QR Code Modal / Inline View */}
        {showQrModal && <PaymentQrModal personalNumber={paymentSettings.bkashPersonal} />}

        {/* Amount Quick-Copy Row */}
        <div className="flex items-center justify-between text-xs pt-2 border-t border-border">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <span>প্রদেয় ফি:</span>
            <span className="font-extrabold text-secondary dark:text-white font-mono text-sm">
              {displayFee}
            </span>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={() => handleCopyAmount(feeAmount)}
            className="h-7 text-[11px] font-semibold text-[#e2125d] hover:bg-[#e2125d]/10 cursor-pointer gap-1"
          >
            {copiedAmount ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
            <span>{copiedAmount ? "কপি হয়েছে" : "টাকা কপি"}</span>
          </Button>
        </div>
      </div>

      {/* 1-Click Open bKash App Deep-Link */}
      <div className="pt-1">
        <a
          href="bkash://"
          onClick={() => {
            setTimeout(() => {
              window.open("https://play.google.com/store/apps/details?id=com.bKash.customerapp", "_blank");
            }, 1200);
          }}
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "w-full bg-white dark:bg-slate-900 border-[#e2125d]/30 text-[#e2125d] hover:bg-[#e2125d]/10 font-bold text-xs gap-1.5 h-9"
          )}
        >
          <Smartphone className="h-3.5 w-3.5 text-[#e2125d]" />
          <span>১-ক্লিকে বিকাশ অ্যাপ ওপেন করুন</span>
          <ExternalLink className="h-3 w-3 ml-auto opacity-70" />
        </a>
      </div>

      {paymentSettings.paymentInstructions && (
        <p className="text-[11px] text-[#e2125d] bg-[#e2125d]/10 p-2.5 rounded-lg leading-relaxed font-medium">
          {paymentSettings.paymentInstructions}
        </p>
      )}
    </div>
  );
}
