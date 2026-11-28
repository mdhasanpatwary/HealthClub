"use client";

import { useState } from "react";
import { Star, Loader2, CheckCircle2, MessageSquarePlus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { submitDoctorReviewAction } from "@/app/actions/doctorReviewActions";
import { toBanglaNums } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

interface DoctorReviewModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  doctorId: string;
  doctorName: string;
  specialty?: string;
  onSuccess?: () => void;
}

export function DoctorReviewModal({
  isOpen,
  onOpenChange,
  doctorId,
  doctorName,
  specialty,
  onSuccess,
}: DoctorReviewModalProps) {
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState<string>("");
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating < 1 || rating > 5) {
      toast.error("অনুগ্রহ করে কমপক্ষে ১টি স্টার রেটিং নির্বাচন করুন।");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitDoctorReviewAction({
        doctorId,
        rating,
        comment: comment.trim() || undefined,
      });

      if (result.success) {
        trackEvent("lead_form_submit", { form_name: "doctor_review", status: "success", entity_id: doctorId, entity_name: doctorName });
        toast.success(result.message);
        onOpenChange(false);
        setComment("");
        if (onSuccess) onSuccess();
      } else {
        const errMsg = result.message || "রিভিউ জমা দিতে সমস্যা হয়েছে।";
        trackEvent("lead_form_submit", { form_name: "doctor_review", status: "error", entity_id: doctorId, entity_name: doctorName });
        trackEvent("form_error", { form_name: "doctor_review", error_message: errMsg });
        toast.error(errMsg);
      }
    } catch {
      trackEvent("lead_form_submit", { form_name: "doctor_review", status: "error", entity_id: doctorId, entity_name: doctorName });
      trackEvent("form_error", { form_name: "doctor_review", error_message: "server_error" });
      toast.error("সার্ভার ত্রুটি। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।");
    } finally {
      setIsSubmitting(false);
    }
  };

  const currentDisplayRating = hoveredStar || rating;

  const ratingDescriptions: Record<number, string> = {
    1: "অসন্তোষজনক অভিজ্ঞতা",
    2: "মোটামুটি সেবা",
    3: "ভালো পরামর্শ",
    4: "খুব ভালো ও আন্তরিক চিকিৎসা",
    5: "অসাধারণ চিকিৎসা ও আদর্শ ব্যবহার",
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md rounded-3xl p-5 sm:p-6 bg-card border-border/80 shadow-xl">
        <DialogHeader className="space-y-1.5 text-left">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <MessageSquarePlus className="h-4 w-4" />
            </div>
            <div>
              <DialogTitle className="font-heading font-bold text-base sm:text-lg text-foreground">
                ডাক্তার রিভিউ ও রেটিং দিন
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground">
                {doctorName} {specialty ? `(${specialty})` : ""}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          {/* Star Rating Picker */}
          <div className="bg-muted/30 dark:bg-muted/15 p-4 rounded-2xl border border-border/60 text-center space-y-2">
            <span className="text-xs font-semibold text-muted-foreground block">
              আপনার চিকিৎসার অভিজ্ঞতা মূল্যায়ন করুন
            </span>

            <div className="flex items-center justify-center gap-1.5 py-1">
              {[1, 2, 3, 4, 5].map((starIndex) => (
                <button
                  key={starIndex}
                  type="button"
                  onClick={() => setRating(starIndex)}
                  onMouseEnter={() => setHoveredStar(starIndex)}
                  onMouseLeave={() => setHoveredStar(null)}
                  className="p-1 rounded-lg hover:scale-115 transition-transform cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                  aria-label={`${toBanglaNums(starIndex)} স্টার`}
                >
                  <Star
                    className={`h-7 w-7 sm:h-8 sm:w-8 transition-colors ${
                      starIndex <= currentDisplayRating
                        ? "fill-amber-400 text-amber-500"
                        : "fill-muted text-muted-foreground/30"
                    }`}
                  />
                </button>
              ))}
            </div>

            <p className="text-xs font-bold text-amber-700 dark:text-amber-400">
              {toBanglaNums(currentDisplayRating)} / ৫ - {ratingDescriptions[currentDisplayRating]}
            </p>
          </div>

          {/* Comment Field */}
          <div className="space-y-1.5">
            <label
              htmlFor="doctor-review-comment"
              className="text-xs font-bold text-foreground block"
            >
              আপনার অভিজ্ঞতা বা পরামর্শ লিখুন (ঐচ্ছিক)
            </label>
            <Textarea
              id="doctor-review-comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="ডাক্তারের পরামর্শ, রোগ নির্ণয়, ব্যবহার ও চেম্বারের সময়ানুবর্তিতা সম্পর্কে আপনার অভিজ্ঞতা লিখুন..."
              rows={4}
              maxLength={1000}
              className="rounded-xl resize-none text-xs sm:text-sm border-border/80 focus-visible:ring-primary/30"
            />
            <div className="flex justify-between items-center text-[10px] text-muted-foreground px-1">
              <span>সঠিক ও গঠনমূলক মন্তব্য অন্যদের সহায়তা করে</span>
              <span>{toBanglaNums(comment.length)}/১০০০</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-2 pt-2 border-t border-border/60">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
              className="rounded-xl text-xs h-9"
            >
              বাতিল
            </Button>
            <Button
              type="submit"
              size="sm"
              disabled={isSubmitting}
              className="rounded-xl text-xs h-9 bg-primary hover:bg-primary-dark text-white font-bold gap-1.5"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>জমা হচ্ছে...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>রিভিউ জমা দিন</span>
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
