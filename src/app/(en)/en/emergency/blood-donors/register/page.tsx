import type { Metadata } from "next";
import Link from "next/link";
import {
  Heart,
  ShieldCheck,
  CheckCircle,
  Sparkles,
  HelpCircle,
  FileCheck2,
  ArrowRight,
  Droplets,
  Scale,
  Calendar,
  Activity,
  PhoneCall,
  HeartHandshake,
  AlertCircle,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import BloodDonorRegistrationForm from "@/app/(bn)/emergency/blood-donors/register/BloodDonorRegistrationForm";
import { WhatsAppIcon } from "@/components/ui/SocialBrandIcons";
import {
  SITE_URL,
  SITE_LOCALE_CONFIG,
  DEFAULT_OG_IMAGES,
  DEFAULT_TWITTER_IMAGES,
} from "@/lib/siteConfig";
import { buildCanonicalAlternates } from "@/lib/seo/openGraphHelper";
import { getCachedContactSettings } from "@/app/actions/systemSettingsActions";
import { getWhatsAppUniversalUrl } from "@/lib/whatsapp";
import { toAsciiDigits } from "@/lib/seo/bilingualProfileHelper";
import {
  buildEnBloodDonorRegisterJsonLd,
  EN_BLOOD_DONOR_REGISTER_FAQS,
} from "@/app/(bn)/emergency/blood-donors/register/bloodDonorRegisterSeo";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG

const PAGE_URL = `${SITE_URL}/en/emergency/blood-donors/register`;
const BN_URL = `${SITE_URL}/emergency/blood-donors/register`;

export async function generateMetadata(): Promise<Metadata> {
  const title = "Voluntary Blood Donor Registration | Feni Blood Donor Network";
  const description =
    "100% free voluntary blood donor registration portal for Feni Sadar and all 6 upazilas of Feni. Add your blood group (A+, B+, AB+, O+) and contact number to help save lives.";

  return {
    title,
    description,
    alternates: buildCanonicalAlternates(PAGE_URL, {
      bnUrl: BN_URL,
      enUrl: PAGE_URL,
    }),
    keywords: [
      "blood donor registration feni",
      "feni blood bank registration",
      "feni blood donor sign up",
      "voluntary blood donor feni",
      "o negative blood donor feni",
      "health club blood donor join",
    ],
    openGraph: {
      title,
      description,
      url: PAGE_URL,
      siteName: "Health Club",
      type: "website",
      locale: SITE_LOCALE_CONFIG.en.ogLocale,
      alternateLocale: [SITE_LOCALE_CONFIG.bn.ogLocale],
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: DEFAULT_TWITTER_IMAGES,
    },
  };
}

export default async function EnglishBloodDonorRegistrationPage() {
  const contact = await getCachedContactSettings();
  const whatsappNumber = contact.whatsapp || "01886763849";
  const whatsappUrl = getWhatsAppUniversalUrl(
    whatsappNumber,
    "Hello, I am a blood donor from Feni and would like to register my name and blood group in the Health Club voluntary blood donor directory."
  );
  const jsonLdData = buildEnBloodDonorRegisterJsonLd(PAGE_URL);
  const hotlineDisplay = toAsciiDigits(contact.hotline || "01886763849");

  return (
    <div className="bg-background min-h-screen py-8 sm:py-14">
      <JsonLd data={jsonLdData} />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-14">
        {/* Breadcrumb Navigation + Language Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
            <ol className="flex items-center gap-1.5 flex-wrap">
              <li>
                <Link prefetch={false} href="/en" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link prefetch={false} href="/en/emergency" className="hover:text-primary transition-colors">
                  Emergency
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link prefetch={false} href="/en/emergency/blood-donors" className="hover:text-rose-600 transition-colors">
                  Blood Donors
                </Link>
              </li>
              <li>/</li>
              <li className="text-foreground font-semibold">Donor Registration</li>
            </ol>
          </nav>

          <InlineLanguageLink href="/emergency/blood-donors/register" targetLocale="bn" />
        </div>

        {/* Hero Section */}
        <div className="text-center space-y-3 sm:space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/20 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5" />
            <span>100% Free Humanitarian Service for Feni Blood Donors</span>
          </div>

          <h1 className="font-heading text-2xl sm:text-4xl md:text-5xl font-bold text-secondary dark:text-white tracking-tight">
            Join the Health Club Voluntary Blood Donor Network
          </h1>

          <p className="text-xs sm:text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            A single bag of blood can save a critical patient&apos;s life. Healthy volunteers from Feni Sadar and all 6 upazilas can register for free and become part of this life-saving initiative.
          </p>
        </div>

        {/* Direct Answer Capsule (GEO Bottom Line Up Front) */}
        <div
          id="blood-donor-register-bluf"
          className="p-4 sm:p-5 rounded-2xl bg-rose-500/5 border border-rose-500/20 max-w-3xl mx-auto"
        >
          <p id="blood-donor-register-summary" className="text-xs sm:text-sm text-foreground/90 leading-relaxed text-center font-medium">
            <strong>Direct Answer (BLUF):</strong> Any healthy adult aged 18 to 60 years (weighing at least 50 kg with normal blood pressure and hemoglobin) can register their name and blood group (<strong>A+, B+, O+, AB+</strong>, etc.) for free in the Health Club Blood Donor Directory. Submissions via the online form or WhatsApp are verified and published within 24 hours to support emergency patients in Feni.
          </p>
        </div>

        {/* 3 Value Proposition Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-card border border-border/80 shadow-2xs space-y-2">
            <div className="h-10 w-10 rounded-xl bg-rose-500/10 text-rose-600 flex items-center justify-center">
              <CheckCircle className="h-5 w-5" />
            </div>
            <h2 className="text-sm sm:text-base font-bold text-foreground">
              100% Free Humanitarian Service
            </h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              No registration fees or commercial charges are ever collected. This is a strictly voluntary public service.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-card border border-border/80 shadow-2xs space-y-2">
            <div className="h-10 w-10 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h2 className="text-sm sm:text-base font-bold text-foreground">
              Safe &amp; Verified Database
            </h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Your contact number is used solely for urgent life-saving blood requests by patients&apos; families and hospitals.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-card border border-border/80 shadow-2xs space-y-2">
            <div className="h-10 w-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center">
              <PhoneCall className="h-5 w-5" />
            </div>
            <h2 className="text-sm sm:text-base font-bold text-foreground">
              Direct Calls by Upazila
            </h2>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Zero middlemen or brokers. When an emergency arises at any hospital in Feni, patients&apos; relatives contact you directly.
            </p>
          </div>
        </div>

        {/* Alternative Fast-Track Option: WhatsApp Submission */}
        <div className="p-6 rounded-3xl bg-linear-to-r from-rose-500/10 via-rose-500/5 to-transparent border border-rose-500/20 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="space-y-1.5 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 text-rose-700 dark:text-rose-400 font-bold text-xs">
              <FileCheck2 className="h-4 w-4" />
              <span>Quick Alternative</span>
            </div>
            <h3 className="font-heading text-base sm:text-lg font-bold text-secondary dark:text-white">
              Short on time? Send your Blood Group &amp; Number on WhatsApp!
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
              Send a quick message with your name, blood group, and current upazila to our official WhatsApp desk. Our coordinator team will add you to the system.
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer"
          >
            <WhatsAppIcon className="h-4 w-4 fill-white" />
            <span>Message on WhatsApp</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        {/* Medical Eligibility Checklist */}
        <div className="space-y-4 max-w-4xl mx-auto">
          <div className="text-center space-y-1.5">
            <h2 className="font-heading text-lg sm:text-2xl font-bold text-secondary dark:text-white">
              Medical Eligibility &amp; Health Criteria for Blood Donation
            </h2>
            <p className="text-xs text-muted-foreground">
              Following clinical guidelines ensures the safety of both the blood donor and the recipient
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-left">
            <div className="p-4 rounded-2xl bg-card border border-border/80 space-y-1.5">
              <div className="flex items-center gap-2 text-rose-600 font-bold text-xs sm:text-sm">
                <Calendar className="h-4 w-4" />
                <span>Age: 18 to 60 Years</span>
              </div>
              <p className="text-2xs sm:text-xs text-muted-foreground leading-relaxed">
                Any healthy adult man or woman aged 18 or older can safely donate blood.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-card border border-border/80 space-y-1.5">
              <div className="flex items-center gap-2 text-blue-600 font-bold text-xs sm:text-sm">
                <Scale className="h-4 w-4" />
                <span>Weight: Minimum 50 kg</span>
              </div>
              <p className="text-2xs sm:text-xs text-muted-foreground leading-relaxed">
                Donor body weight should be at least 50 kg (45-50 kg is acceptable for women).
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-card border border-border/80 space-y-1.5">
              <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs sm:text-sm">
                <Droplets className="h-4 w-4" />
                <span>Interval: 3-4 Months</span>
              </div>
              <p className="text-2xs sm:text-xs text-muted-foreground leading-relaxed">
                Men can safely donate every 3 months (90 days) and women every 4 months (120 days).
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-card border border-border/80 space-y-1.5">
              <div className="flex items-center gap-2 text-purple-600 font-bold text-xs sm:text-sm">
                <Activity className="h-4 w-4" />
                <span>Normal Hemoglobin &amp; BP</span>
              </div>
              <p className="text-2xs sm:text-xs text-muted-foreground leading-relaxed">
                Hemoglobin must be at least 12.0 g/dL with normal blood pressure and pulse rate.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-card border border-border/80 space-y-1.5">
              <div className="flex items-center gap-2 text-amber-600 font-bold text-xs sm:text-sm">
                <Heart className="h-4 w-4" />
                <span>Free from Infections</span>
              </div>
              <p className="text-2xs sm:text-xs text-muted-foreground leading-relaxed">
                Donors must be free from Hepatitis B/C, HIV, malaria, or infectious jaundice.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-card border border-border/80 space-y-1.5">
              <div className="flex items-center gap-2 text-rose-500 font-bold text-xs sm:text-sm">
                <AlertCircle className="h-4 w-4" />
                <span>Temporary Deferrals</span>
              </div>
              <p className="text-2xs sm:text-xs text-muted-foreground leading-relaxed">
                Wait until full recovery if you had major surgery, typhoid, or malaria in the past 6 months.
              </p>
            </div>
          </div>
        </div>

        {/* 3 Step Timeline */}
        <div className="space-y-4 max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-lg sm:text-2xl font-bold text-secondary dark:text-white">
            How Your Name Is Added to the Donor Directory
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
            <div className="p-4 rounded-2xl bg-muted/40 border border-border/60 space-y-1">
              <span className="text-xs font-bold text-rose-600 font-mono">Step 1</span>
              <h3 className="text-xs sm:text-sm font-bold text-foreground">Submit Details</h3>
              <p className="text-2xs sm:text-xs text-muted-foreground">
                Enter your name, blood group, mobile number, and current upazila in the form below.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-muted/40 border border-border/60 space-y-1">
              <span className="text-xs font-bold text-rose-600 font-mono">Step 2</span>
              <h3 className="text-xs sm:text-sm font-bold text-foreground">Quick Verification</h3>
              <p className="text-2xs sm:text-xs text-muted-foreground">
                Our volunteer coordinator team will call to verify your blood group and contact details.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-muted/40 border border-border/60 space-y-1">
              <span className="text-xs font-bold text-rose-600 font-mono">Step 3</span>
              <h3 className="text-xs sm:text-sm font-bold text-foreground">Published in Directory</h3>
              <p className="text-2xs sm:text-xs text-muted-foreground">
                Within 24 hours, your donor listing goes live in the Health Club Blood Donor Portal.
              </p>
            </div>
          </div>
        </div>

        {/* Main Registration Form */}
        <div className="max-w-3xl mx-auto">
          <BloodDonorRegistrationForm locale="en" />
        </div>

        {/* Strict Donor Privacy & Security Disclosure */}
        <div className="p-6 rounded-3xl bg-linear-to-r from-rose-500/10 via-card to-background border border-rose-500/20 max-w-3xl mx-auto space-y-3">
          <div className="flex items-center gap-2.5 text-rose-600 font-bold text-sm sm:text-base">
            <HeartHandshake className="h-5 w-5" />
            <span>Donor Privacy &amp; Security Commitment</span>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Health Club strictly protects donors&apos; personal information. Your mobile number is stored solely for urgent life-saving blood requests by patients&apos; relatives and hospital authorities. Donor numbers are never shared for commercial promotion, spam, or unauthorized purposes, and you can deactivate your profile anytime.
          </p>
        </div>

        {/* AEO FAQ Section */}
        <div id="blood-donor-reg-faq" className="space-y-4 max-w-3xl mx-auto pt-6 border-t border-border/80">
          <div className="text-center space-y-1.5">
            <h2 className="font-heading text-lg sm:text-2xl font-bold text-secondary dark:text-white">
              Frequently Asked Questions (FAQs)
            </h2>
            <p className="text-xs text-muted-foreground">
              Essential information about voluntary blood donation and the Health Club donor network
            </p>
          </div>

          <div className="space-y-3 pt-2">
            {EN_BLOOD_DONOR_REGISTER_FAQS.map((faq, idx) => (
              <div key={idx} className="p-4 sm:p-5 rounded-2xl bg-card border border-border/80 space-y-1.5">
                <h3 className="text-xs sm:text-sm font-bold text-foreground">
                  Q: {faq.question}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  A: {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Assistance Help Box */}
        <div className="p-5 rounded-2xl bg-muted/40 border border-border/80 text-center space-y-2 max-w-xl mx-auto">
          <HelpCircle className="h-6 w-6 text-rose-600 mx-auto" />
          <h3 className="text-xs sm:text-sm font-bold text-foreground">
            Need Help with Your Registration?
          </h3>
          <p className="text-xs text-muted-foreground">
            Call our emergency coordinator team directly:{" "}
            <a href={`tel:${contact.hotline || "01886763849"}`} className="font-bold text-rose-600 hover:underline">
              {hotlineDisplay}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
