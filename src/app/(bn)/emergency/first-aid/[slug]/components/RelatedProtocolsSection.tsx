import Link from "next/link";
import { FirstAidProtocolItem } from "@/data/firstAidData";
import { ArrowRight, ShieldAlert, HeartPulse } from "lucide-react";

interface RelatedProtocolsSectionProps {
  protocols: FirstAidProtocolItem[];
}

export function RelatedProtocolsSection({ protocols }: RelatedProtocolsSectionProps) {
  if (!protocols || protocols.length === 0) return null;

  return (
    <section className="space-y-4 pt-4 border-t border-border/60">
      <div className="flex items-center justify-between">
        <div className="space-y-0.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-primary">
            <HeartPulse className="h-3.5 w-3.5" />
            <span>অন্যান্য জরুরি গাইড</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-foreground font-heading">
            সম্পর্কিত জরুরি প্রাথমিক চিকিৎসা প্রটোকল
          </h3>
        </div>
        <Link
          prefetch={false}
          href="/emergency/first-aid"
          className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1"
        >
          <span>সব দেখুন</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {protocols.map((item) => (
          <Link
            key={item.id}
            href={`/emergency/first-aid/${item.slug}`}
            prefetch={false}
            className="group block p-4 rounded-2xl border border-border/70 bg-card hover:bg-muted/40 hover:border-primary/40 transition-all shadow-2xs space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/10 text-rose-600 border border-rose-500/20">
                <ShieldAlert className="h-2.5 w-2.5" />
                <span>{item.badgeBn}</span>
              </span>
              <span className="text-[10px] font-mono text-muted-foreground uppercase">
                {item.category}
              </span>
            </div>

            <div>
              <h4 className="text-xs sm:text-sm font-bold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                {item.titleBn}
              </h4>
              <p className="text-[11px] text-muted-foreground line-clamp-2 mt-1 leading-snug">
                {item.blufAnswerBn}
              </p>
            </div>

            <div className="pt-2 border-t border-border/40 flex items-center justify-between text-[11px] font-bold text-primary">
              <span>প্রটোকল দেখুন</span>
              <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

