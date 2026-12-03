import type { Metadata } from "next";
import Link from "next/link";
import {
  HeartPulse,
  AlertTriangle,
  ArrowRight,
  PhoneCall,
  ShieldCheck,
  Languages,
  HelpCircle,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/badge";
import {
  FIRST_AID_PROTOCOLS,
  FIRST_AID_CATEGORIES,
} from "@/data/firstAidData";
import {
  EN_FIRST_AID_HUB_FAQS,
  getEnFirstAidHubMetadata,
  generateEnFirstAidHubJsonLd,
} from "@/lib/seo/enFirstAidSeo";

export const dynamic = "force-static";
export const revalidate = false; // Pure static SSG

export const metadata: Metadata = getEnFirstAidHubMetadata();

export default function EnglishFirstAidHubPage() {
  const protocols = FIRST_AID_PROTOCOLS;
  const jsonLd = generateEnFirstAidHubJsonLd(protocols);

  return (
    <>
      <JsonLd data={jsonLd} />

      <main className="min-h-screen bg-background py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/en" },
                { label: "Emergency First Aid (EN)" },
              ]}
            />
            <Link
              href="/emergency/first-aid"
              prefetch={false}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border/80 bg-card hover:bg-muted text-xs font-semibold text-foreground transition-colors"
            >
              <Languages className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>বাংলা সংস্করণ দেখুন</span>
            </Link>
          </div>

          <header className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/20 text-xs font-bold uppercase tracking-wider">
              <HeartPulse className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Life-Saving First Aid Guide</span>
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
              Emergency First-Aid Protocols &amp; Feni Hospital Trauma Guide
            </h1>
            <p
              id="en-first-aid-summary"
              className="text-sm sm:text-base text-muted-foreground leading-relaxed"
            >
              Evidence-based step-by-step first-aid instructions for medical emergencies in Feni
              and Bangladesh—including snakebite antivenom care, thermal burns, choking (Heimlich
              maneuver), heart attack CPR, drowning rescue, poisoning, and 24/7 emergency referral
              to the 250-Bed Feni General (Sadar) Hospital Emergency Department.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="tel:999"
                className="inline-flex items-center gap-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 text-xs sm:text-sm font-bold shadow-xs transition-colors"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>National Emergency: 999</span>
              </a>
              <Link
                href="/emergency/ambulances"
                prefetch={false}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border/80 bg-card hover:bg-muted px-4 py-2 text-xs sm:text-sm font-semibold text-foreground transition-colors"
              >
                <span>24/7 Feni Ambulances</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </header>

          {/* Categorized Protocols */}
          <div className="space-y-10">
            {FIRST_AID_CATEGORIES.filter((c) => c.id !== "all").map((cat) => {
              const catItems = protocols.filter((p) => p.category === cat.id);
              if (catItems.length === 0) return null;

              return (
                <section key={cat.id} className="space-y-4">
                  <div className="flex items-center justify-between border-b border-border/70 pb-2.5">
                    <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
                      {cat.labelEn}
                    </h2>
                    <span className="text-xs font-medium text-muted-foreground">
                      {catItems.length} protocols
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {catItems.map((protocol) => (
                      <Link
                        key={protocol.id}
                        href={`/en/emergency/first-aid/${protocol.slug}`}
                        prefetch={false}
                        className="group rounded-2xl border border-border/80 bg-card hover:border-rose-500/40 hover:shadow-xs p-5 flex flex-col justify-between gap-4 transition-all"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <Badge
                              variant="outline"
                              className={
                                protocol.severityLevel === "critical"
                                  ? "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-400 text-xs uppercase"
                                  : "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400 text-xs uppercase"
                              }
                            >
                              {protocol.severityLevel} priority
                            </Badge>
                            <AlertTriangle
                              className="h-4 w-4 text-rose-500"
                              aria-hidden="true"
                            />
                          </div>
                          <h3 className="font-heading text-base font-bold text-foreground group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors leading-snug">
                            {protocol.titleEn}
                          </h3>
                          <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                            {protocol.blufAnswerEn}
                          </p>
                        </div>

                        <span className="inline-flex items-center gap-1 text-xs font-bold text-primary pt-2 border-t border-border/60">
                          <span>Read Step-by-Step Protocol</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </Link>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          {/* FAQ Section */}
          <section id="en-first-aid-faq" className="space-y-4 pt-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground inline-flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-primary" aria-hidden="true" />
              <span>Emergency First-Aid FAQs</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {EN_FIRST_AID_HUB_FAQS.map((faq) => (
                <div
                  key={faq.qEn}
                  className="rounded-2xl border border-border/80 bg-card p-5 space-y-2"
                >
                  <h3 className="text-sm font-bold text-foreground">{faq.qEn}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{faq.aEn}</p>
                </div>
              ))}
            </div>
          </section>

          <footer className="pt-6 border-t border-border/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>
                Medical Information Reviewed by{" "}
                <Link href="/about-us" prefetch={false} className="font-bold text-foreground underline">
                  Health Club Editorial Team
                </Link>
              </span>
            </div>
            <Link
              href="/emergency/first-aid"
              prefetch={false}
              className="font-semibold text-primary hover:underline inline-flex items-center gap-1"
            >
              <span>Bengali First-Aid Protocols</span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </footer>
        </div>
      </main>
    </>
  );
}
