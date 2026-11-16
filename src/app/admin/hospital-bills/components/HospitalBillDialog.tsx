"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  hospitalBillSchema,
  HospitalBillInput,
  paymentMethods,
} from "@/lib/validations/hospitalBill";
import {
  createHospitalBillAction,
  updateHospitalBillAction,
  HospitalBillRecord,
} from "@/app/actions/hospitalBillActions";
import { Loader2 } from "lucide-react";

interface HospitalBillDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  initialData?: HospitalBillRecord | null;
  partners: Array<{ id: string; name: string; category?: string }>;
}

function getDefaultReceivedDate(initialData?: HospitalBillRecord | null) {
  if (initialData?.receivedAt) {
    const d = new Date(initialData.receivedAt);
    return d.toISOString().split("T")[0];
  }
  return new Date().toISOString().split("T")[0];
}

export function HospitalBillDialog({
  isOpen,
  onClose,
  onSuccess,
  initialData,
  partners,
}: HospitalBillDialogProps) {
  const [submitting, setSubmitting] = useState(false);
  const isEditMode = Boolean(initialData);

  const partnerItems = useMemo(() => {
    return partners.map((p) => ({ value: p.id, label: p.name }));
  }, [partners]);

  const methodItems = useMemo(() => {
    return paymentMethods.map((m) => ({ value: m.value, label: m.label }));
  }, []);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<HospitalBillInput>({
    resolver: zodResolver(hospitalBillSchema),
    defaultValues: {
      partnerId: initialData?.partnerId || "",
      amount: initialData?.amount ?? 0,
      receivedAt: getDefaultReceivedDate(initialData),
      method: initialData?.method || "cash",
      notes: initialData?.notes || "",
    },
  });

  useEffect(() => {
    if (isOpen) {
      reset({
        partnerId: initialData?.partnerId || "",
        amount: initialData?.amount ?? 0,
        receivedAt: getDefaultReceivedDate(initialData),
        method: initialData?.method || "cash",
        notes: initialData?.notes || "",
      });
    }
  }, [isOpen, initialData, reset]);

  const onSubmit = async (data: HospitalBillInput) => {
    setSubmitting(true);
    try {
      if (isEditMode && initialData) {
        const res = await updateHospitalBillAction(initialData.id, data);
        if (res.success) {
          toast.success("বিল এন্ট্রি সফলভাবে আপডেট করা হয়েছে।");
          onSuccess();
          onClose();
        } else {
          toast.error(res.error || "বিল আপডেট করা যায়নি।");
        }
      } else {
        const res = await createHospitalBillAction(data);
        if (res.success) {
          toast.success("হাসপাতাল বিল সফলভাবে সংরক্ষণ করা হয়েছে।");
          onSuccess();
          onClose();
        } else {
          toast.error(res.error || "বিল সংরক্ষণ করা যায়নি।");
        }
      }
    } catch {
      toast.error("একটি অপ্রত্যাশিত ত্রুটি ঘটেছে। অনুগ্রহ করে আবার চেষ্টা করুন।");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold text-foreground">
            {isEditMode ? "বিল এন্ট্রি সম্পাদনা করুন" : "নতুন হাসপাতাল বিল এন্ট্রি"}
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            হাসপাতাল বা ডায়াগনস্টিক থেকে প্রাপ্ত কমিশন বা রেফারেল পেমেন্টের তথ্য লিখুন।
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-2">
          {/* Partner Selector */}
          <div className="space-y-1.5">
            <Label htmlFor="partnerId" className="text-xs font-semibold">
              হাসপাতাল / ডায়াগনস্টিক সেন্টার <span className="text-red-500">*</span>
            </Label>
            <Controller
              name="partnerId"
              control={control}
              render={({ field }) => (
                <Select
                  items={partnerItems}
                  value={field.value}
                  onValueChange={field.onChange}
                  disabled={submitting}
                >
                  <SelectTrigger id="partnerId" className="w-full">
                    <SelectValue placeholder="হাসপাতাল নির্বাচন করুন">
                      {(val: string | null) =>
                        partners.find((p) => p.id === val)?.name || null
                      }
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent className="max-h-60">
                    {partners.map((p) => (
                      <SelectItem key={p.id} value={p.id}>
                        {p.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.partnerId && (
              <p className="text-xs text-red-500">{errors.partnerId.message}</p>
            )}
          </div>

          {/* Amount */}
          <div className="space-y-1.5">
            <Label htmlFor="amount" className="text-xs font-semibold">
              প্রাপ্ত টাকার পরিমাণ (৳) <span className="text-red-500">*</span>
            </Label>
            <Input
              id="amount"
              type="number"
              placeholder="যেমন: 5000"
              disabled={submitting}
              {...register("amount", { valueAsNumber: true })}
            />
            {errors.amount && (
              <p className="text-xs text-red-500">{errors.amount.message}</p>
            )}
          </div>

          {/* Received Date */}
          <div className="space-y-1.5">
            <Label htmlFor="receivedAt" className="text-xs font-semibold">
              বিল প্রাপ্তির তারিখ <span className="text-red-500">*</span>
            </Label>
            <Input
              id="receivedAt"
              type="date"
              disabled={submitting}
              {...register("receivedAt")}
            />
            {errors.receivedAt && (
              <p className="text-xs text-red-500">{errors.receivedAt.message}</p>
            )}
          </div>

          {/* Payment Method */}
          <div className="space-y-1.5">
            <Label htmlFor="method" className="text-xs font-semibold">
              পেমেন্ট মাধ্যম
            </Label>
            <Controller
              name="method"
              control={control}
              render={({ field }) => (
                <Select
                  items={methodItems}
                  value={field.value || "cash"}
                  onValueChange={field.onChange}
                  disabled={submitting}
                >
                  <SelectTrigger id="method" className="w-full">
                    <SelectValue placeholder="পেমেন্ট মাধ্যম">
                      {(val: string | null) =>
                        paymentMethods.find((m) => m.value === val)?.label || null
                      }
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {paymentMethods.map((m) => (
                      <SelectItem key={m.value} value={m.value}>
                        {m.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          {/* Notes / Reference */}
          <div className="space-y-1.5">
            <Label htmlFor="notes" className="text-xs font-semibold">
              বিবরণ / নোট (ঐচ্ছিক)
            </Label>
            <Textarea
              id="notes"
              rows={2}
              placeholder="যেমন: নভেম্বর মাসের রোগী রেফারেল কমিশন বা ভাউচার নং ১২৩৪"
              disabled={submitting}
              {...register("notes")}
            />
            {errors.notes && (
              <p className="text-xs text-red-500">{errors.notes.message}</p>
            )}
          </div>

          <DialogFooter className="pt-2 gap-2 sm:gap-0">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={submitting}
            >
              বাতিল
            </Button>
            <Button type="submit" disabled={submitting} className="gap-2">
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {isEditMode ? "আপডেট করুন" : "সংরক্ষণ করুন"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
