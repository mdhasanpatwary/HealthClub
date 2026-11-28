"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ShieldCheck, Sparkles, Clock } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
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
          className="text-xs font-semibold text-secondary dark:text-white flex items-center gap-1 cursor-pointer"
        >
          বিকাশ ট্রানজেকশন আইডি (TxnID)
        </label>
        <Input
          id="bkash-txn-id"
          type="text"
          {...register("transactionId")}
          aria-invalid={Boolean(errors.transactionId)}
          placeholder="যেমন: 9J7A6B..."
          className="border-border bg-background uppercase font-mono h-10 text-sm"
        />
        {errors.transactionId && (
          <p className="text-xs text-destructive">{errors.transactionId.message}</p>
        )}
      </div>

      <div className="space-y-2.5 pt-2">
        <Button
          type="submit"
          disabled={isSubmitting || isSwitchingFree}
          size="lg"
          className="w-full cursor-pointer font-bold"
        >
          <ShieldCheck className="h-5 w-5" />
          {isSubmitting ? "যাচাই করা হচ্ছে..." : "পেমেন্ট নিশ্চিত করুন"}
        </Button>

        <button
          type="button"
          disabled={isSwitchingFree || isSubmitting}
          onClick={onSwitchToFree}
          className="w-full text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 p-2.5 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/20 hover:bg-emerald-100/50 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Sparkles className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
          <span>{isSwitchingFree ? "ফ্রি কার্ড সক্রিয় হচ্ছে..." : "আপাতত পেমেন্ট ছাড়া আজীবন ফ্রি কার্ড চালু করুন (৳০)"}</span>
        </button>

        <Link
          prefetch={false}
          href="/dashboard"
          className={buttonVariants({
            variant: "ghost",
            size: "sm",
            className: "w-full text-muted-foreground cursor-pointer text-xs",
          })}
        >
          <span>পরে পেমেন্ট করব (ড্যাশবোর্ডে যান)</span>
        </Link>
      </div>
    </form>
  );
}
