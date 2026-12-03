"use client";

import { useFieldArray, Control, UseFormRegister, FieldErrors } from "react-hook-form";
import { Plus, Trash2, Building2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DoctorRegistrationFormValues } from "@/lib/validations/doctorRegistration";
import { toBanglaNums } from "@/lib/utils";

interface RegistrationChambersSectionProps {
  control: Control<DoctorRegistrationFormValues>;
  register: UseFormRegister<DoctorRegistrationFormValues>;
  errors: FieldErrors<DoctorRegistrationFormValues>;
}

export function RegistrationChambersSection({
  control,
  register,
  errors,
}: RegistrationChambersSectionProps) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "additionalChambers",
  });

  return (
    <div className="space-y-4 pt-3 border-t border-border/60">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
            <Building2 className="h-4 w-4 text-primary" />
            <span>অতিরিক্ত চেম্বার (একাধিক চেম্বার থাকলে)</span>
          </h4>
          <p className="text-2xs text-muted-foreground">
            আপনি কি ফেনীতে একাধিক ক্লিনিক বা হাসপাতালে বসেন? এখানে ২য় বা ৩য় চেম্বার যুক্ত করুন।
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() =>
            append({
              chamberName: "",
              chamberAddress: "",
              visitingDays: "",
              visitingHours: "",
              serialPhone: "",
              roomNo: "",
              consultationFee: "",
            })
          }
          className="text-xs h-8 gap-1.5 cursor-pointer border-primary/40 text-primary hover:bg-primary/10 self-start sm:self-auto"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>+ চেম্বার যোগ করুন</span>
        </Button>
      </div>

      {fields.length > 0 && (
        <div className="space-y-4">
          {fields.map((field, index) => {
            const chamberErrors = errors.additionalChambers?.[index];

            return (
              <div
                key={field.id}
                className="p-4 rounded-2xl border border-primary/20 bg-muted/20 space-y-3.5"
              >
                <div className="flex items-center justify-between pb-2 border-b border-border/50">
                  <span className="text-xs font-bold text-primary bg-primary/10 px-2.5 py-0.5 rounded-md">
                    চেম্বার {toBanglaNums(index + 2)} (অতিরিক্ত)
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => remove(index)}
                    className="h-7 px-2 text-rose-600 hover:text-rose-700 hover:bg-rose-500/10 cursor-pointer text-xs gap-1"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>মুছে ফেলুন</span>
                  </Button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label htmlFor={`chamber-${index}-name`} className="text-xs font-semibold text-foreground cursor-pointer">
                      চেম্বারের নাম / হাসপাতাল <span className="text-red-500">*</span>
                    </label>
                    <Input
                      id={`chamber-${index}-name`}
                      placeholder="যেমন: ভাইটাল-১ কনসালটেশন সেন্টার"
                      {...register(`additionalChambers.${index}.chamberName` as const)}
                      aria-invalid={Boolean(chamberErrors?.chamberName)}
                      aria-describedby={chamberErrors?.chamberName ? `chamber-${index}-name-error` : undefined}
                      className={chamberErrors?.chamberName ? "border-red-500" : ""}
                    />
                    {chamberErrors?.chamberName && (
                      <p id={`chamber-${index}-name-error`} role="alert" className="text-2xs text-red-500 flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" /> {chamberErrors.chamberName.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label htmlFor={`chamber-${index}-address`} className="text-xs font-semibold text-foreground cursor-pointer">
                      চেম্বারের ঠিকানা <span className="text-red-500">*</span>
                    </label>
                    <Input
                      id={`chamber-${index}-address`}
                      placeholder="যেমন: সেন্ট্রাল হাই স্কুলের পশ্চিম পাশে, ট্রাংক রোড, ফেনী"
                      {...register(`additionalChambers.${index}.chamberAddress` as const)}
                      aria-invalid={Boolean(chamberErrors?.chamberAddress)}
                      aria-describedby={chamberErrors?.chamberAddress ? `chamber-${index}-address-error` : undefined}
                      className={chamberErrors?.chamberAddress ? "border-red-500" : ""}
                    />
                    {chamberErrors?.chamberAddress && (
                      <p id={`chamber-${index}-address-error`} role="alert" className="text-2xs text-red-500 flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" /> {chamberErrors.chamberAddress.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <label htmlFor={`chamber-${index}-days`} className="text-xs font-semibold text-foreground cursor-pointer">
                      রোগী দেখার দিনসমূহ <span className="text-red-500">*</span>
                    </label>
                    <Input
                      id={`chamber-${index}-days`}
                      placeholder="যেমন: প্রতিদিন (শুক্র ও রবি ছাড়া)"
                      {...register(`additionalChambers.${index}.visitingDays` as const)}
                      aria-invalid={Boolean(chamberErrors?.visitingDays)}
                      aria-describedby={chamberErrors?.visitingDays ? `chamber-${index}-days-error` : undefined}
                      className={chamberErrors?.visitingDays ? "border-red-500" : ""}
                    />
                    {chamberErrors?.visitingDays && (
                      <p id={`chamber-${index}-days-error`} role="alert" className="text-2xs text-red-500 flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" /> {chamberErrors.visitingDays.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label htmlFor={`chamber-${index}-hours`} className="text-xs font-semibold text-foreground cursor-pointer">
                      সময়সূচী <span className="text-red-500">*</span>
                    </label>
                    <Input
                      id={`chamber-${index}-hours`}
                      placeholder="যেমন: সন্ধ্যা ৬:০০ - রাত ৮:০০"
                      {...register(`additionalChambers.${index}.visitingHours` as const)}
                      aria-invalid={Boolean(chamberErrors?.visitingHours)}
                      aria-describedby={chamberErrors?.visitingHours ? `chamber-${index}-hours-error` : undefined}
                      className={chamberErrors?.visitingHours ? "border-red-500" : ""}
                    />
                    {chamberErrors?.visitingHours && (
                      <p id={`chamber-${index}-hours-error`} role="alert" className="text-2xs text-red-500 flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" /> {chamberErrors.visitingHours.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label htmlFor={`chamber-${index}-room`} className="text-xs font-semibold text-foreground cursor-pointer">
                      কক্ষ নম্বর (ঐচ্ছিক)
                    </label>
                    <Input
                      id={`chamber-${index}-room`}
                      placeholder="যেমন: রুম নং: ১০২"
                      {...register(`additionalChambers.${index}.roomNo` as const)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label htmlFor={`chamber-${index}-phone`} className="text-xs font-semibold text-foreground cursor-pointer">
                      এই চেম্বারের সিরিয়াল ফোন <span className="text-red-500">*</span>
                    </label>
                    <Input
                      id={`chamber-${index}-phone`}
                      type="tel"
                      placeholder="যেমন: 01844578877"
                      {...register(`additionalChambers.${index}.serialPhone` as const)}
                      aria-invalid={Boolean(chamberErrors?.serialPhone)}
                      aria-describedby={chamberErrors?.serialPhone ? `chamber-${index}-phone-error` : undefined}
                      className={chamberErrors?.serialPhone ? "border-red-500" : ""}
                    />
                    {chamberErrors?.serialPhone && (
                      <p id={`chamber-${index}-phone-error`} role="alert" className="text-2xs text-red-500 flex items-center gap-1">
                        <AlertCircle className="h-3 w-3" /> {chamberErrors.serialPhone.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label htmlFor={`chamber-${index}-fee`} className="text-xs font-semibold text-foreground cursor-pointer">
                      পরামর্শ ফি (ঐচ্ছিক)
                    </label>
                    <Input
                      id={`chamber-${index}-fee`}
                      placeholder="যেমন: ৬০০ টাকা"
                      {...register(`additionalChambers.${index}.consultationFee` as const)}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

