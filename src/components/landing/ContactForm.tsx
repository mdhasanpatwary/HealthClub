"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Phone, MapPin, CheckCircle, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { FacebookIcon } from "@/components/ui/SocialBrandIcons";
import { addContactMessageAction } from "@/app/actions/contactActions";
import {
  getPublicContactSettingsAction,
  PublicContactSettings,
} from "@/app/actions/systemSettingsActions";
import {
  contactMessageSchema,
  type ContactMessageInput,
} from "@/lib/validations/contact";
import { toBanglaNums } from "@/lib/utils";
import { toast } from "sonner";
import { getWhatsAppUniversalUrl, handleWhatsAppClick } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

interface ContactFormProps {
  initialSettings?: PublicContactSettings;
  locale?: "bn" | "en";
}

const DEFAULT_CONTACT_SETTINGS: PublicContactSettings = {
  hotline: process.env.NEXT_PUBLIC_HOTLINE_PHONE || "01886763849",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_PHONE || "01886763849",
  email: process.env.NEXT_PUBLIC_OFFICIAL_EMAIL || "healthclubfeni@gmail.com",
  facebookUrl:
    process.env.NEXT_PUBLIC_FACEBOOK_URL ||
    "https://www.facebook.com/profile.php?id=61591616953090",
  youtubeUrl:
    process.env.NEXT_PUBLIC_YOUTUBE_URL ||
    "",
  instagramUrl:
    process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
    "",
  xUrl:
    process.env.NEXT_PUBLIC_X_URL ||
    process.env.NEXT_PUBLIC_TWITTER_URL ||
    "",
  linkedinUrl:
    process.env.NEXT_PUBLIC_LINKEDIN_URL ||
    "",
};

export default function ContactForm({ initialSettings, locale = "bn" }: ContactFormProps) {
  const isEn = locale === "en";
  const [settings, setSettings] = useState<PublicContactSettings>(
    initialSettings || DEFAULT_CONTACT_SETTINGS
  );
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactMessageInput>({
    resolver: zodResolver(contactMessageSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      message: "",
    },
  });

  useEffect(() => {
    if (!initialSettings) {
      getPublicContactSettingsAction().then((s) => setSettings(s));
    }
  }, [initialSettings]);

  const rawHotline = settings.hotline.replace(/[^0-9]/g, "");
  const normalizedHotline = rawHotline.replace(/^(880|88|0)/, "");
  const hotlineTel = `+880${normalizedHotline}`;
  const hotlineDisplay = isEn
    ? `+880 ${normalizedHotline}`
    : toBanglaNums(`+880 ${normalizedHotline}`);

  const rawWhatsapp = settings.whatsapp.replace(/[^0-9]/g, "");
  const normalizedWhatsapp = rawWhatsapp.replace(/^(880|88|0)/, "");
  const whatsappUrl = getWhatsAppUniversalUrl(normalizedWhatsapp);
  const whatsappDisplay = isEn
    ? `+880 ${normalizedWhatsapp}`
    : toBanglaNums(`+880 ${normalizedWhatsapp}`);

  const onSubmit = async (data: ContactMessageInput) => {
    if (typeof window !== "undefined" && !navigator.onLine) {
      toast.error(
        isEn
          ? "No internet connection. Please check your network."
          : "ইন্টারনেট সংযোগ নেই। অনুগ্রহ করে সংযোগ চেক করুন।"
      );
      return;
    }

    try {
      const res = await addContactMessageAction(data);
      if (res.success) {
        trackEvent("lead_form_submit", { form_name: "contact", status: "success", entity_name: data.name.trim() });
        setSubmitted(true);
        reset();
        toast.success(
          isEn
            ? "Your message has been sent successfully!"
            : "আপনার বার্তাটি সফলভাবে পাঠানো হয়েছে!"
        );
      } else {
        const errMsg =
          res.error || (isEn ? "Failed to send message." : "বার্তা পাঠাতে ব্যর্থ হয়েছে।");
        trackEvent("lead_form_submit", { form_name: "contact", status: "error", entity_name: data.name.trim() });
        trackEvent("form_error", { form_name: "contact", error_message: errMsg });
        toast.error(errMsg);
      }
    } catch {
      trackEvent("lead_form_submit", { form_name: "contact", status: "error", entity_name: data.name.trim() });
      trackEvent("form_error", { form_name: "contact", error_message: "server_error" });
      toast.error(
        isEn
          ? "An error occurred. Please try again."
          : "একটি ত্রুটি ঘটেছে। অনুগ্রহ করে আবার চেষ্টা করুন।"
      );
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8 items-stretch max-w-5xl mx-auto">
      {/* Contact Info (2 cols on lg) */}
      <div className="lg:col-span-2 space-y-6 flex flex-col justify-between">
        <div className="space-y-6">
          <div>
            <h2 className="font-heading text-xl font-bold text-secondary dark:text-white">
              {isEn ? "Contact Us Directly" : "সরাসরি যোগাযোগ করুন"}
            </h2>
            <p className="text-sm text-muted-foreground mt-2">
              {isEn
                ? "Our customer care team is ready to assist you with any questions."
                : "আমাদের কাস্টমার কেয়ার প্রতিনিধি যেকোনো তথ্যের জন্য সার্বক্ষণিক প্রস্তুত।"}
            </p>
          </div>

          <div className="space-y-4">
            {/* Hotline Item */}
            <a
              href={`tel:${hotlineTel}`}
              className="flex items-start gap-4 p-4 rounded-xl border border-border bg-card/50 hover:bg-card hover:border-primary/50 transition-colors group cursor-pointer"
            >
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0 group-hover:scale-105 transition-transform">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium">
                  {isEn ? "Hotline Number" : "হটলাইন নম্বর"}
                </p>
                <p className="text-base font-bold text-secondary dark:text-white font-mono">
                  {hotlineDisplay}
                </p>
              </div>
            </a>

            {/* WhatsApp Item */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) =>
                handleWhatsAppClick(e, {
                  phone: normalizedWhatsapp,
                })
              }
              className="flex items-start gap-4 p-4 rounded-xl border border-border bg-card/50 hover:bg-card hover:border-emerald-500/50 transition-colors group cursor-pointer"
            >
              <div className="h-10 w-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0 group-hover:scale-105 transition-transform">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium">
                  {isEn ? "WhatsApp Chat" : "হোয়াটসঅ্যাপ চ্যাট"}
                </p>
                <p className="text-base font-bold text-secondary dark:text-white font-mono">
                  {whatsappDisplay}
                </p>
              </div>
            </a>

            {/* Address Item */}
            <div className="flex items-start gap-4 p-4 rounded-xl border border-border bg-card/50">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium">
                  {isEn ? "Office Address" : "অফিস ঠিকানা"}
                </p>
                <address className="not-italic text-sm font-semibold text-secondary dark:text-white">
                  {isEn
                    ? "Mizan Road, Feni Sadar, Feni - 3900, Bangladesh"
                    : "মিজান রোড, ফেনী সদর, ফেনী - ৩৯০০, বাংলাদেশ"}
                </address>
              </div>
            </div>
          </div>
        </div>

        {/* Social Link Callout */}
        {settings.facebookUrl && (
          <div className="pt-2">
            <a
              href={settings.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm bg-[#1877F2] hover:bg-[#166fe5] text-white transition-all duration-200 shadow-sm hover:shadow hover:-translate-y-0.5 group cursor-pointer"
            >
              <FacebookIcon className="h-4 w-4 fill-white shrink-0 group-hover:scale-110 transition-transform" />
              <span>{isEn ? "Visit Facebook Page" : "ফেসবুক পেজ দেখুন"}</span>
              <span className="transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
            </a>
          </div>
        )}
      </div>

      {/* Form (3 cols on lg) */}
      <Card className="lg:col-span-3 border-border shadow-md">
        <CardContent className="p-6 sm:p-8">
          {submitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="h-14 w-14 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-secondary dark:text-white">
                {isEn ? "Message Sent Successfully!" : "বার্তা সফলভাবে পাঠানো হয়েছে!"}
              </h3>
              <p className="text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
                {isEn
                  ? "We have received your message. Our team will get back to you as soon as possible."
                  : "আমরা আপনার বার্তা পেয়েছি। দ্রুততম সময়ের মধ্যে আমাদের টিম আপনার সাথে যোগাযোগ করবে।"}
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSubmitted(false)}
                className="mt-2"
              >
                {isEn ? "Send Another Message" : "আরেকটি বার্তা পাঠান"}
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <h3 className="font-heading text-lg font-bold text-secondary dark:text-white mb-2">
                {isEn ? "Send Us a Message" : "আমাদের বার্তা পাঠান"}
              </h3>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="text-xs font-semibold text-secondary dark:text-white cursor-pointer"
                >
                  {isEn ? "Your Name" : "আপনার নাম"}
                </label>
                <Input
                  id="contact-name"
                  placeholder={isEn ? "e.g. Md. Abdur Rahman" : "যেমন: মোঃ আব্দুর রহমান"}
                  className="border-border bg-background"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  {...register("name")}
                />
                {errors.name && (
                  <p id="contact-name-error" role="alert" className="text-xs text-destructive">{errors.name.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-phone"
                    className="text-xs font-semibold text-secondary dark:text-white cursor-pointer"
                  >
                    {isEn ? "Mobile Number" : "মোবাইল নম্বর"}
                  </label>
                  <Input
                    id="contact-phone"
                    type="tel"
                    placeholder={isEn ? "e.g. 018XXXXXXXX" : "যেমন: 018XXXXXXXX"}
                    className="border-border bg-background"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                    {...register("phone")}
                  />
                  {errors.phone && (
                    <p id="contact-phone-error" role="alert" className="text-xs text-destructive">{errors.phone.message}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="text-xs font-semibold text-secondary dark:text-white cursor-pointer"
                  >
                    {isEn ? "Email Address" : "ইমেইল অ্যাড্রেস"}
                  </label>
                  <Input
                    id="contact-email"
                    type="email"
                    placeholder={isEn ? "e.g. info@example.com" : "যেমন: info@example.com"}
                    className="border-border bg-background"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    {...register("email")}
                  />
                  {errors.email && (
                    <p id="contact-email-error" role="alert" className="text-xs text-destructive">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-xs font-semibold text-secondary dark:text-white cursor-pointer"
                >
                  {isEn ? "Your Message" : "আপনার বার্তা"}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder={
                    isEn
                      ? "Write your inquiry or feedback in detail..."
                      : "কী বিষয়ে জানতে চান বিস্তারিত লিখুন..."
                  }
                  className="w-full rounded-md border border-border bg-background p-3 text-sm focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  {...register("message")}
                />
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="text-xs text-destructive">{errors.message.message}</p>
                )}
              </div>

              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting
                  ? isEn
                    ? "Sending..."
                    : "পাঠানো হচ্ছে..."
                  : isEn
                    ? "Send Message"
                    : "বার্তা পাঠান"}
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
