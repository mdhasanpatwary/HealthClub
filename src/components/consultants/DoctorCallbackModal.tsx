"use client";

import { useState } from "react";
import { PhoneCall, User, Phone, Calendar, CheckCircle2, ShieldCheck, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { addDoctorSerialLeadAction } from "@/app/actions/contactActions";
import { trackEvent } from "@/lib/analytics";

interface DoctorCallbackModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  doctorName: string;
  specialty?: string;
  chamberName?: string;
  doctorId?: string;
}

export function DoctorCallbackModal({
  isOpen,
  onOpenChange,
  doctorName,
  specialty,
  chamberName,
  doctorId,
}: DoctorCallbackModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      toast.error("আপনার নাম এবং মোবাইল নম্বর প্রদান করুন।");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await addDoctorSerialLeadAction({
        name: name.trim(),
        phone: phone.trim(),
        doctorName,
        specialty,
        chamberName,
        doctorId,
        preferredDate: preferredDate.trim() || undefined,
      });

      if (res.success) {
        setIsSuccess(true);
        toast.success("আপনার সিরিয়াল কল-ব্যাক অনুরোধ সফলভাবে জমা হয়েছে!");
        trackEvent("doctor_serial_click", {
          doctor_id: doctorId || "unknown",
          doctor_name: doctorName,
          specialty,
          hospital: chamberName,
          phone: "callback_lead_form",
          channel: "callback",
          source_component: "DoctorCallbackModal",
        });
      } else {
        toast.error(res.error || "অনুরোধ পাঠানো সম্ভব হয়নি।");
      }
    } catch {
      toast.error("সার্ভার ত্রুটি। সরাসরি হটলাইনে কল করুন।");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    onOpenChange(false);
    if (isSuccess) {
      setTimeout(() => {
        setIsSuccess(false);
        setName("");
        setPhone("");
        setPreferredDate("");
      }, 300);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="w-[calc(100%-2rem)] max-w-md p-5 sm:p-6 rounded-3xl border border-border bg-background dark:bg-slate-900 shadow-2xl">
        <DialogHeader className="text-left space-y-1.5">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <PhoneCall className="h-4 w-4" />
            </div>
            <DialogTitle className="font-heading text-lg font-bold text-foreground">
              সিরিয়ালে সহায়তা পেতে কল ব্যাক নিন
            </DialogTitle>
          </div>
          <DialogDescription className="text-xs text-muted-foreground leading-relaxed">
            ফোন ব্যস্ত পেলে বা সিরিয়াল নিয়ে প্রশ্ন থাকলে তথ্য দিন। হেলথ ক্লাব প্রতিনিধি দ্রুত কল করে সাহায্য করবেন।
          </DialogDescription>
        </DialogHeader>

        {isSuccess ? (
          <div className="py-6 text-center space-y-3">
            <div className="h-12 w-12 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h4 className="font-heading text-base font-bold text-secondary dark:text-white">
              অনুরোধ গ্রহণ করা হয়েছে!
            </h4>
            <p className="text-xs text-muted-foreground max-w-xs mx-auto leading-relaxed">
              <strong>{doctorName}</strong>-এর সিরিয়ালের বিষয়ে আমাদের সাপোর্ট টিম দ্রুত <strong>{phone}</strong> নম্বরে কল করবে।
            </p>
            <div className="pt-2">
              <Button onClick={handleClose} className="w-full rounded-xl cursor-pointer">
                ঠিক আছে
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5 pt-1">
            <div className="p-3 rounded-2xl bg-muted/40 border border-border/60 text-xs space-y-1">
              <div className="flex items-center justify-between font-semibold text-foreground">
                <span className="truncate">{doctorName}</span>
                {specialty && (
                  <span className="text-[10px] text-primary bg-primary/10 px-2 py-0.5 rounded-full shrink-0">
                    {specialty}
                  </span>
                )}
              </div>
              {chamberName && (
                <p className="text-[11px] text-muted-foreground truncate">{chamberName}</p>
              )}
            </div>

            <div className="space-y-1">
              <label htmlFor="lead-name" className="text-xs font-semibold text-secondary dark:text-white flex items-center gap-1.5 cursor-pointer">
                <User className="h-3.5 w-3.5 text-primary" />
                আপনার নাম <span className="text-destructive">*</span>
              </label>
              <Input
                id="lead-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="যেমন: মোঃ করিম হোসেন"
                required
                className="h-10 text-xs rounded-xl border-border bg-background"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="lead-phone" className="text-xs font-semibold text-secondary dark:text-white flex items-center gap-1.5 cursor-pointer">
                <Phone className="h-3.5 w-3.5 text-primary" />
                মোবাইল নম্বর <span className="text-destructive">*</span>
              </label>
              <Input
                id="lead-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="018XXXXXXXX"
                required
                className="h-10 text-xs rounded-xl border-border bg-background font-mono"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="lead-date" className="text-xs font-semibold text-secondary dark:text-white flex items-center gap-1.5 cursor-pointer">
                <Calendar className="h-3.5 w-3.5 text-primary" />
                সম্ভাব্য তারিখ বা দিন <span className="text-[11px] text-muted-foreground font-normal">(ঐচ্ছিক)</span>
              </label>
              <Input
                id="lead-date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                placeholder="যেমন: আগামী শুক্রবার / কাল বিকেলে"
                className="h-10 text-xs rounded-xl border-border bg-background"
              />
            </div>

            <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-[11px] text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>হেলথ ক্লাবের ফ্রি মেম্বার কার্ড থাকলে টেস্ট ও ল্যাবে ১০-৩০% ছাড় নিশ্চিত হবে।</span>
            </div>

            <div className="pt-2 flex items-center gap-2">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 h-10 rounded-xl font-bold text-xs cursor-pointer shadow-xs"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-1.5">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>পাঠানো হচ্ছে...</span>
                  </span>
                ) : (
                  <span>কল ব্যাক অনুরোধ পাঠান</span>
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={handleClose}
                className="h-10 rounded-xl text-xs cursor-pointer"
              >
                বাতিল
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
