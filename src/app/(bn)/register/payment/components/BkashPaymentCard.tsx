"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ShieldCheck, Sparkles, Clock, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { memberBkashPaymentSchema, type MemberBkashPaymentInput } from "@/lib/validations/member";

interface BkashPaymentCardProps {
  defaultSenderNumber?: string;
  defaultTransactionId?: string;
  onSubmit: (data: MemberBkashPaymentInput) => Promise<void>;
  onSwitchToFree: () => Promise<void>;
  isSwitchingFree: boolean;
}

export function BkashPaymentCard({
  defaultSenderNumber = "",
  defaultTransactionId = "",
  onSubmit,
  onSwitchToFree,
  isSwitchingFree,
}: BkashPaymentCardProps) {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<MemberBkashPaymentInput>({
    resolver: zodResolver(memberBkashPaymentSchema),
    defaultValues: {
      senderNumber: defaultSenderNumber,
      transactionId: defaultTransactionId,
    },
  });

  useEffect(() => {
    if (defaultSenderNumber) setValue("senderNumber", defaultSenderNumber);
    if (defaultTransactionId) setValue("transactionId", defaultTransactionId);
  }, [defaultSenderNumber, defaultTransactionId, setValue]);

  /**
   * Cleans pasted SMS or TxnID strings (e.g., extracts 8-12 alphanumeric TxnID if full bKash SMS is pasted)
   */
  const handleTxnIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value.toUpperCase();
    const smsMatch = rawVal.match(/TRXID\s*[:\s]?\s*([A-Z0-9]{8,14})/i) ||
      rawVal.match(/TXNID\s*[:\s]?\s*([A-Z0-9]{8,14})/i);

    if (smsMatch && smsMatch[1]) {
      setValue("transactionId", smsMatch[1].trim(), { shouldValidate: true });
    } else {
      const cleanSingle = rawVal.replace(/[^A-Z0-9]/g, "").slice(0, 16);
      setValue("transactionId", cleanSingle, { shouldValidate: true });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="flex items-center justify-between border-b border-border pb-1">
        <h4 className="font-bold text-sm text-secondary dark:text-white font-heading">
          ২. পেমেন্ট তথ্য প্রদান করুন
        </h4>
        <span className="text-[10px] text-muted-foreground flex items-center gap-1 font-medium">
          <Clock className="h-3 w-3 text-amber-500" />
          ভেরিফিকেশন: ১৫–৩০ মিনিট
        </span>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="bkash-sender-number"
          className="text-xs font-semibold text-secondary dark:text-white flex items-center gap-1 cursor-pointer"
        >
          যে বিকাশ নম্বর থেকে পাঠিয়েছেন
        </label>
        <Input
          id="bkash-sender-number"
          type="tel"
          {...register("senderNumber")}
          aria-invalid={Boolean(errors.senderNumber)}
          placeholder="01XXXXXXXXX"
          className="border-border bg-background h-10 font-mono text-sm"
        />
        {errors.senderNumber && (
          <p className="text-xs text-destructive">{errors.senderNumber.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="bkash-txn-id"
          className="text-xs font-semibold text-secondary dark:text-white flex items-center justify-between cursor-pointer"
        >
          <span className="flex items-center gap-1">বিকাশ ট্রানজেকশন আইডি (TxnID)</span>
          <span className="text-[11px] text-muted-foreground font-normal">এসএমএস থেকে কপি/পেস্ট করুন</span>
        </label>
        <Input
          id="bkash-txn-id"
          type="text"
          {...register("transactionId")}
          onChange={handleTxnIdChange}
          aria-invalid={Boolean(errors.transactionId)}
          placeholder="যেমন: BLA49XQ72K"
          className="border-border bg-background uppercase font-mono h-10 text-sm tracking-wider"
        />
        {errors.transactionId && (
          <p className="text-xs text-destructive">{errors.transactionId.message}</p>
        )}
      </div>

      {/* Instant Activation Assurance Box */}
      <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-800 dark:text-emerald-300 space-y-1">
        <div className="flex items-center gap-1.5 font-bold">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>তাৎক্ষণিক মেম্বারশিপ অ্যাক্টিভেশন নিশ্চয়তা</span>
        </div>
        <p className="text-[11px] text-muted-foreground leading-snug">
          TxnID জমা দেওয়ার সাথে সাথেই সাময়িক প্রিমিয়াম কার্ড সক্রিয় হবে এবং ১৫–৩০ মিনিটের মধ্যে অ্যাডমিন ভেরিফিকেশন সম্পন্ন হবে।
        </p>
      </div>

      <div className="space-y-2 pt-1">
        <Button
          type="submit"
          disabled={isSubmitting || isSwitchingFree}
          size="lg"
          className="w-full cursor-pointer font-bold shadow-md"
        >
          <ShieldCheck className="h-5 w-5" />
          {isSubmitting ? "যাচাই করা হচ্ছে..." : "পেমেন্ট নিশ্চিত করুন"}
        </Button>

        {/* Low-friction, non-prominent secondary options (Preventing aggressive exit-intent leak) */}
        <div className="pt-2 flex flex-col items-center gap-2 border-t border-border/50">
          <button
            type="button"
            disabled={isSwitchingFree || isSubmitting}
            onClick={onSwitchToFree}
            className="text-[11px] text-muted-foreground hover:text-emerald-700 dark:hover:text-emerald-400 inline-flex items-center gap-1 transition-colors cursor-pointer py-1"
          >
            <Sparkles className="h-3 w-3 text-emerald-600 shrink-0" />
            <span>{isSwitchingFree ? "ফ্রি কার্ড সক্রিয় হচ্ছে..." : "পরে প্রিমিয়ামে আপগ্রেড করতে চান? আজীবন ফ্রি কার্ড চালু করুন (৳০)"}</span>
          </button>

          <Link
            prefetch={false}
            href="/dashboard"
            className="text-[11px] text-muted-foreground/80 hover:text-foreground transition-colors cursor-pointer"
          >
            পরে পেমেন্ট করব (ড্যাশবোর্ডে যান)
          </Link>
        </div>
      </div>
    </form>
  );
}
