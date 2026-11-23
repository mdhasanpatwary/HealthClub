import { DoctorChamberHub } from "@/types/blog";
import { Building2, Navigation, Lightbulb, MapPin } from "lucide-react";

interface DoctorChamberHubsProps {
  hubs: DoctorChamberHub[];
  titleBn?: string;
  subtitleBn?: string;
}

export function DoctorChamberHubs({ hubs, titleBn, subtitleBn }: DoctorChamberHubsProps) {
  return (
    <section id="chamber-hubs" className="scroll-mt-24 space-y-6">
      <div>
        <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider mb-1.5">
          <Navigation className="h-4 w-4" />
          <span>চেম্বার হাব গাইড</span>
        </div>
        <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground">
          {titleBn
            ? titleBn.includes("কোথায়")
              ? titleBn
              : titleBn.replace(/^([০-৯১-৯\d]+[\.\s]*)/, "$1কোথায় চেম্বার পাবেন: ")
            : "৩. কোথায় চেম্বার পাবেন: ফেনী শহরের প্রধান ডাক্তার চেম্বার ও ক্লিনিক্যাল হাবসমূহ"}
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
          {subtitleBn || "এসএসকে রোড, হাসপাতাল রোড, ট্রাঙ্ক রোড ও মিজান রোডের বিশিষ্ট চেম্বার লোকেশন ও যাতায়াত নির্দেশিকা; জরুরি প্রয়োজনে এক এলাকাতেই একাধিক বিশেষজ্ঞ পরামর্শ ও প্যাথলজি সেবা পাওয়ার উপায়।"}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {hubs.map((hub, idx) => {
          const h = hub as unknown as {
            hubName?: string;
            hubNameBn?: string;
            hubNameEn?: string;
            areaNameBn?: string;
            areaNameEn?: string;
            descriptionBn?: string;
            areaDescription?: string;
            areaDescriptionBn?: string;
            popularHospitalsChambersBn?: string[];
            keyFacilities?: string[];
            featuredSpecialtiesBn?: string[];
            navigationTip?: string;
            tipsBn?: string;
          };
          const areaName =
            hub.areaNameBn ||
            h.hubNameBn ||
            h.hubName ||
            hub.areaNameEn ||
            h.hubNameEn ||
            "চেম্বার হাব";
          const description =
            hub.descriptionBn ||
            h.areaDescriptionBn ||
            h.areaDescription ||
            "";
          const popularChambers =
            hub.popularHospitalsChambersBn ||
            h.popularHospitalsChambersBn ||
            h.keyFacilities ||
            h.featuredSpecialtiesBn ||
            [];
          const tipText = hub.tipsBn || h.tipsBn || h.navigationTip || "";

          return (
            <div
              key={idx}
              className="rounded-2xl border border-border/80 bg-card p-5 space-y-4 shadow-xs hover:border-primary/30 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <div className="p-2 rounded-xl bg-primary/10 text-primary shrink-0 mt-0.5">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-bold text-foreground">
                      {areaName}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                      {description}
                    </p>
                  </div>
                </div>

                {/* Popular Chambers */}
                {popularChambers.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[11px] font-semibold text-foreground/80 flex items-center gap-1.5">
                      <Building2 className="h-3.5 w-3.5 text-primary" />
                      <span>উল্লেখযোগ্য চেম্বার ও প্রতিষ্ঠান:</span>
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {popularChambers.map((item, cIdx) => (
                        <span
                          key={cIdx}
                          className="px-2.5 py-1 rounded-lg bg-muted/60 text-foreground/90 text-[11px] font-medium border border-border/60"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Practical Tip */}
              {tipText && (
                <div className="rounded-xl bg-amber-500/5 border border-amber-500/20 p-3 text-xs flex items-start gap-2 text-amber-900 dark:text-amber-200">
                  <Lightbulb className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <p className="text-[11px] leading-relaxed">
                    {tipText}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
