"use client";

import { useEffect, useState, useMemo } from "react";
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
  expenseSchema,
  ExpenseInput,
  EXPENSE_CATEGORIES,
  EXPENSE_PAYMENT_METHODS,
} from "@/lib/validations/expense";
import {
  createExpenseAction,
  updateExpenseAction,
  ExpenseRecord,
} from "@/app/actions/expenseActions";
import { Loader2 } from "lucide-react";

interface ExpenseDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  initialData?: ExpenseRecord | null;
}

function getDefaultDate(initialData?: ExpenseRecord | null) {
  if (initialData?.date) {
    const d = new Date(initialData.date);
    return d.toISOString().split("T")[0];
  }
  return new Date().toISOString().split("T")[0];
}

export function ExpenseDialog({
  isOpen,
  onClose,
  onSuccess,
  initialData,
}: ExpenseDialogProps) {
  const [submitting, setSubmitting] = useState(false);
  const isEditing = Boolean(initialData?.id);

  const categoryItems = useMemo(
    () => EXPENSE_CATEGORIES.map((c) => ({ value: c.value, label: c.label })),
    []
  );

  const paymentMethodItems = useMemo(
    () => EXPENSE_PAYMENT_METHODS.map((pm) => ({ value: pm.value, label: pm.label })),
    []
  );

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<ExpenseInput>({
    resolver: zodResolver(expenseSchema),
    defaultValues: {
      title: initialData?.title || "",
      amount: initialData?.amount || ("" as unknown as number),
      category: initialData?.category || "office_rent",
      paymentMethod: initialData?.paymentMethod || "cash",
      date: getDefaultDate(initialData),
      voucherNo: initialData?.voucherNo || "",
      note: initialData?.note || "",
      recordedBy: initialData?.recordedBy || "",
    },
  });

  useEffect(() => {
    if (isOpen) {
      reset({
        title: initialData?.title || "",
        amount: initialData?.amount || ("" as unknown as number),
        category: initialData?.category || "office_rent",
        paymentMethod: initialData?.paymentMethod || "cash",
        date: getDefaultDate(initialData),
        voucherNo: initialData?.voucherNo || "",
        note: initialData?.note || "",
        recordedBy: initialData?.recordedBy || "",
      });
    }
  }, [isOpen, initialData, reset]);

  const onSubmit = async (values: ExpenseInput) => {
    setSubmitting(true);
    try {
      if (isEditing && initialData?.id) {
        const res = await updateExpenseAction(initialData.id, values);
        if (res.success) {
          toast.success("খরচের তথ্য সফলভাবে আপডেট করা হয়েছে।");
          onSuccess();
          onClose();
        } else {
          toast.error(res.error || "আপডেট ব্যর্থ হয়েছে।");
        }
      } else {
        const res = await createExpenseAction(values);
        if (res.success) {
          toast.success("নতুন খরচ সফলভাবে সংরক্ষণ করা হয়েছে।");
          onSuccess();
          onClose();
        } else {
          toast.error(res.error || "সংরক্ষণ ব্যর্থ হয়েছে।");
        }
      }
    } catch {
      toast.error("অনাকাঙ্ক্ষিত সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold">
            {isEditing ? "খরচ এন্ট্রি সম্পাদনা করুন" : "নতুন খরচ এন্ট্রি করুন"}
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            {isEditing
              ? "বিদ্যমান খরচের বিবরণ, পরিমাণ বা ভাউচার তথ্য পরিবর্তন করুন।"
              : "প্রতিষ্ঠানের দৈনন্দিন পরিচালন ব্যয়ের বিবরণ ও পরিমাণ লিপিবদ্ধ করুন।"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pt-2">
          {/* শিরোনাম / বিবরণ */}
          <div className="space-y-1.5">
            <Label htmlFor="title" className="text-xs font-semibold">
              ব্যয়ের বিবরণ / শিরোনাম <span className="text-rose-500">*</span>
            </Label>
            <Input
              id="title"
              placeholder="উদা: নভেম্বর মাসের অফিস ভাড়া, মেম্বার কার্ড প্রিন্টিং ইত্যাদি"
              {...register("title")}
              className={errors.title ? "border-rose-500" : ""}
            />
            {errors.title && (
              <p className="text-[11px] text-rose-500 font-medium">{errors.title.message}</p>
            )}
          </div>

          {/* টাকার পরিমাণ ও ক্যাটাগরি */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="amount" className="text-xs font-semibold">
                টাকার পরিমাণ (৳) <span className="text-rose-500">*</span>
              </Label>
              <Input
                id="amount"
                type="number"
                placeholder="উদা: ৫০০০"
                {...register("amount", { valueAsNumber: true })}
                className={errors.amount ? "border-rose-500" : ""}
              />
              {errors.amount && (
                <p className="text-[11px] text-rose-500 font-medium">{errors.amount.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="category" className="text-xs font-semibold">
                খরচের খাত / ক্যাটাগরি <span className="text-rose-500">*</span>
              </Label>
              <Controller
                control={control}
                name="category"
                render={({ field }) => (
                  <Select
                    items={categoryItems}
                    value={field.value}
                    onValueChange={(val) => field.onChange(val || "")}
                    disabled={submitting}
                  >
                    <SelectTrigger id="category" className={errors.category ? "border-rose-500" : ""}>
                      <SelectValue placeholder="ক্যাটাগরি নির্বাচন করুন">
                        {(val: string | null) =>
                          categoryItems.find((c) => c.value === val)?.label || null
                        }
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent className="max-h-60">
                      {categoryItems.map((cat) => (
                        <SelectItem key={cat.value} value={cat.value}>
                          {cat.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.category && (
                <p className="text-[11px] text-rose-500 font-medium">{errors.category.message}</p>
              )}
            </div>
          </div>

          {/* পেমেন্ট মাধ্যম ও খরচের তারিখ */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="paymentMethod" className="text-xs font-semibold">
                পেমেন্ট মাধ্যম <span className="text-rose-500">*</span>
              </Label>
              <Controller
                control={control}
                name="paymentMethod"
                render={({ field }) => (
                  <Select
                    items={paymentMethodItems}
                    value={field.value}
                    onValueChange={(val) => field.onChange(val || "")}
                    disabled={submitting}
                  >
                    <SelectTrigger id="paymentMethod" className={errors.paymentMethod ? "border-rose-500" : ""}>
                      <SelectValue placeholder="মাধ্যম নির্বাচন করুন">
                        {(val: string | null) =>
                          paymentMethodItems.find((p) => p.value === val)?.label || null
                        }
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent className="max-h-60">
                      {paymentMethodItems.map((pm) => (
                        <SelectItem key={pm.value} value={pm.value}>
                          {pm.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.paymentMethod && (
                <p className="text-[11px] text-rose-500 font-medium">{errors.paymentMethod.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="date" className="text-xs font-semibold">
                খরচের তারিখ <span className="text-rose-500">*</span>
              </Label>
              <Input
                id="date"
                type="date"
                {...register("date")}
                className={errors.date ? "border-rose-500" : ""}
              />
              {errors.date && (
                <p className="text-[11px] text-rose-500 font-medium">{errors.date.message}</p>
              )}
            </div>
          </div>

          {/* ভাউচার নম্বর ও এন্ট্রিকারীর নাম */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="voucherNo" className="text-xs font-semibold">
                ভাউচার / মেমো নম্বর (ঐচ্ছিক)
              </Label>
              <Input
                id="voucherNo"
                placeholder="উদা: VCH-1024"
                {...register("voucherNo")}
                className={errors.voucherNo ? "border-rose-500" : ""}
              />
              {errors.voucherNo && (
                <p className="text-[11px] text-rose-500 font-medium">{errors.voucherNo.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="recordedBy" className="text-xs font-semibold">
                এন্ট্রিকারী / অনুমোদিত (ঐচ্ছিক)
              </Label>
              <Input
                id="recordedBy"
                placeholder="উদা: অ্যাডমিন / হিসাবরক্ষক"
                {...register("recordedBy")}
                className={errors.recordedBy ? "border-rose-500" : ""}
              />
              {errors.recordedBy && (
                <p className="text-[11px] text-rose-500 font-medium">{errors.recordedBy.message}</p>
              )}
            </div>
          </div>

          {/* নোট / মন্তব্য */}
          <div className="space-y-1.5">
            <Label htmlFor="note" className="text-xs font-semibold">
              মন্তব্য বা অতিরিক্ত বিবরণ (ঐচ্ছিক)
            </Label>
            <Textarea
              id="note"
              placeholder="প্রয়োজনীয় কোনো অতিরিক্ত নোট বা তথ্যাদি লিখুন..."
              rows={2}
              {...register("note")}
              className={errors.note ? "border-rose-500" : ""}
            />
            {errors.note && (
              <p className="text-[11px] text-rose-500 font-medium">{errors.note.message}</p>
            )}
          </div>

          <DialogFooter className="gap-2 sm:gap-0 pt-3">
            <Button type="button" variant="outline" onClick={onClose} disabled={submitting}>
              বাতিল
            </Button>
            <Button type="submit" disabled={submitting} className="bg-primary hover:bg-primary/90 text-white">
              {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isEditing ? "পরিবর্তন সংরক্ষণ করুন" : "খরচ সংরক্ষণ করুন"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
