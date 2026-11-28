"use client";

import Image from "next/image";

interface PaymentQrModalProps {
  personalNumber: string;
}

export function PaymentQrModal({ personalNumber }: PaymentQrModalProps) {
  return (
    <div className="pt-2 border-t border-border text-center space-y-2 animate-in fade-in duration-200">
      <div className="inline-block p-2 bg-white rounded-xl border border-slate-200 shadow-xs">
        <Image
          src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(personalNumber)}`}
          alt="bKash Personal Number QR"
          width={140}
          height={140}
          unoptimized
          className="mx-auto rounded-lg"
        />
      </div>
      <p className="text-[11px] text-muted-foreground">
        বিকাশ অ্যাপের <strong>Send Money</strong> অপশন থেকে এই কিউআর স্ক্যান করুন
      </p>
    </div>
  );
}
