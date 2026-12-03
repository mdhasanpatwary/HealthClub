"use client";

import { useEffect } from "react";
import { useForm, Controller, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ImageUpload } from "@/components/ui/ImageUpload";
import { Doctor } from "@/services/db";
import { generateDoctorSlug } from "@/lib/slugify";
import { DoctorChamberItem } from "@/lib/doctorChamberUtils";
import { DoctorChambersEditor } from "./DoctorChambersEditor";
import { Building2 } from "lucide-react";
import { DEPT_OPTIONS, UPAZILA_OPTIONS } from "@/data/departments";

export const doctorChamberItemSchema = z.object({
  id: z.string().optional(),
  chamberName: z.string(),
  chamberAddress: z.string(),
  roomNo: z.string().optional(),
  visitingDays: z.string(),
  visitingHours: z.string(),
  serialPhone: z.string(),
  consultationFee: z.string().optional(),
  partnerId: z.string().optional(),
  upazila: z.string().optional(),
  notice: z.string().optional(),
});

export const doctorFormSchema = z.object({
  name: z.string().trim().min(2, "ডাক্তারের নাম লিখুন।"),
  nameEn: z.string().trim().optional(),
  slug: z.string().trim().optional(),
  specialty: z.string().trim().min(2, "স্পেশালিটি / পদ লিখুন।"),
  department: z.string().trim().min(2, "বিভাগ নির্বাচন করুন।"),
  degrees: z.string().trim().min(2, "ডিগ্রি ও যোগ্যতা লিখুন।"),
  designation: z.string().trim().min(2, "বর্তমান কর্মস্থল / পদবি লিখুন।"),
  chamberName: z.string().trim().min(2, "চেম্বারের নাম লিখুন।"),
  chamberAddress: z.string().trim().min(2, "চেম্বারের ঠিকানা লিখুন।"),
  roomNo: z.string().trim().optional(),
  visitingDays: z.string().trim().min(2, "রোগী দেখার দিন লিখুন।"),
  visitingHours: z.string().trim().min(2, "রোগী দেখার সময় লিখুন।"),
  serialPhone: z.string().trim().min(5, "সিরিয়াল হটলাইন নম্বর লিখুন।"),
  consultationFee: z.string().trim().optional(),
  imageUrl: z.string().trim().optional(),
  upazila: z.string().trim().optional(),
  isActive: z.boolean(),
  availableToday: z.boolean(),
  onLeaveUntil: z.string().optional(),
  notice: z.string().trim().optional(),
  chambers: z.array(doctorChamberItemSchema).default([]),
});

export type DoctorFormData = z.input<typeof doctorFormSchema>;

interface DoctorDialogProps {
  isOpen: boolean;
  onClose: () => void;
  editingDoctor: Doctor | null;
  newDoctor: DoctorFormData;
  setNewDoctor?: React.Dispatch<React.SetStateAction<DoctorFormData>>;
  onSubmit: (data: DoctorFormData) => Promise<void> | void;
  t?: (key: string) => string;
}

export function DoctorDialog({
  isOpen,
  onClose,
  editingDoctor,
  newDoctor,
  setNewDoctor,
  onSubmit,
}: DoctorDialogProps) {
  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<DoctorFormData>({
    resolver: zodResolver(doctorFormSchema),
    defaultValues: newDoctor,
  });

  // Sync form values whenever dialog opens or initial newDoctor updates
  useEffect(() => {
    if (isOpen) {
      reset(newDoctor);
    }
  }, [isOpen, newDoctor, reset]);

  const watchedName = useWatch({ control, name: "name" });
  const watchedNameEn = useWatch({ control, name: "nameEn" });
  const watchedSlug = useWatch({ control, name: "slug" });
  const watchedChambers = useWatch({ control, name: "chambers" }) || [];
  const watchedAvailableToday = useWatch({ control, name: "availableToday" });
  const watchedIsActive = useWatch({ control, name: "isActive" });

  const syncWithParent = (updated: Partial<DoctorFormData>) => {
    if (setNewDoctor) {
      setNewDoctor((prev: DoctorFormData) => ({ ...prev, ...updated }));
    }
  };

  const handleFormSubmit = async (values: DoctorFormData) => {
    syncWithParent(values);
    await onSubmit(values);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="border-border bg-background max-h-[92vh] overflow-y-auto w-full sm:max-w-2xl md:max-w-3xl lg:max-w-4xl p-5 sm:p-7">
        <DialogHeader>
          <DialogTitle className="font-heading font-bold text-secondary text-lg sm:text-xl">
            {editingDoctor ? "ডাক্তার সম্পাদনা করুন" : "নতুন ডাক্তার যুক্ত করুন"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4 pt-2">
          <Controller
            control={control}
            name="imageUrl"
            render={({ field }) => (
              <ImageUpload
                value={field.value || ""}
                onChange={(url) => {
                  field.onChange(url);
                  syncWithParent({ imageUrl: url });
                }}
                label="ডাক্তারের ছবি"
                fallbackType="doctor"
                folder="doctors"
              />
            )}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="admin-doc-name" className="text-xs font-semibold text-secondary cursor-pointer">
                ডাক্তারের নাম (বাংলা) *
              </label>
              <Input
                id="admin-doc-name"
                type="text"
                placeholder="যেমন: ডাঃ মোঃ শাহাদাত হোসেন"
                {...register("name", {
                  onChange: (e) => {
                    const newName = e.target.value;
                    if (!editingDoctor && !watchedSlug) {
                      setValue("slug", generateDoctorSlug(newName, watchedNameEn || ""));
                    }
                  },
                })}
                aria-invalid={Boolean(errors.name)}
                className="border-border bg-background"
              />
              {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="admin-doc-name-en" className="text-xs font-semibold text-secondary cursor-pointer">
                ডাক্তারের নাম (English)
                <span className="text-[10px] text-muted-foreground ml-1.5 font-normal">(যেমন: Dr. Md. Shahadat Hossain)</span>
              </label>
              <Input
                id="admin-doc-name-en"
                type="text"
                placeholder="যেমন: Dr. Md. Shahadat Hossain"
                {...register("nameEn", {
                  onChange: (e) => {
                    const newNameEn = e.target.value;
                    if (!editingDoctor) {
                      setValue("slug", generateDoctorSlug(watchedName || "", newNameEn));
                    }
                  },
                })}
                className="border-border bg-background"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="admin-doc-slug" className="text-xs font-semibold text-secondary cursor-pointer">
                ইউআরএল স্লাগ (URL Slug)
                <span className="text-[10px] text-muted-foreground ml-1.5 font-normal">(খালি রাখলে স্বয়ংক্রিয় ক্লিন ইংরেজি তৈরি হবে)</span>
              </label>
              <Input
                id="admin-doc-slug"
                type="text"
                placeholder="যেমন: dr-md-shahadat-hossain"
                {...register("slug")}
                className="border-border bg-background font-mono text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="admin-doc-dept" className="text-xs font-semibold text-secondary cursor-pointer">
                বিভাগ (Department) *
              </label>
              <select
                id="admin-doc-dept"
                {...register("department")}
                className="w-full h-10 rounded-md border border-border bg-background px-3 text-sm focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-primary focus-visible:border-primary"
              >
                {DEPT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {errors.department && <p className="text-xs text-destructive">{errors.department.message}</p>}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-doc-specialty" className="text-xs font-semibold text-secondary cursor-pointer">
              স্পেশালিটি / পদ *
            </label>
            <Input
              id="admin-doc-specialty"
              type="text"
              placeholder="যেমন: মেডিসিন ও পরিপাকতন্ত্র বিশেষজ্ঞ"
              {...register("specialty")}
              aria-invalid={Boolean(errors.specialty)}
              className="border-border bg-background"
            />
            {errors.specialty && <p className="text-xs text-destructive">{errors.specialty.message}</p>}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-doc-degrees" className="text-xs font-semibold text-secondary cursor-pointer">
              ডিগ্রি ও যোগ্যতা *
            </label>
            <Input
              id="admin-doc-degrees"
              type="text"
              placeholder="যেমন: MBBS, BCS, FCPS (Medicine)"
              {...register("degrees")}
              aria-invalid={Boolean(errors.degrees)}
              className="border-border bg-background"
            />
            {errors.degrees && <p className="text-xs text-destructive">{errors.degrees.message}</p>}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-doc-designation" className="text-xs font-semibold text-secondary cursor-pointer">
              বর্তমান কর্মস্থল / পদবি *
            </label>
            <Input
              id="admin-doc-designation"
              type="text"
              placeholder="যেমন: সহকারী অধ্যাপক, বিএসএমএমইউ (পিজি হাসপাতাল), ঢাকা"
              {...register("designation")}
              aria-invalid={Boolean(errors.designation)}
              className="border-border bg-background"
            />
            {errors.designation && <p className="text-xs text-destructive">{errors.designation.message}</p>}
          </div>

          <div className="pt-2 border-t border-border flex items-center gap-2 text-xs font-bold text-foreground">
            <Building2 className="h-4 w-4 text-primary" />
            <span>প্রধান চেম্বারের বিবরণ (চেম্বার ১)</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="admin-doc-chambername" className="text-xs font-semibold text-secondary cursor-pointer">
                চেম্বারের নাম *
              </label>
              <Input
                id="admin-doc-chambername"
                type="text"
                placeholder="যেমন: পপুলার ডায়াগনস্টিক সেন্টার"
                {...register("chamberName")}
                aria-invalid={Boolean(errors.chamberName)}
                className="border-border bg-background"
              />
              {errors.chamberName && <p className="text-xs text-destructive">{errors.chamberName.message}</p>}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="admin-doc-chamberaddress" className="text-xs font-semibold text-secondary cursor-pointer">
                চেম্বারের ঠিকানা *
              </label>
              <Input
                id="admin-doc-chamberaddress"
                type="text"
                placeholder="যেমন: মা প্লাজা, শহীদ শহীদুল্লাহ কায়সার রোড, ফেনী"
                {...register("chamberAddress")}
                aria-invalid={Boolean(errors.chamberAddress)}
                className="border-border bg-background"
              />
              {errors.chamberAddress && <p className="text-xs text-destructive">{errors.chamberAddress.message}</p>}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="admin-doc-upazila" className="text-xs font-semibold text-secondary cursor-pointer">
                উপজেলা / এলাকা *
              </label>
              <select
                id="admin-doc-upazila"
                {...register("upazila")}
                className="w-full h-10 rounded-md border border-border bg-background px-3 text-sm focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-primary focus-visible:border-primary"
              >
                {UPAZILA_OPTIONS.map((upazila) => (
                  <option key={upazila.value} value={upazila.value}>
                    {upazila.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="admin-doc-visitingdays" className="text-xs font-semibold text-secondary cursor-pointer">
                রোগী দেখার দিন *
              </label>
              <Input
                id="admin-doc-visitingdays"
                type="text"
                placeholder="যেমন: শনি থেকে বৃহস্পতি"
                {...register("visitingDays")}
                aria-invalid={Boolean(errors.visitingDays)}
                className="border-border bg-background"
              />
              {errors.visitingDays && <p className="text-xs text-destructive">{errors.visitingDays.message}</p>}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="admin-doc-visitinghours" className="text-xs font-semibold text-secondary cursor-pointer">
                রোগী দেখার সময় *
              </label>
              <Input
                id="admin-doc-visitinghours"
                type="text"
                placeholder="যেমন: বিকাল ৫:০০ - রাত ৯:০০"
                {...register("visitingHours")}
                aria-invalid={Boolean(errors.visitingHours)}
                className="border-border bg-background"
              />
              {errors.visitingHours && <p className="text-xs text-destructive">{errors.visitingHours.message}</p>}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="admin-doc-roomno" className="text-xs font-semibold text-secondary cursor-pointer">
                রুম নম্বর
              </label>
              <Input
                id="admin-doc-roomno"
                type="text"
                placeholder="যেমন: রুম নং: ২০৩"
                {...register("roomNo")}
                className="border-border bg-background"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="admin-doc-serialphone" className="text-xs font-semibold text-secondary cursor-pointer">
                সিরিয়াল হটলাইন নম্বর *
              </label>
              <Input
                id="admin-doc-serialphone"
                type="text"
                placeholder="যেমন: 01898221111, 01898445555"
                {...register("serialPhone")}
                aria-invalid={Boolean(errors.serialPhone)}
                className="border-border bg-background"
              />
              {errors.serialPhone && <p className="text-xs text-destructive">{errors.serialPhone.message}</p>}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="admin-doc-fee" className="text-xs font-semibold text-secondary cursor-pointer">
                ভিজিট ফি
              </label>
              <Input
                id="admin-doc-fee"
                type="text"
                placeholder="যেমন: ৳৮০০"
                {...register("consultationFee")}
                className="border-border bg-background"
              />
            </div>
          </div>

          {/* Multi-Chamber Support: Additional Chambers */}
          <DoctorChambersEditor
            additionalChambers={watchedChambers.length > 1 ? watchedChambers.slice(1) : []}
            onChange={(additional) => {
              const currentValues = getValues();
              const primaryChamber: DoctorChamberItem = {
                chamberName: currentValues.chamberName,
                chamberAddress: currentValues.chamberAddress,
                roomNo: currentValues.roomNo,
                visitingDays: currentValues.visitingDays,
                visitingHours: currentValues.visitingHours,
                serialPhone: currentValues.serialPhone,
                consultationFee: currentValues.consultationFee,
                upazila: currentValues.upazila,
              };
              const updated = [primaryChamber, ...additional];
              setValue("chambers", updated);
              syncWithParent({ chambers: updated });
            }}
          />

          {/* Availability & Chamber Notices Section */}
          <div className="p-4 bg-muted/20 border border-border/80 rounded-2xl space-y-4">
            <h4 className="text-xs font-bold text-secondary uppercase tracking-wider">
              চেম্বার উপস্থিতি ও বিশেষ বিজ্ঞপ্তি
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div className="flex items-center justify-between p-3 bg-background border border-border/80 rounded-xl">
                <div>
                  <label htmlFor="admin-doc-available-today" className="text-xs font-bold text-foreground block cursor-pointer">
                    আজ চেম্বার খোলা আছে
                  </label>
                  <span className="text-[10px] text-muted-foreground">
                    {watchedAvailableToday ? "রোগীদের জন্য আজ চেম্বার খোলা দেখাবে" : "আজ চেম্বার বন্ধ দেখাবে"}
                  </span>
                </div>
                <input
                  id="admin-doc-available-today"
                  type="checkbox"
                  {...register("availableToday")}
                  className="h-5 w-5 rounded border-border text-primary focus:ring-primary cursor-pointer accent-primary"
                />
              </div>

              <div className="space-y-1.5">
              <label htmlFor="admin-doc-onleaveuntil" className="text-xs font-semibold text-secondary cursor-pointer">
                ছুটির শেষ তারিখ (ঐচ্ছিক)
              </label>
              <Input
                id="admin-doc-onleaveuntil"
                type="date"
                {...register("onLeaveUntil")}
                className="border-border bg-background"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-doc-notice" className="text-xs font-semibold text-secondary cursor-pointer">
              চেম্বার সংক্রান্ত বিশেষ বিজ্ঞপ্তি (ঐচ্ছিক)
            </label>
            <Input
              id="admin-doc-notice"
              type="text"
              placeholder="যেমন: শুধুমাত্র পূর্বনির্ধারিত সিরিয়াল গ্রহণ করা হবে অথবা চেম্বার সন্ধ্যা ৬টায় শুরু হবে"
              {...register("notice")}
              className="border-border bg-background"
            />
          </div>
        </div>

        {/* Status & Review Approval Section */}
        <div className="p-4 bg-primary/5 border border-primary/20 rounded-2xl space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <label htmlFor="admin-doc-is-active" className="text-xs font-bold text-foreground block cursor-pointer">
                মূল ডিরেক্টরিতে প্রকাশিত (Active / Approved)
              </label>
              <span className="text-[10px] text-muted-foreground">
                {watchedIsActive
                  ? "অনুমোদিত — রোগীরা সরাসরি মূল ডিরেক্টরি ও সার্চে এই চিকিৎসকের চেম্বার তথ্য দেখতে পাবেন"
                  : "যাচাইাধীন (অপেক্ষমাণ) — ডিরেক্টরিতে এখনও প্রকাশিত হয়নি, এডমিন অনুমোদনের অপেক্ষায়"}
              </span>
            </div>
            <input
              id="admin-doc-is-active"
              type="checkbox"
              {...register("isActive")}
              className="h-5 w-5 rounded border-border text-primary focus:ring-primary cursor-pointer accent-primary"
            />
          </div>
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-primary hover:bg-primary-dark text-white font-semibold h-11 cursor-pointer"
        >
          {isSubmitting ? "সংরক্ষণ করা হচ্ছে..." : editingDoctor ? "পরিবর্তন সংরক্ষণ করুন" : "ডাক্তার যুক্ত করুন"}
        </Button>
      </form>
    </DialogContent>
  </Dialog>
);
}
