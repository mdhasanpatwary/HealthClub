import type { Metadata } from "next";
import {
  HeartPulse,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  PhoneCall,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { InlineLanguageLink } from "@/components/seo/InlineLanguageLink";
import { EmergencyTabsNav } from "@/app/(bn)/emergency/components/EmergencyTabsNav";
import { EmergencyHotlineQuickBar } from "@/app/(bn)/emergency/first-aid/components/EmergencyHotlineQuickBar";
import { FirstAidActionTable } from "@/app/(bn)/emergency/first-aid/components/FirstAidActionTable";
import { FirstAidNavigator } from "@/app/(bn)/emergency/first-aid/components/FirstAidNavigator";
import { FirstAidDoctorReviewerCard } from "@/app/(bn)/emergency/first-aid/components/FirstAidDoctorReviewerCard";
import { FirstAidHowItWorks } from "@/app/(bn)/emergency/components/FirstAidHowItWorks";
import EmergencyFAQ, { FAQItem } from "@/components/emergency/EmergencyFAQ";
import CommunityNetworkCTA from "@/components/common/CommunityNetworkCTA";
import { FIRST_AID_PROTOCOLS } from "@/data/firstAidData";
import { getCachedContactSettings } from "@/app/actions/systemSettingsActions";
import {
  EN_FIRST_AID_HUB_FAQS,
  getEnFirstAidHubMetadata,
  generateEnFirstAidHubJsonLd,
} from "@/lib/seo/enFirstAidSeo";

export const dynamic = "force-static";
export const revalidate = false;

export const metadata: Metadata = getEnFirstAidHubMetadata();

export default async function EnglishFirstAidHubPage() {
  const contactSettings = await getCachedContactSettings();
  const protocols = FIRST_AID_PROTOCOLS;
  const jsonLd = generateEnFirstAidHubJsonLd(protocols);

  const faqItems: FAQItem[] = EN_FIRST_AID_HUB_FAQS.map((f) => ({
    question: f.qEn,
    answer: f.aEn,
  }));

  return (
    <div className="min-h-screen bg-background text-foreground">
      <JsonLd data={jsonLd} />

      {/* Hero Header Section (matches BN layout) */}
      <header className="relative overflow-hidden border-b border-border/40 bg-linear-to-b from-rose-500/5 via-background to-background py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/en" },
                { label: "Emergency", href: "/en/emergency" },
                { label: "First Aid" },
              ]}
            />
            <InlineLanguageLink href="/emergency/first-aid" targetLocale="bn" />
          </div>

          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-400 text-xs font-bold border border-rose-500/20 shadow-2xs">
              <HeartPulse className="h-3.5 w-3.5 animate-pulse text-rose-600" />
              <span>Life-Safety &amp; Clinical Trauma Protocols</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground font-heading">
              Emergency First-Aid &amp; Trauma Protocols in{" "}
              <span className="text-rose-600 dark:text-rose-500">Feni</span>
            </h1>

            <p
              id="en-first-aid-summary"
              className="mx-auto max-w-3xl text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed"
            >
              Evidence-based first-aid instructions for the critical first 3 minutes—covering snakebite antivenom care, thermal burns, drowning CPR, poisoning, animal bites, and electric shock, with 24/7 referral to 250-Bed Feni General Hospital.
            </p>

            {/* Trust Metrics / Direct Feature Badges */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs font-semibold text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
                <Stethoscope className="h-3.5 w-3.5 text-primary" />
                BMDC Clinical Panel Verified
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
                <ShieldAlert className="h-3.5 w-3.5 text-rose-600" />
                WHO &amp; DGHS Guidelines
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
                <PhoneCall className="h-3.5 w-3.5 text-amber-600" />
                Feni Sadar Hospital Direct Hotline
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-card border border-border/70 shadow-2xs">
                <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                Quick Action Summary
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area (matches BN layout) */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-10 sm:space-y-12">
        <EmergencyTabsNav activeTab="first-aid" locale="en" />

        <EmergencyHotlineQuickBar locale="en" />

        <FirstAidActionTable protocols={protocols} locale="en" />

        <FirstAidNavigator initialProtocols={protocols} locale="en" />

        <FirstAidDoctorReviewerCard locale="en" />

        <FirstAidHowItWorks locale="en" />

        <EmergencyFAQ
          hotline={contactSettings.hotline}
          items={faqItems}
          title="Emergency First-Aid & Poisoning Protocol FAQs"
          subtitle="Answers on snakebite care, burns, drowning CPR, chemical poisoning, and rabies vaccination in Feni."
          badgeText="First-Aid FAQ"
          locale="en"
        />

        <CommunityNetworkCTA hotline={contactSettings.hotline} locale="en" />
      </div>
    </div>
  );
}
