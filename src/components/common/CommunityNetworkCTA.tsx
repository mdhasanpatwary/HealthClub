"use client";

import { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Truck, Heart, Building2, PhoneCall, ArrowRight, ShieldCheck, Sparkles, Stethoscope } from "lucide-react";
import { cn, toBanglaNums } from "@/lib/utils";

const BloodDonorRegisterDialog = dynamic(
  () => import("@/app/(bn)/emergency/components/BloodDonorRegisterDialog").then((m) => m.BloodDonorRegisterDialog)
);

const AmbulanceRegisterDialog = dynamic(
  () => import("@/app/(bn)/emergency/components/AmbulanceRegisterDialog").then((m) => m.AmbulanceRegisterDialog)
);

interface CommunityNetworkCTAProps {
  hotline?: string;
  locale?: "bn" | "en";
}

export default function CommunityNetworkCTA({ hotline, locale = "bn" }: CommunityNetworkCTAProps) {
  const isEn = locale === "en";
  const [isDonorModalOpen, setIsDonorModalOpen] = useState(false);
  const [isAmbulanceModalOpen, setIsAmbulanceModalOpen] = useState(false);

  const rawHotline = (hotline || process.env.NEXT_PUBLIC_HOTLINE_PHONE || "01886763849").replace(/[^0-9]/g, "");
  const normalizedHotline = rawHotline.replace(/^(880|88|0)/, "");
  const hotlineTel = `+880${normalizedHotline}`;
  const hotlineDisplay = isEn ? `+880 ${normalizedHotline}` : toBanglaNums(`+880 ${normalizedHotline}`);

  return (
    <section
      aria-labelledby="community-network-heading"
      className="space-y-6 sm:space-y-8 max-w-6xl mx-auto pt-6"
    >
      {/* Section Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto px-4">
        <Badge
          variant="outline"
          className="bg-primary/10 text-emerald-800 dark:text-emerald-300 border-primary/20 font-bold px-3 py-1 text-xs"
        >
          <Sparkles className="h-3.5 w-3.5 mr-1.5" />
          {isEn ? "Emergency Healthcare Support Network" : "জরুরি স্বাস্থ্য সহায়তা নেটওয়ার্ক"}
        </Badge>
        <h2
          id="community-network-heading"
          className="font-heading text-xl sm:text-3xl md:text-4xl font-bold text-secondary dark:text-white"
        >
          {isEn
            ? "Join Feni's Emergency Healthcare Network"
            : "ফেনীর জরুরি স্বাস্থ্য নেটওয়ার্কে অংশীদার হোন"}
        </h2>
        <p className="text-xs sm:text-base text-muted-foreground leading-relaxed">
          {isEn
            ? "Whether you are an ambulance driver, voluntary blood donor, or healthcare facility—join our dedicated network to serve patients."
            : "আপনি অ্যাম্বুলেন্স চালক, রক্তদাতা কিংবা স্বাস্থ্যসেবা প্রতিষ্ঠান যাই হোন না কেন—সবার জন্য রয়েছে আলাদা ডেডিকেটেড যুক্ত হওয়ার সুবিধা।"}
        </p>
      </div>

      {/* 3 Dedicated Pathway Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 px-4">
        {/* 1. Ambulance Operators */}
        <Card className="border border-border/80 bg-gradient-to-b from-primary/5 via-card to-card hover:border-primary/40 hover:shadow-md transition-all duration-300 rounded-3xl flex flex-col justify-between overflow-hidden">
          <CardContent className="p-5 sm:p-6 space-y-4 flex flex-col justify-between h-full">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="h-12 w-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shadow-2xs">
                  <Truck className="h-6 w-6" />
                </div>
                <Badge variant="outline" className="text-2xs font-bold text-primary border-primary/30">
                  {isEn ? "Ambulance Driver / Owner" : "অ্যাম্বুলেন্স চালক/মালিক"}
                </Badge>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-heading text-lg sm:text-xl font-bold text-secondary dark:text-white">
                  {isEn ? "List Your Ambulance" : "অ্যাম্বুলেন্স তালিকাভুক্ত করুন"}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {isEn
                    ? "Add your vehicle type, stand location, and phone number to Feni's 24/7 emergency ambulance directory."
                    : "ফেনীর ২৪/৭ জরুরি অ্যাম্বুলেন্স তালিকায় আপনার গাড়ির ধরন, স্ট্যান্ড ও ফোন নম্বর যুক্ত করুন।"}
                </p>
              </div>

              <ul className="text-2xs sm:text-xs text-muted-foreground space-y-1.5 pt-1">
                <li className="flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span>{isEn ? "100% Free Listing" : "সম্পূর্ণ ফ্রি তালিকাভুক্তি"}</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span>{isEn ? "Direct Broker-Free Patient Calls" : "দালালমুক্ত সরাসরি রোগীর কল"}</span>
                </li>
              </ul>
            </div>

            <Link
              prefetch={false}
              href="/emergency/ambulances/register"
              className={cn(
                buttonVariants({ variant: "default" }),
                "w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-xl mt-2 cursor-pointer shadow-xs"
              )}
            >
              <Truck className="mr-2 h-4 w-4" />
              {isEn ? "Register Ambulance" : "অ্যাম্বুলেন্স যুক্ত করুন"}
            </Link>
          </CardContent>
        </Card>

        {/* 2. Blood Donors & Clubs */}
        <Card className="border border-border/80 bg-gradient-to-b from-rose-500/5 via-card to-card hover:border-rose-500/40 hover:shadow-md transition-all duration-300 rounded-3xl flex flex-col justify-between overflow-hidden">
          <CardContent className="p-5 sm:p-6 space-y-4 flex flex-col justify-between h-full">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="h-12 w-12 rounded-2xl bg-rose-500/10 text-rose-600 flex items-center justify-center shadow-2xs">
                  <Heart className="h-6 w-6 fill-rose-500/20" />
                </div>
                <Badge variant="outline" className="text-2xs font-bold text-rose-600 border-rose-500/30">
                  {isEn ? "Blood Donor / Blood Bank" : "রক্তদাতা / ব্লাড ব্যাংক"}
                </Badge>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-heading text-lg sm:text-xl font-bold text-secondary dark:text-white">
                  {isEn ? "Join Blood Donor Network" : "রক্তদাতা নেটওয়ার্কে যোগ দিন"}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {isEn
                    ? "Register your name and blood group to stand beside critical patients during urgent blood needs."
                    : "জরুরি রক্তের প্রয়োজনে মুমূর্ষু রোগীর পাশে দাঁড়াতে রক্তদাতা হিসেবে নাম ও রক্তের গ্রুপ নিবন্ধন করুন।"}
                </p>
              </div>

              <ul className="text-2xs sm:text-xs text-muted-foreground space-y-1.5 pt-1">
                <li className="flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-rose-600 shrink-0" />
                  <span>{isEn ? "Fast Upazila-Based Matching" : "উপজেলা অনুযায়ী দ্রুত কল পাওয়া"}</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-rose-600 shrink-0" />
                  <span>{isEn ? "100% Voluntary & Humanitarian" : "১০০% মানবিক ও সেবামূলক"}</span>
                </li>
              </ul>
            </div>

            <Link
              prefetch={false}
              href={isEn ? "/en/emergency/blood-donors/register" : "/emergency/blood-donors/register"}
              className={cn(
                buttonVariants({ variant: "default" }),
                "w-full bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl mt-2 cursor-pointer shadow-xs"
              )}
            >
              <Heart className="mr-2 h-4 w-4 fill-white" />
              {isEn ? "Register as Blood Donor" : "রক্তদাতা হিসেবে যুক্ত হোন"}
            </Link>
          </CardContent>
        </Card>

        {/* 3. Healthcare Providers & Partners */}
        <Card className="border border-border/80 bg-gradient-to-b from-blue-500/5 via-card to-card hover:border-blue-500/40 hover:shadow-md transition-all duration-300 rounded-3xl flex flex-col justify-between overflow-hidden">
          <CardContent className="p-5 sm:p-6 space-y-4 flex flex-col justify-between h-full">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="h-12 w-12 rounded-2xl bg-blue-500/10 text-blue-600 flex items-center justify-center shadow-2xs">
                  <Building2 className="h-6 w-6" />
                </div>
                <Badge variant="outline" className="text-2xs font-bold text-blue-600 border-blue-500/30">
                  {isEn ? "Hospital / Lab / Pharmacy" : "হাসপাতাল / ল্যাব / ফার্মেসি"}
                </Badge>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-heading text-lg sm:text-xl font-bold text-secondary dark:text-white">
                  {isEn ? "Become an Official Partner" : "অফিসিয়াল পার্টনার হোন"}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {isEn
                    ? "Join Health Club's partner network to offer verified member discounts and priority healthcare services."
                    : "হেলথ ক্লাবের পার্টনার নেটওয়ার্কে যুক্ত হয়ে ক্লাবের মেম্বারদের বিশেষ ছাড় ও সেবা প্রদান করুন।"}
                </p>
              </div>

              <ul className="text-2xs sm:text-xs text-muted-foreground space-y-1.5 pt-1">
                <li className="flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                  <span>{isEn ? "Visibility to Verified Members" : "ভেরিফাইড মেম্বার ও পরিবারগুলোর কাছে প্রচার"}</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                  <span>{isEn ? "Digital QR Card Verification" : "ডিজিটাল কিউআর কার্ড ভেরিফিকেশন"}</span>
                </li>
              </ul>
            </div>

            <Link
              prefetch={false}
              href={isEn ? "/en/become-partner" : "/become-partner"}
              className={cn(
                buttonVariants({ variant: "secondary" }),
                "w-full bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl mt-2 cursor-pointer shadow-md"
              )}
            >
              <span>{isEn ? "Partner Application Form" : "পার্টনার আবেদন ফরম"}</span>
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Support & Direct Inquiries Bar */}
      <div className="p-4 sm:p-5 rounded-2xl bg-muted/60 border border-border/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left mx-4">
        <div className="space-y-0.5">
          <p className="text-xs sm:text-sm font-bold text-secondary dark:text-white">
            {isEn ? "Need any other help or information?" : "অন্য কোনো সহায়তা বা তথ্য প্রয়োজন?"}
          </p>
          <p className="text-2xs sm:text-xs text-muted-foreground">
            {isEn
              ? "Speak directly with our emergency coordination team."
              : "আমাদের জরুরি সমন্বয়ক টিমের সাথে সরাসরি কথা বলতে পারেন।"}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2.5">
          <Link
            prefetch={false}
            href="/emergency/ambulances/register"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary/10 hover:bg-primary/20 text-emerald-800 dark:text-emerald-300 border border-primary/30 text-xs font-bold transition-colors cursor-pointer"
          >
            <Truck className="h-3.5 w-3.5 text-primary" />
            <span>{isEn ? "Register Ambulance (Free)" : "অ্যাম্বুলেন্স নিবন্ধন (ফ্রি)"}</span>
          </Link>
          <Link
            prefetch={false}
            href={isEn ? "/en/emergency/blood-donors/register" : "/emergency/blood-donors/register"}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-800 dark:text-rose-300 border border-rose-500/30 text-xs font-bold transition-colors cursor-pointer"
          >
            <Heart className="h-3.5 w-3.5 text-rose-600" />
            <span>{isEn ? "Register Donor (Free)" : "রক্তদাতা নিবন্ধন (ফ্রি)"}</span>
          </Link>
          <Link
            prefetch={false}
            href="/doctor-registration"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary/10 hover:bg-primary/20 text-emerald-800 dark:text-emerald-300 border border-primary/30 text-xs font-bold transition-colors cursor-pointer"
          >
            <Stethoscope className="h-3.5 w-3.5 text-primary" />
            <span>{isEn ? "Doctor Chamber Listing (Free)" : "ডাক্তার চেম্বার নিবন্ধন (ফ্রি)"}</span>
          </Link>
          <a
            href={`tel:${hotlineTel}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-card border border-border text-xs font-bold text-primary hover:bg-primary/10 transition-colors"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            <span>{hotlineDisplay}</span>
          </a>
          <Link
            prefetch={false}
            href={isEn ? "/en/contact" : "/contact"}
            className={buttonVariants({
              variant: "ghost",
              size: "sm",
              className: "text-xs font-semibold rounded-xl",
            })}
          >
            {isEn ? "Contact Page" : "যোগাযোগ পেইজ"}
          </Link>
        </div>
      </div>

      {/* Modals */}
      <BloodDonorRegisterDialog open={isDonorModalOpen} onOpenChange={setIsDonorModalOpen} />
      <AmbulanceRegisterDialog open={isAmbulanceModalOpen} onOpenChange={setIsAmbulanceModalOpen} />
    </section>
  );
}

