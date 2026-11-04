"use client";

import React, { useState, useEffect } from "react";
import { Pencil } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Partner, Member, Transaction } from "@/services/db";
import { parseDiscountPercentage, toBanglaNums } from "@/lib/utils";
import { TransactionDiscountField, DiscountType } from "@/components/common/TransactionDiscountField";
import { updateTransactionAction } from "@/app/actions/transactionActions";
import { getPartnersAction } from "@/app/actions/partnerActions";
import { toast } from "sonner";

interface EditMemberTxDialogProps {
  isOpen: boolean;
  onClose: () => void;
  transaction: Transaction | null;
  partners?: Partner[];
  user: Member;
  onSuccess?: (savedDiff: number) => Promise<void> | void;
}

export function EditMemberTxDialog({
  isOpen,
  onClose,
  transaction,
  partners = [],
  user,
  onSuccess,
}: EditMemberTxDialogProps) {
  const [fetchedPartners, setFetchedPartners] = useState<Partner[] | null>(null);
  const [partnerId, setPartnerId] = useState(transaction?.partnerId || "");
  const [amount, setAmount] = useState(String(transaction?.amount || ""));
  const [discountType, setDiscountType] = useState<DiscountType>("amount");
  const [discountValue, setDiscountValue] = useState(String(transaction?.saved ?? ""));
  const [submitting, setSubmitting] = useState(false);

  const [prevTxId, setPrevTxId] = useState(transaction?.id);
  if (transaction && transaction.id !== prevTxId) {
    setPrevTxId(transaction.id);
    setPartnerId(transaction.partnerId || "");
    setAmount(String(transaction.amount || ""));
    setDiscountType("amount");
    setDiscountValue(String(transaction.saved ?? ""));
  }

  useEffect(() => {
    if (partners.length === 0 && isOpen && fetchedPartners === null) {
      let isMounted = true;
      getPartnersAction()
        .then((data) => {
          if (isMounted) {
            setFetchedPartners(data);
          }
        })
        .catch(() => {
          if (isMounted) {
            setFetchedPartners([]);
          }
        });
      return () => {
        isMounted = false;
      };
    }
  }, [partners.length, isOpen, fetchedPartners]);

  const loadingPartners = partners.length === 0 && isOpen && fetchedPartners === null;
  const partnersList = partners.length > 0 ? partners : (fetchedPartners ?? []);

  const selectedPartner = partnersList.find((p) => p.id === partnerId);
  const defaultDiscountRate = selectedPartner
    ? parseDiscountPercentage(selectedPartner.discount)
    : undefined;

  const handlePartnerChange = (newPartnerId: string) => {
    setPartnerId(newPartnerId);
    const p = partnersList.find((item) => item.id === newPartnerId);
    if (p) {
      const rate = parseDiscountPercentage(p.discount);
      const safeRate = Math.min(rate, 0.70);
      if (discountType === "percent") {
        setDiscountValue(String(Math.round(safeRate * 100)));
      } else {
        const numBill = Number(amount);
        if (!isNaN(numBill) && numBill > 0) {
          setDiscountValue(String(Math.round(numBill * safeRate)));
        }
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!transaction) return;

    if (!user) {
      toast.error("সদস্য তথ্য পাওয়া যায়নি।");
      return;
    }

    if (!partnerId) {
      toast.error("অনুগ্রহ করে পার্টনার চিকিৎসাকেন্দ্র নির্বাচন করুন।");
      return;
    }

    const partner =
      partnersList.find((p) => p.id === partnerId) ||
      (transaction.partnerId === partnerId
        ? { id: transaction.partnerId, name: transaction.partnerName }
        : null);

    if (!partner) {
      toast.error("নির্বাচিত পার্টনার চিকিৎসাকেন্দ্র পাওয়া যায়নি।");
      return;
    }

    const billAmount = Number(amount);
    if (isNaN(billAmount) || billAmount <= 0) {
      toast.error("অনুগ্রহ করে সঠিক বিলের পরিমাণ লিখুন।");
      return;
    }

    let saved = 0;
    if (discountType === "amount") {
      const parsedAmount = Number(discountValue);
      if (isNaN(parsedAmount) || parsedAmount < 0) {
        toast.error("অনুগ্রহ করে সঠিক ছাড়ের পরিমাণ লিখুন।");
        return;
      }
      saved = Math.round(parsedAmount);
    } else {
      const parsedPercent = Number(discountValue);
      if (isNaN(parsedPercent) || parsedPercent < 0) {
        toast.error("অনুগ্রহ করে সঠিক ছাড়ের শতকরা হার লিখুন।");
        return;
      }
      const safeRate = Math.min(Math.max(0, parsedPercent), 70) / 100;
      saved = Math.round(billAmount * safeRate);
    }

    if (saved > billAmount) {
      toast.error("ছাড়ের পরিমাণ মোট বিলের চেয়ে বেশি হতে পারে না।");
      return;
    }

    const maxAllowedSaved = Math.round(billAmount * 0.70);
    if (saved > maxAllowedSaved) {
      toast.error(`সর্বোচ্চ ৭০% (৳${toBanglaNums(maxAllowedSaved)}) পর্যন্ত ছাড় দেওয়া সম্ভব।`);
      return;
    }

    setSubmitting(true);
    try {
      const res = await updateTransactionAction({
        id: transaction.id,
        partnerId: partner.id,
        amount: billAmount,
        saved: saved,
      });

      if ("error" in res) {
        toast.error(res.error || "ট্রানজেকশন আপডেট করা সম্ভব হয়নি।");
        return;
      }

      toast.success(`লেনদেন সফলভাবে সংশোধন করা হয়েছে! (সাশ্রয়: ৳${toBanglaNums(saved)})`);
      onClose();

      if (onSuccess) {
        await onSuccess(saved - transaction.saved);
      }
    } catch {
      toast.error("ট্রানজেকশন আপডেট করা সম্ভব হয়নি।");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="border-border bg-background max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading font-bold text-secondary dark:text-white flex items-center gap-2">
            <Pencil className="h-5 w-5 text-primary" />
            ট্রানজেকশন তথ্য সংশোধন করুন
          </DialogTitle>
          <DialogDescription>
            ভুল তথ্য এন্ট্রি হয়ে থাকলে সঠিক পার্টনার ও বিলের পরিমাণ দিয়ে আপডেট করুন।
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          {/* Partner Select */}
          <div className="space-y-2">
            <label
              htmlFor="edit-member-tx-partner"
              className="text-xs font-semibold text-secondary dark:text-white cursor-pointer"
            >
              পার্টনার চিকিৎসাকেন্দ্র নির্বাচন করুন *
            </label>
            <select
              id="edit-member-tx-partner"
              required
              disabled={submitting || (loadingPartners && partnersList.length === 0)}
              value={partnerId}
              onChange={(e) => handlePartnerChange(e.target.value)}
              className="w-full h-10 rounded-xl border border-border/60 bg-background px-3 text-sm focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-primary focus-visible:border-primary font-medium"
            >
              {loadingPartners && partnersList.length === 0 ? (
                <option value="" disabled>
                  পার্টনার তালিকা লোড হচ্ছে...
                </option>
              ) : (
                <option value="">পার্টনার চিকিৎসাকেন্দ্র নির্বাচন করুন</option>
              )}
              {transaction?.partnerId &&
                !partnersList.some((p) => p.id === transaction.partnerId) && (
                  <option value={transaction.partnerId}>
                    {transaction.partnerName || "নির্বাচিত পার্টনার"}
                  </option>
                )}
              {partnersList.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.discount})
                </option>
              ))}
            </select>
          </div>

          {/* Bill Amount */}
          <div className="space-y-2">
            <label
              htmlFor="edit-member-tx-amount"
              className="text-xs font-semibold text-secondary dark:text-white cursor-pointer"
            >
              মোট বিলের পরিমাণ (৳) *
            </label>
            <Input
              id="edit-member-tx-amount"
              type="number"
              required
              min="1"
              disabled={submitting}
              placeholder="যেমন: ২০০০"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="border-border/60 rounded-xl focus:border-primary/40 font-medium"
            />
          </div>

          {/* Discount % or Amount Field */}
          <TransactionDiscountField
            discountType={discountType}
            onDiscountTypeChange={setDiscountType}
            discountValue={discountValue}
            onDiscountValueChange={setDiscountValue}
            billAmount={amount}
            defaultDiscountRate={defaultDiscountRate}
            idPrefix="edit-member-tx"
            disabled={submitting}
          />

          <Button
            type="submit"
            disabled={submitting}
            className="w-full bg-primary hover:bg-primary-dark text-white font-semibold cursor-pointer"
          >
            {submitting ? "সংরক্ষণ হচ্ছে..." : "পরিবর্তন সংরক্ষণ করুন"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

