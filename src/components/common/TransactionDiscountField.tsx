"use client";

import React from "react";
import { Input } from "@/components/ui/input";
import { cn, toBanglaNums } from "@/lib/utils";
import { Percent, Banknote, RotateCcw } from "lucide-react";

export type DiscountType = "percent" | "amount";

export interface TransactionDiscountFieldProps {
  discountType: DiscountType;
  onDiscountTypeChange: (type: DiscountType) => void;
  discountValue: string;
  onDiscountValueChange: (value: string) => void;
  billAmount: string;
  defaultDiscountRate?: number; // e.g. 0.15 for 15%
  idPrefix?: string;
  disabled?: boolean;
}

export function TransactionDiscountField({
  discountType,
  onDiscountTypeChange,
  discountValue,
  onDiscountValueChange,
  billAmount,
  defaultDiscountRate,
  idPrefix = "tx",
  disabled = false,
}: TransactionDiscountFieldProps) {
  const numBill = Number(billAmount);
  const isValidBill = !isNaN(numBill) && numBill > 0;

  // Toggle between percent (%) and fixed amount (৳) with automatic conversion
  const handleTypeToggle = (targetType: DiscountType) => {
    if (targetType === discountType || disabled) return;

    const currentVal = Number(discountValue);
    const hasCurrentVal = !isNaN(currentVal) && currentVal > 0;

    if (targetType === "amount") {
      // Switching from percent to amount
      if (isValidBill && hasCurrentVal) {
        const safePercent = Math.min(currentVal, 70);
        const calculatedAmount = Math.round(numBill * (safePercent / 100));
        onDiscountValueChange(calculatedAmount > 0 ? String(calculatedAmount) : "");
      } else if (isValidBill && defaultDiscountRate && defaultDiscountRate > 0) {
        const defaultAmount = Math.round(numBill * Math.min(defaultDiscountRate, 0.70));
        onDiscountValueChange(defaultAmount > 0 ? String(defaultAmount) : "");
      } else {
        onDiscountValueChange("");
      }
    } else {
      // Switching from amount to percent
      if (isValidBill && hasCurrentVal) {
        const calculatedPercent = Math.min(Math.round((currentVal / numBill) * 100), 70);
        onDiscountValueChange(calculatedPercent > 0 ? String(calculatedPercent) : "");
      } else if (defaultDiscountRate && defaultDiscountRate > 0) {
        const defaultPercent = Math.round(Math.min(defaultDiscountRate, 0.70) * 100);
        onDiscountValueChange(String(defaultPercent));
      } else {
        onDiscountValueChange("10");
      }
    }

    onDiscountTypeChange(targetType);
  };

  // Reset to partner's default discount rate
  const handleResetToDefault = () => {
    if (disabled || defaultDiscountRate === undefined || defaultDiscountRate <= 0) return;
    const safeRate = Math.min(defaultDiscountRate, 0.70);

    if (discountType === "percent") {
      onDiscountValueChange(String(Math.round(safeRate * 100)));
    } else {
      if (isValidBill) {
        onDiscountValueChange(String(Math.round(numBill * safeRate)));
      } else {
        onDiscountValueChange("");
      }
    }
  };

  // Calculate live preview values
  let calculatedSaved = 0;
  let effectivePercent = 0;
  const maxAllowedSaved = isValidBill ? Math.round(numBill * 0.70) : 0;
  let isExceedingMax = false;

  if (isValidBill) {
    if (discountType === "percent") {
      const parsedPercent = Number(discountValue);
      const safePercent = isNaN(parsedPercent) ? 0 : Math.min(Math.max(0, parsedPercent), 70);
      calculatedSaved = Math.round(numBill * (safePercent / 100));
      effectivePercent = safePercent;
    } else {
      const parsedAmount = Number(discountValue);
      const rawAmount = isNaN(parsedAmount) ? 0 : Math.max(0, parsedAmount);
      if (rawAmount > maxAllowedSaved) {
        isExceedingMax = true;
      }
      calculatedSaved = Math.min(rawAmount, numBill);
      effectivePercent = numBill > 0 ? Math.round((calculatedSaved / numBill) * 100) : 0;
    }
  }

  const netPayable = isValidBill ? Math.max(0, numBill - calculatedSaved) : 0;
  const defaultPercentDisplay = defaultDiscountRate ? Math.round(defaultDiscountRate * 100) : null;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={`${idPrefix}-discount-input`}
          className="text-xs font-semibold text-secondary dark:text-white cursor-pointer"
        >
          ডিসকাউন্ট {discountType === "percent" ? "(% শতকরা)" : "(৳ টাকা)"} *
        </label>

        {/* Discount Type Toggle Buttons */}
        <div className="inline-flex items-center p-0.5 rounded-lg bg-muted/80 border border-border">
          <button
            type="button"
            disabled={disabled}
            onClick={() => handleTypeToggle("percent")}
            className={cn(
              "flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer",
              discountType === "percent"
                ? "bg-primary text-white shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            )}
            title="শতকরা হারে ডিসকাউন্ট নির্ধারণ করুন"
          >
            <Percent className="h-3 w-3" />
            <span>শতকরা (%)</span>
          </button>
          <button
            type="button"
            disabled={disabled}
            onClick={() => handleTypeToggle("amount")}
            className={cn(
              "flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-md transition-all cursor-pointer",
              discountType === "amount"
                ? "bg-primary text-white shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            )}
            title="নির্দিষ্ট টাকার অংকে ডিসকাউন্ট নির্ধারণ করুন"
          >
            <Banknote className="h-3 w-3" />
            <span>টাকা (৳)</span>
          </button>
        </div>
      </div>

      <div className="relative">
        <Input
          id={`${idPrefix}-discount-input`}
          type="number"
          required
          min="0"
          max={discountType === "percent" ? 70 : (isValidBill ? numBill : undefined)}
          step={discountType === "percent" ? "1" : "any"}
          placeholder={discountType === "percent" ? "যেমন: ১০" : "যেমন: ৩০০"}
          value={discountValue}
          onChange={(e) => onDiscountValueChange(e.target.value)}
          disabled={disabled}
          className="pr-10 border-border/60 rounded-xl focus:border-primary/40 font-medium"
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-muted-foreground pointer-events-none">
          {discountType === "percent" ? "%" : "৳"}
        </span>
      </div>

      {/* Partner default rate & reset option */}
      {defaultPercentDisplay !== null && (
        <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-0.5">
          <span>
            পার্টনারের স্বাভাবিক ডিসকাউন্ট রেট:{" "}
            <strong className="text-secondary dark:text-slate-200">
              {toBanglaNums(defaultPercentDisplay)}%
            </strong>
          </span>
          <button
            type="button"
            disabled={disabled}
            onClick={handleResetToDefault}
            className="text-primary hover:underline font-medium cursor-pointer inline-flex items-center gap-1"
          >
            <RotateCcw className="h-3 w-3" />
            ডিফল্ট রেটে সেট করুন
          </button>
        </div>
      )}

      {/* Live Calculation Preview */}
      {isValidBill && (calculatedSaved > 0 || discountValue !== "") && (
        <div className="rounded-xl border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/70 dark:bg-emerald-950/40 p-3 space-y-1.5 text-xs">
          <div className="flex justify-between items-center text-muted-foreground">
            <span>মোট বিলের পরিমাণ:</span>
            <span className="font-semibold text-secondary dark:text-slate-200">
              ৳{toBanglaNums(numBill)}
            </span>
          </div>
          <div className="flex justify-between items-center text-emerald-700 dark:text-emerald-400 font-medium">
            <span>
              আনুমানিক সাশ্রয়{" "}
              {effectivePercent > 0 && `(${toBanglaNums(effectivePercent)}%)`}:
            </span>
            <span className="font-bold text-emerald-800 dark:text-emerald-300">
              ৳{toBanglaNums(calculatedSaved)}
            </span>
          </div>
          <div className="flex justify-between items-center text-secondary dark:text-white font-bold border-t border-emerald-200/60 dark:border-emerald-800/40 pt-1.5">
            <span>পরিশোধযোগ্য নিট বিল:</span>
            <span className="text-primary font-extrabold text-sm">
              ৳{toBanglaNums(netPayable)}
            </span>
          </div>
          {isExceedingMax && (
            <p className="text-[11px] text-amber-600 dark:text-amber-400 font-medium pt-1">
              ⚠️ সর্বোচ্চ অনুমোদিত ছাড়ের সীমা ৭০% (৳{toBanglaNums(maxAllowedSaved)})।
            </p>
          )}
        </div>
      )}
    </div>
  );
}

