"use client";

import { useState } from "react";
import {
  Calendar,
  Clock,
  Building2,
  CheckCircle2,
  ArrowLeft,
  User,
  Phone,
  CreditCard,
  Sparkles,
  ShieldCheck,
  MessageCircle,
  SendHorizontal,
} from "lucide-react";
import type { AppointmentDoctorItem } from "@/dal/doctorQueries";
import { useCallRouting } from "@/context/CallRoutingContext";
import { DEFAULT_OFFICIAL_WHATSAPP } from "@/lib/callRouting";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/ui/SocialBrandIcons";
import { openDoctorSerialWhatsApp } from "@/lib/utils/whatsappHelper";
import { Badge } from "@/components/ui/badge";

interface AppointmentStepConfirmProps {
  doctor: AppointmentDoctorItem;
  onBackToDoctorList: () => void;
}

export function AppointmentStepConfirm({
  doctor,
  onBackToDoctorList,
}: AppointmentStepConfirmProps) {
  const { whatsapp } = useCallRouting();
  const officialWhatsApp = whatsapp || DEFAULT_OFFICIAL_WHATSAPP || "01886763849";

  // Form State
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [customNote, setCustomNote] = useState("");
  const [includeDiscount, setIncludeDiscount] = useState(true);

  // Geographic scope: Health Club partner contracts are strictly in Feni Sadar
  const isPartnerChamber = Boolean(
    doctor.partnerId &&
      (!doctor.upazila || doctor.upazila === "feni-sadar")
  );

  // Structured notes including patient details
  const detailsArray = [
    patientName ? `রোগীর নাম: ${patientName}` : "",
    patientPhone ? `মোবাইল নম্বর: ${patientPhone}` : "",
    preferredDate ? `কাঙ্ক্ষিত তারিখ: ${preferredDate}` : "",
    customNote ? `সমস্যা বা লক্ষণ: ${customNote}` : "",
  ].filter(Boolean);

  // WhatsApp concierge options directed to Health Club Official WhatsApp
  const conciergeOptions = {
    doctorName: doctor.name,
    doctorNameEn: doctor.nameEn,
    specialty: doctor.specialty,
    chamberName: doctor.chamberName,
    chamberAddress: doctor.chamberAddress,
    visitingDays: doctor.visitingDays,
    visitingHours: doctor.visitingHours,
    consultationFee: doctor.consultationFee,
    isPartnerChamber,
    includeMemberDiscount: includeDiscount,
    customNote: detailsArray.length > 0 ? detailsArray.join(" | ") : undefined,
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    trackEvent("doctor_serial_click", {
      doctor_id: doctor.id,
      doctor_name: doctor.name,
      specialty: doctor.specialty,
      hospital: doctor.chamberName,
      phone: officialWhatsApp,
      channel: "whatsapp",
      source_component: "DoctorAppointmentWizard:form_submit",
    });
    openDoctorSerialWhatsApp(conciergeOptions, officialWhatsApp);
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* 1. Selected Doctor Information Card */}
      <div className="rounded-3xl border-2 border-primary/30 bg-card p-5 sm:p-6 shadow-sm relative overflow-hidden space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-border/60">
          <div>
            <span className="text-[11px] font-bold text-primary block leading-none">
              ধাপ ০৩: সিরিয়াল ও বুকিং কনফার্মেশন
            </span>
            <h2 className="font-heading font-extrabold text-lg sm:text-xl text-foreground">
              {doctor.name}
            </h2>
            <p className="text-xs font-bold text-primary mt-0.5">
              {doctor.specialty}
            </p>
          </div>

          <button
            type="button"
            onClick={onBackToDoctorList}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-muted/60 hover:bg-muted text-foreground border border-border text-xs font-bold transition-all cursor-pointer self-start sm:self-auto"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>ডাক্তার পরিবর্তন করুন</span>
          </button>
        </div>

        {/* Doctor Chamber & Fee Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-muted/40 border border-border/50 text-foreground font-medium">
            <Building2 className="h-4 w-4 text-primary shrink-0" />
            <span className="truncate">
              {doctor.chamberName}
              {doctor.roomNo ? ` (${doctor.roomNo})` : ""}
            </span>
          </div>
          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-muted/40 border border-border/50 text-foreground font-medium">
            <Calendar className="h-4 w-4 text-primary shrink-0" />
            <span className="truncate">{doctor.visitingDays || "নিয়মিত চেম্বার"}</span>
          </div>
          <div className="flex items-center gap-2 p-2.5 rounded-xl bg-muted/40 border border-border/50 text-foreground font-medium">
            <Clock className="h-4 w-4 text-primary shrink-0" />
            <span className="truncate">{doctor.visitingHours || "চেম্বার সময়সূচী"}</span>
          </div>
        </div>

        {doctor.consultationFee && (
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs">
            <span className="text-amber-900 dark:text-amber-300 font-semibold flex items-center gap-1.5">
              <CreditCard className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
              <span>পরামর্শ ফি (Consultation Fee):</span>
            </span>
            <span className="font-heading font-extrabold text-amber-800 dark:text-amber-200">
              {doctor.consultationFee}
            </span>
          </div>
        )}
      </div>

      {/* 2. Unified Patient Form with In-Card WhatsApp Submit Button */}
      <form
        onSubmit={handleFormSubmit}
        className="rounded-3xl border-2 border-emerald-500/40 bg-card p-5 sm:p-7 shadow-md relative overflow-hidden space-y-6"
      >
        {/* Form Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 pb-4 border-b border-border/70">
          <div>
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-primary" />
              <h3 className="font-heading font-extrabold text-base sm:text-lg text-foreground">
                রোগীর বিবরণ ও সিরিয়াল ফর্ম
              </h3>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              নিচের তথ্যগুলো পূরণ করে সরাসরি আমাদের অফিসিয়াল হোয়াটসঅ্যাপে সাবমিট করুন
            </p>
          </div>

          <Badge className="bg-emerald-600/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/30 text-xs font-bold py-1 px-3 rounded-full self-start sm:self-auto gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>অফিসিয়াল হোয়াটসঅ্যাপ: {officialWhatsApp}</span>
          </Badge>
        </div>

        {/* Input Fields Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground flex items-center gap-1">
              <User className="h-3.5 w-3.5 text-primary" />
              <span>রোগীর নাম:</span>
            </label>
            <input
              type="text"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              placeholder="উদাঃ মোঃ রহিম"
              className="w-full px-3.5 py-2.5 rounded-xl bg-background border border-border text-sm placeholder:text-muted-foreground focus:outline-hidden focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground flex items-center gap-1">
              <Phone className="h-3.5 w-3.5 text-primary" />
              <span>মোবাইল নম্বর:</span>
            </label>
            <input
              type="tel"
              value={patientPhone}
              onChange={(e) => setPatientPhone(e.target.value)}
              placeholder="উদাঃ 018XXXXXXXX"
              className="w-full px-3.5 py-2.5 rounded-xl bg-background border border-border text-sm placeholder:text-muted-foreground focus:outline-hidden focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-primary" />
              <span>যে তারিখে দেখাতে চান:</span>
            </label>
            <input
              type="text"
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              placeholder="উদাঃ আগামী শুক্রবার / ১০ মার্চ"
              className="w-full px-3.5 py-2.5 rounded-xl bg-background border border-border text-sm placeholder:text-muted-foreground focus:outline-hidden focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-foreground flex items-center gap-1">
              <MessageCircle className="h-3.5 w-3.5 text-primary" />
              <span>প্রধান সমস্যা বা লক্ষণ (ঐচ্ছিক):</span>
            </label>
            <input
              type="text"
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder="উদাঃ ২ দিন ধরে তীব্র বুকে ব্যথা"
              className="w-full px-3.5 py-2.5 rounded-xl bg-background border border-border text-sm placeholder:text-muted-foreground focus:outline-hidden focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition-all"
            />
          </div>
        </div>

        {/* Toggle for Member Discount Inquiry */}
        <label className="flex items-start gap-2.5 p-3 rounded-2xl bg-muted/40 border border-emerald-500/20 cursor-pointer select-none text-xs text-foreground/90">
          <input
            type="checkbox"
            checked={includeDiscount}
            onChange={(e) => setIncludeDiscount(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded text-emerald-600 focus:ring-emerald-500 border-border cursor-pointer"
          />
          <span className="leading-snug">
            সিরিয়াল রিকোয়েস্টে <strong className="text-emerald-700 dark:text-emerald-400 font-bold">১০-৩০% মেম্বার ছাড়</strong> সুবিধার তথ্য অন্তর্ভুক্ত রাখুন
          </span>
        </label>

        {/* Clear & Indisputable Submit Area Inside the Form */}
        <div className="pt-3 border-t border-border/70 space-y-3">
          <button
            type="submit"
            className="flex items-center justify-center gap-3 w-full py-4 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white font-heading font-extrabold text-base sm:text-lg shadow-xl shadow-emerald-600/30 transition-all cursor-pointer group ring-4 ring-emerald-500/20"
          >
            <WhatsAppIcon className="h-6 w-6 shrink-0 transition-transform group-hover:scale-110" />
            <span>ফর্ম সাবমিট করুন ও হোয়াটসঅ্যাপে সিরিয়াল নিন</span>
            <SendHorizontal className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
          </button>

          <p className="text-xs text-center text-muted-foreground leading-relaxed">
            * বাটনে ক্লিক করলে আপনার উপরের পূরণকৃত তথ্য ও ডাক্তারের চেম্বার শিডিউলসহ একটি স্বয়ংক্রিয় মেসেজ সরাসরি হেলথ ক্লাবের অফিসিয়াল হোয়াটসঅ্যাপে (<strong className="text-foreground">{officialWhatsApp}</strong>) চলে যাবে।
          </p>

          {/* Trust Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 text-[11px] sm:text-xs text-muted-foreground">
            <div className="flex items-center justify-center sm:justify-start gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>১০০% ফ্রি সিরিয়াল সাপোর্ট</span>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>হেলথ ক্লাব টিম পরিচালিত</span>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-1.5">
              <Sparkles className="h-4 w-4 text-amber-500 shrink-0" />
              <span>১০-৩০% পার্টনার টেস্ট ছাড়</span>
            </div>
          </div>
        </div>
      </form>

      {/* Trust & Policy Reassurance Footnote */}
      <div className="p-4 rounded-2xl bg-muted/30 border border-border/60 text-[11px] text-muted-foreground leading-relaxed space-y-1">
        <p className="font-semibold text-foreground">
          🛡️ হেলথ ক্লাব স্বচ্ছতা ও সেবা পলিসি:
        </p>
        <p>
          ১. হেলথ ক্লাবের মাধ্যমে ডাক্তার সিরিয়াল ও কনসিয়ার্জ সহায়তা সাধারণ রোগী ও মেম্বার সবার জন্য সম্পূর্ণ ফ্রি। কোনো অতিরিক্ত ফি বা কমিশন নেওয়া হয় না।
        </p>
        <p>
          ২. প্রেসক্রিপশন অনুযায়ী প্যাথলজি ও ডায়াগনস্টিক টেস্টের ১০-৩০% মেম্বার ছাড় শুধুমাত্র ফেনী সদরের ভেরিফাইড পার্টনার হাসপাতাল ও ডায়াগনস্টিক সেন্টারে প্রযোজ্য।
        </p>
      </div>
    </div>
  );
}
