import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  Ban,
  CheckCircle2,
  PhoneCall,
  ShieldCheck,
  Languages,
  ArrowRight,
  HelpCircle,
} from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/badge";
import {
  getAllProtocolSlugs,
  getProtocolBySlug,
  getRelatedProtocols,
} from "@/data/firstAidData";
import {
  getEnFirstAidProtocolMetadata,
  generateEnFirstAidProtocolJsonLd,
} from "@/lib/seo/enFirstAidSeo";

export const dynamic = "force-static";
export const revalidate = false;
export const dynamicParams = false;

interface EnProtocolPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProtocolSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: EnProtocolPageProps): Promise<Metadata> {
  const { slug } = await params;
  const protocol = getProtocolBySlug(slug);
  if (!protocol) notFound();
  return getEnFirstAidProtocolMetadata(protocol);
}

export default async function EnglishFirstAidProtocolPage({
  params,
}: EnProtocolPageProps) {
  const { slug } = await params;
  const protocol = getProtocolBySlug(slug);
  if (!protocol) notFound();

  const related = getRelatedProtocols(protocol.slug, protocol.category, 3);
  const enFaqs = protocol.faqs.filter((f) => f.qEn && f.aEn);
  const prohibitedEn = protocol.prohibitedActionsEn || protocol.prohibitedActions;
  const redFlagsEn = protocol.redFlagSymptomsEn || protocol.redFlagSymptoms;
  const jsonLd = generateEnFirstAidProtocolJsonLd(protocol);

  return (
    <>
      <JsonLd data={jsonLd} />

      <main className="min-h-screen bg-background py-8 sm:py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/en" },
                { label: "Emergency First Aid (EN)", href: "/en/emergency/first-aid" },
                { label: protocol.titleEn },
              ]}
            />
            <Link
              href={`/emergency/first-aid/${protocol.slug}`}
              prefetch={false}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border/80 bg-card hover:bg-muted text-xs font-semibold text-foreground transition-colors"
            >
              <Languages className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>বাংলায় পড়ুন</span>
            </Link>
          </div>

          <header className="rounded-3xl border border-border/80 bg-card p-6 sm:p-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/20 text-xs uppercase">
                {protocol.severityLevel} emergency protocol
              </Badge>
            </div>
            <h1 className="font-heading text-2xl sm:text-4xl font-extrabold text-foreground leading-tight">
              {protocol.titleEn}
            </h1>
            <p
              id="en-protocol-bluf"
              className="text-sm sm:text-base text-muted-foreground leading-relaxed bg-muted/40 rounded-2xl p-4 border border-border/60"
            >
              {protocol.blufAnswerEn}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`tel:${protocol.localFacilityGuidance.hotline.replace(/[^0-9+]/g, "") || "999"}`}
                className="inline-flex items-center gap-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 text-xs sm:text-sm font-bold transition-colors"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Emergency Hotline: {protocol.localFacilityGuidance.hotline}</span>
              </a>
              <Link
                href="/emergency/ambulances"
                prefetch={false}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border/80 bg-background hover:bg-muted px-4 py-2 text-xs sm:text-sm font-semibold text-foreground transition-colors"
              >
                <span>Feni 24/7 Ambulance Numbers</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </header>

          {/* Immediate Step-by-Step Actions */}
          <section id="en-protocol-steps" className="space-y-4">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground inline-flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />
              <span>Immediate Step-by-Step Actions (What To Do)</span>
            </h2>
            <ol className="space-y-3">
              {protocol.immediateActions.map((step) => (
                <li
                  key={step.stepNumber}
                  className="rounded-2xl border border-border/80 bg-card p-5 flex items-start gap-4"
                >
                  <span className="h-8 w-8 rounded-full bg-primary text-primary-foreground text-sm font-extrabold flex items-center justify-center shrink-0">
                    {step.stepNumber}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-foreground">
                      {step.titleEn || step.titleBn}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.descriptionEn || step.descriptionBn}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Prohibited Actions & Red Flags */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="rounded-2xl border border-rose-500/30 bg-rose-500/5 p-5 sm:p-6 space-y-3">
              <h2 className="font-heading text-lg font-bold text-rose-700 dark:text-rose-400 inline-flex items-center gap-2">
                <Ban className="h-5 w-5" aria-hidden="true" />
                <span>Strictly Prohibited Actions (What NOT To Do)</span>
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm text-foreground/90">
                {prohibitedEn.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-rose-600 font-bold">×</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 sm:p-6 space-y-3">
              <h2 className="font-heading text-lg font-bold text-amber-700 dark:text-amber-400 inline-flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                <span>Danger Red-Flag Symptoms (Rush to ER Immediately)</span>
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm text-foreground/90">
                {redFlagsEn.map((flag) => (
                  <li key={flag} className="flex items-start gap-2">
                    <span className="text-amber-600 font-bold">!</span>
                    <span>{flag}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* FAQs */}
          {enFaqs.length > 0 && (
            <section id="en-faq-section" className="space-y-4">
              <h2 className="font-heading text-xl font-bold text-foreground inline-flex items-center gap-2">
                <HelpCircle className="h-5 w-5 text-primary" aria-hidden="true" />
                <span>Frequently Asked Clinical Questions</span>
              </h2>
              <div className="space-y-3">
                {enFaqs.map((faq) => (
                  <div
                    key={faq.qEn}
                    className="rounded-2xl border border-border/80 bg-card p-5 space-y-1.5"
                  >
                    <h3 className="text-sm sm:text-base font-bold text-foreground">{faq.qEn}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {faq.aEn}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Related Protocols */}
          {related.length > 0 && (
            <section className="space-y-4 pt-2">
              <h2 className="font-heading text-lg font-bold text-foreground">
                Related Emergency First-Aid Guides
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    href={`/en/emergency/first-aid/${item.slug}`}
                    prefetch={false}
                    className="rounded-2xl border border-border/80 bg-card hover:border-primary/40 p-4 space-y-2 transition-colors"
                  >
                    <h3 className="text-sm font-bold text-foreground">{item.titleEn}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {item.blufAnswerEn}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}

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
              href={`/emergency/first-aid/${protocol.slug}`}
              prefetch={false}
              className="font-semibold text-primary hover:underline inline-flex items-center gap-1"
            >
              <span>Read Bengali Version</span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </footer>
        </div>
      </main>
    </>
  );
}
