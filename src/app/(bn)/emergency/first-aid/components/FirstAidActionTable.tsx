import Link from "next/link";
import { FirstAidProtocolItem } from "@/data/firstAidData";
import { CheckCircle2, XCircle, PhoneCall, ArrowRight } from "lucide-react";
import { translateBengaliProfileTextToEn } from "@/lib/seo/bilingualProfileHelper";

interface FirstAidActionTableProps {
  protocols: FirstAidProtocolItem[];
  locale?: "bn" | "en";
}

export function FirstAidActionTable({ protocols, locale = "bn" }: FirstAidActionTableProps) {
  const isEn = locale === "en";
  return (
    <section
      id="quick-action-matrix"
      className="space-y-4 rounded-2xl border border-border/70 bg-card p-5 sm:p-6 shadow-xs"
    >
      <div className="space-y-1">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-primary">
          <CheckCircle2 className="h-4 w-4 text-primary" />
          <span>
            {isEn
              ? "Quick Decision Comparison Matrix (AEO Quick Table)"
              : "দ্রুত সিদ্ধান্ত তুলনামূলক মেট্রিক্স (AEO Quick Table)"}
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold font-heading text-foreground">
          {isEn
            ? "Emergency First-Aid Quick Guide: What to Do vs. What NOT to Do"
            : "জরুরি ফার্স্ট এইড তুলনামূলক নির্দেশিকা: কী করবেন বনাম ভুলেও যা করবেন না"}
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          {isEn
            ? "High-density summary of life-saving actions and dangerous myths in the first 3 minutes of an emergency."
            : "দুর্ঘটনার প্রথম ৩ মিনিটে করণীয় ও নিষিদ্ধ ভুল ধারণার উচ্চ ঘনত্বের সারসংক্ষেপ তালিকা।"}
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border/60">
        <table className="w-full text-left text-xs sm:text-sm border-collapse">
          <thead>
            <tr className="bg-muted/80 text-foreground border-b border-border/80">
              <th scope="col" className="p-3 sm:p-3.5 font-bold whitespace-nowrap min-w-[140px]">
                {isEn ? "Emergency / Injury" : "জরুরি অবস্থা / আঘাত"}
              </th>
              <th scope="col" className="p-3 sm:p-3.5 font-bold min-w-[220px]">
                {isEn ? "What to Do (First 3 Mins)" : "প্রথম ৩ মিনিটে কী করবেন (Do)"}
              </th>
              <th scope="col" className="p-3 sm:p-3.5 font-bold min-w-[220px]">
                {isEn ? "What NOT to Do (Don't)" : "ভুলেও যা করবেন না (Don't)"}
              </th>
              <th scope="col" className="p-3 sm:p-3.5 font-bold min-w-[180px]">
                {isEn ? "Feni Local Referral" : "ফেনী স্থানীয় রেফারেল"}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {protocols.map((protocol) => {
              const prohibitedEn = protocol.prohibitedActionsEn || protocol.prohibitedActions;
              const doStep1 = isEn
                ? protocol.immediateActions[0]?.titleEn || protocol.immediateActions[0]?.titleBn
                : protocol.quickTableRows[0]?.doBn || protocol.immediateActions[0]?.titleBn;
              const doStep2Desc = isEn
                ? (protocol.immediateActions[1]?.descriptionEn || protocol.immediateActions[1]?.descriptionBn || "").slice(0, 85)
                : protocol.immediateActions[1]?.descriptionBn.slice(0, 85);
              const dont1 = isEn
                ? prohibitedEn[0]
                : protocol.quickTableRows[0]?.dontBn || protocol.prohibitedActions[0];
              const dont2 = isEn
                ? prohibitedEn[1] || prohibitedEn[0]
                : protocol.prohibitedActions[1] || protocol.prohibitedActions[0];

              return (
                <tr
                  key={protocol.id}
                  className="hover:bg-muted/30 transition-colors align-top"
                >
                  {/* Condition Name */}
                  <td className="p-3 sm:p-3.5">
                    <Link
                      href={isEn ? `/en/emergency/first-aid/${protocol.slug}` : `/emergency/first-aid/${protocol.slug}`}
                      prefetch={false}
                      className="font-bold text-foreground hover:text-primary transition-colors underline decoration-dotted underline-offset-4 inline-flex items-center gap-1 group"
                    >
                      <span>
                        {isEn
                          ? protocol.titleEn
                          : `${protocol.titleBn.split(" ")[0]} ${protocol.titleBn.split(" ")[1]}`}
                      </span>
                      <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all text-primary" />
                    </Link>
                    {!isEn && (
                      <span className="block text-[11px] text-muted-foreground font-medium mt-0.5">
                        {protocol.titleEn}
                      </span>
                    )}
                    <span className="inline-block mt-1 text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-rose-500/10 text-rose-600 uppercase">
                      {isEn ? `${protocol.severityLevel} priority` : protocol.badgeBn}
                    </span>
                  </td>

                  {/* What to Do */}
                  <td className="p-3 sm:p-3.5 space-y-1.5">
                    <div className="flex items-start gap-1.5 text-emerald-700 dark:text-emerald-400 font-semibold text-xs leading-snug">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 mt-0.5 text-emerald-600" />
                      <span>{doStep1}</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground leading-normal pl-5">
                      {doStep2Desc}...
                    </p>
                  </td>

                  {/* What NOT to Do */}
                  <td className="p-3 sm:p-3.5 space-y-1.5">
                    <div className="flex items-start gap-1.5 text-rose-700 dark:text-rose-400 font-semibold text-xs leading-snug">
                      <XCircle className="h-3.5 w-3.5 shrink-0 mt-0.5 text-rose-600" />
                      <span>{dont1}</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground leading-normal pl-5">
                      {dont2}
                    </p>
                  </td>

                  {/* Local Referral */}
                  <td className="p-3 sm:p-3.5 text-xs">
                    <div className="font-semibold text-foreground">
                      {isEn
                        ? translateBengaliProfileTextToEn(protocol.localFacilityGuidance.facilityNameBn) ||
                          "250-Bed Feni General Hospital"
                        : protocol.localFacilityGuidance.facilityNameBn.split(" (")[0]}
                    </div>
                    {!isEn && (
                      <div className="text-[11px] text-muted-foreground mt-0.5">
                        {protocol.localFacilityGuidance.addressBn}
                      </div>
                    )}
                    <a
                      href={`tel:${protocol.localFacilityGuidance.hotline.replace(/[^0-9]/g, "")}`}
                      className="inline-flex items-center gap-1 mt-1 text-xs font-bold text-rose-600 hover:underline"
                    >
                      <PhoneCall className="h-3 w-3" />
                      <span>{protocol.localFacilityGuidance.hotline}</span>
                    </a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
