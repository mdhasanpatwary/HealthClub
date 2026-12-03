"use client";

import React, { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LayoutDashboard, Save, RefreshCw } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ImageUpload } from "@/components/ui/ImageUpload";
import { ClearCacheButton } from "@/components/pwa/ClearCacheButton";
import {
  memberProfileUpdateSchema,
  type MemberProfileUpdateInput,
} from "@/lib/validations/member";

interface DashboardProfileTabProps {
  onSaveProfile: (data: MemberProfileUpdateInput) => Promise<boolean>;
  initialData: {
    profilePictureUrl: string;
    profileName: string;
    profilePhone: string;
    profileEmail: string;
    profileAddress: string;
    profileBirthDate: string;
    profileProfession: string;
  };
}

export function DashboardProfileTab({
  onSaveProfile,
  initialData,
}: DashboardProfileTabProps) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<MemberProfileUpdateInput>({
    resolver: zodResolver(memberProfileUpdateSchema),
    defaultValues: {
      name: initialData.profileName,
      phone: initialData.profilePhone,
      email: initialData.profileEmail,
      address: initialData.profileAddress,
      birthDate: initialData.profileBirthDate,
      profession: initialData.profileProfession,
      profilePictureUrl: initialData.profilePictureUrl,
    },
  });

  useEffect(() => {
    reset({
      name: initialData.profileName,
      phone: initialData.profilePhone,
      email: initialData.profileEmail,
      address: initialData.profileAddress,
      birthDate: initialData.profileBirthDate,
      profession: initialData.profileProfession,
      profilePictureUrl: initialData.profilePictureUrl,
    });
  }, [initialData, reset]);

  const onSubmit = async (data: MemberProfileUpdateInput) => {
    await onSaveProfile(data);
  };

  return (
    <div className="space-y-6">
      <Card className="border-border/60 shadow-sm">
        <CardHeader className="border-b border-border/60 bg-muted/30 dark:bg-slate-900/40">
          <CardTitle className="font-heading text-base font-bold text-secondary dark:text-white flex items-center gap-2">
            <LayoutDashboard className="h-4 w-4 text-primary" />
            ব্যক্তিগত তথ্য আপডেট করুন
          </CardTitle>
          <CardDescription>
            আপনার যোগাযোগের তথ্য এবং প্রোফাইল ছবি পরিবর্তন করুন।
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <Controller
              name="profilePictureUrl"
              control={control}
              render={({ field }) => (
                <ImageUpload
                  value={field.value || ""}
                  onChange={field.onChange}
                  label="প্রোফাইল ছবি"
                  folder="members"
                />
              )}
            />

            <div className="space-y-1.5">
              <label htmlFor="profile-name" className="text-xs font-semibold text-secondary dark:text-white cursor-pointer">
                পুরো নাম <span className="text-destructive">*</span>
              </label>
              <Input
                id="profile-name"
                type="text"
                {...register("name")}
                aria-invalid={Boolean(errors.name)}
                className="border-border/60 rounded-xl focus:border-primary/40 text-sm"
              />
              {errors.name && (
                <p className="text-xs text-destructive">{errors.name.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="profile-phone" className="text-xs font-semibold text-secondary dark:text-white cursor-pointer">
                  ফোন নম্বর <span className="text-destructive">*</span>
                </label>
                <Input
                  id="profile-phone"
                  type="tel"
                  {...register("phone")}
                  aria-invalid={Boolean(errors.phone)}
                  className="border-border/60 rounded-xl focus:border-primary/40 text-sm font-mono"
                />
                {errors.phone && (
                  <p className="text-xs text-destructive">{errors.phone.message}</p>
                )}
              </div>
              <div className="space-y-1.5">
                <label htmlFor="profile-email" className="text-xs font-semibold text-secondary dark:text-white cursor-pointer">
                  ইমেইল ঠিকানা
                </label>
                <Input
                  id="profile-email"
                  type="email"
                  {...register("email")}
                  aria-invalid={Boolean(errors.email)}
                  className="border-border/60 rounded-xl focus:border-primary/40 text-sm"
                />
                {errors.email && (
                  <p className="text-xs text-destructive">{errors.email.message}</p>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="profile-address" className="text-xs font-semibold text-secondary dark:text-white cursor-pointer">
                বর্তমান ঠিকানা
              </label>
              <Input
                id="profile-address"
                type="text"
                {...register("address")}
                placeholder="যেমন: হাউজ ১২, রোড ৪, শান্তি কোম্পানি, ফেনী"
                className="border-border/60 rounded-xl focus:border-primary/40 text-sm"
              />
              {errors.address && (
                <p className="text-xs text-destructive">{errors.address.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="profile-dob" className="text-xs font-semibold text-secondary dark:text-white cursor-pointer">
                  জন্ম তারিখ
                </label>
                <Input
                  id="profile-dob"
                  type="date"
                  {...register("birthDate")}
                  className="border-border/60 rounded-xl focus:border-primary/40 text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="profile-profession" className="text-xs font-semibold text-secondary dark:text-white cursor-pointer">
                  পেশা
                </label>
                <Input
                  id="profile-profession"
                  type="text"
                  {...register("profession")}
                  placeholder="যেমন: শিক্ষক, ব্যবসায়ী, চাকরিজীবী"
                  className="border-border/60 rounded-xl focus:border-primary/40 text-sm"
                />
                {errors.profession && (
                  <p className="text-xs text-destructive">{errors.profession.message}</p>
                )}
              </div>
            </div>

            <div className="pt-1">
              <Button type="submit" disabled={isSubmitting} size="lg" className="w-full font-bold cursor-pointer">
                <Save className="h-4 w-4" />
                <span>{isSubmitting ? "সংরক্ষণ করা হচ্ছে..." : "পরিবর্তন সংরক্ষণ করুন"}</span>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* PWA & Offline Cache Control Card */}
      <Card className="border-border/60 shadow-sm">
        <CardHeader className="border-b border-border/60 bg-muted/30 dark:bg-slate-900/40">
          <CardTitle className="font-heading text-base font-bold text-secondary dark:text-white flex items-center gap-2">
            <RefreshCw className="h-4 w-4 text-primary" />
            অ্যাপ ক্যাশ ও ডেটা নিয়ন্ত্রণ
          </CardTitle>
          <CardDescription>
            অ্যাপের নতুন আপডেট লোড করতে বা সংরক্ষিত অফলাইন ক্যাশ পরিষ্কার করতে নিচের বাটনে চাপ দিন।
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-secondary dark:text-white">
                লোকাল ক্যাশ রিসেট
              </p>
              <p className="text-xs text-muted-foreground">
                যেকোনো ভিউ বা ব্রাউজার সমস্যা সমাধানে ক্যাশ পরিষ্কার করুন।
              </p>
            </div>
            <ClearCacheButton />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
