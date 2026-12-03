"use client";

import React, { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Partner } from "@/services/db";
import { parseDiscountPercentage } from "@/lib/utils";
import { TransactionDiscountField, DiscountType } from "@/components/common/TransactionDiscountField";
import { getPartnersAction } from "@/app/actions/partnerActions";

export interface AdminTxState {
  memberId: string;
  partnerId: string;
  amount: string;
  discountType: DiscountType;
  discountValue: string;
  date?: string;
}

interface TransactionDialogProps {
  isOpen: boolean;
  onClose: (open: boolean) => void;
  partners?: Partner[];
  newTx: AdminTxState;
  setNewTx: React.Dispatch<React.SetStateAction<AdminTxState>>;
  onSubmit: (e: React.FormEvent) => void;
  submitting?: boolean;
  mode?: "add" | "edit";
}

export function TransactionDialog({
  isOpen,
  onClose,
  partners = [],
  newTx,
  setNewTx,
  onSubmit,
  submitting = false,
  mode = "add",
}: TransactionDialogProps) {
  const [fetchedPartners, setFetchedPartners] = useState<Partner[] | null>(null);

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

  const selectedPartner = partnersList.find((p) => p.id === newTx.partnerId);
  const defaultDiscountRate = selectedPartner
    ? parseDiscountPercentage(selectedPartner.discount)
    : undefined;

  const handlePartnerChange = (selectedId: string) => {
    const p = partnersList.find((item) => item.id === selectedId);
    if (p) {
      const rate = parseDiscountPercentage(p.discount);
      const safeRate = Math.min(rate, 0.70);
      const numBill = Number(newTx.amount);

      setNewTx((prev) => ({
        ...prev,
        partnerId: selectedId,
        discountValue:
          prev.discountType === "amount"
            ? !isNaN(numBill) && numBill > 0
              ? String(Math.round(numBill * safeRate))
              : ""
            : String(Math.round(safeRate * 100)),
      }));
    } else {
      setNewTx((prev) => ({
        ...prev,
        partnerId: selectedId,
      }));
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="border-border bg-background max-w-md">
        <DialogHeader>
          <DialogTitle className="font-heading font-bold text-secondary dark:text-white">
            {mode === "edit" ? "লেনদেন তথ্য সংশোধন করুন" : "মেম্বার ডিসকাউন্ট এন্ট্রি করুন"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={onSubmit} className="space-y-4 pt-2">
          {/* Member ID or Phone */}
          <div className="space-y-2">
            <label
              htmlFor="admin-tx-memberid"
              className="text-xs font-semibold text-secondary dark:text-white cursor-pointer"
            >
              মেম্বার আইডি বা ফোন নম্বর *
            </label>
            <Input
              id="admin-tx-memberid"
              type="text"
              required
              disabled={submitting}
              placeholder="যেমন: 01711... বা HC-1234"
              value={newTx.memberId}
              onChange={(e) =>
                setNewTx((prev) => ({ ...prev, memberId: e.target.value }))
              }
              className="border-border/60 rounded-xl focus:border-primary/40 font-medium"
            />
          </div>

          {/* Partner Selection */}
          <div className="space-y-2">
            <label
              htmlFor="admin-tx-partnerid"
              className="text-xs font-semibold text-secondary dark:text-white cursor-pointer"
            >
              পার্টনার হাসপাতাল / ডায়াগনস্টিক সেন্টার *
            </label>
            <select
              id="admin-tx-partnerid"
              required
              disabled={submitting || (loadingPartners && partnersList.length === 0)}
              value={newTx.partnerId}
              onChange={(e) => handlePartnerChange(e.target.value)}
              className="w-full h-10 rounded-xl border border-border/60 bg-background px-3 text-sm focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-primary focus-visible:border-primary font-medium"
            >
              {loadingPartners && partnersList.length === 0 ? (
                <option value="" disabled>
                  পার্টনার তালিকা লোড হচ্ছে...
                </option>
              ) : (
                <option value="">পার্টনার নির্বাচন করুন</option>
              )}
              {newTx.partnerId && !partnersList.some((p) => p.id === newTx.partnerId) && (
                <option value={newTx.partnerId}>
                  বর্তমান পার্টনার ({newTx.partnerId})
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
              htmlFor="admin-tx-amount"
              className="text-xs font-semibold text-secondary dark:text-white cursor-pointer"
            >
              মোট বিলের পরিমাণ (টাকা) *
            </label>
            <Input
              id="admin-tx-amount"
              type="number"
              required
              min="1"
              disabled={submitting}
              placeholder="যেমন: ১২০০"
              value={newTx.amount}
              onChange={(e) =>
                setNewTx((prev) => ({ ...prev, amount: e.target.value }))
              }
              className="border-border/60 rounded-xl focus:border-primary/40 font-medium"
            />
          </div>

          {/* Discount Field (% or Amount) */}
          <TransactionDiscountField
            discountType={newTx.discountType || "percent"}
            onDiscountTypeChange={(type) =>
              setNewTx((prev) => ({ ...prev, discountType: type }))
            }
            discountValue={newTx.discountValue}
            onDiscountValueChange={(val) =>
              setNewTx((prev) => ({ ...prev, discountValue: val }))
            }
            billAmount={newTx.amount}
            defaultDiscountRate={defaultDiscountRate}
            idPrefix="admin-tx"
            disabled={submitting}
          />

          {/* Transaction Date (Optional) */}
          <div className="space-y-1.5">
            <label
              htmlFor="admin-tx-date"
              className="text-xs font-semibold text-secondary dark:text-white cursor-pointer flex items-center justify-between"
            >
              <span>লেনদেনের তারিখ ও সময়</span>
              <span className="text-[10px] text-muted-foreground font-normal">ডিফল্ট: বর্তমান সময়</span>
            </label>
            <Input
              id="admin-tx-date"
              type="datetime-local"
              disabled={submitting}
              value={newTx.date || ""}
              onChange={(e) =>
                setNewTx((prev) => ({ ...prev, date: e.target.value }))
              }
              className="border-border/60 rounded-xl focus:border-primary/40 font-medium text-xs sm:text-sm"
            />
          </div>

          <Button
            type="submit"
            disabled={submitting}
            className="w-full bg-primary hover:bg-primary-dark text-white font-semibold cursor-pointer"
          >
            {submitting
              ? "সংরক্ষণ হচ্ছে..."
              : mode === "edit"
                ? "পরিবর্তন সংরক্ষণ করুন"
                : "ডিসকাউন্ট হিসাব ও সেভ করুন"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
