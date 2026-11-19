import { PhoneCall, Stethoscope, Activity, Building2, Flame, UserCheck, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { toBanglaNums } from "@/lib/utils";
import { CallTrackingStats } from "@/app/actions/callTrackingActions";

interface CallTrackingStatsCardsProps {
  stats: CallTrackingStats | null;
  loading?: boolean;
}

export function CallTrackingStatsCards({ stats, loading }: CallTrackingStatsCardsProps) {
  const cards = [
    {
      title: "সর্বমোট কল",
      value: stats?.totalCalls ?? 0,
      description: "ওয়েবসাইট থেকে মোট আউটবাউন্ড কল",
      icon: PhoneCall,
      color: "text-indigo-600 dark:text-indigo-400",
      bg: "bg-indigo-50/70 dark:bg-indigo-950/40 border-indigo-200/60 dark:border-indigo-800/40",
    },
    {
      title: "মেম্বারদের কল",
      value: stats?.memberCalls ?? 0,
      description: "রেজিস্টার্ড সদস্যদের মোট ডায়ালিং",
      icon: UserCheck,
      color: "text-emerald-600 dark:text-emerald-400",
      bg: "bg-emerald-50/80 dark:bg-emerald-950/50 border-emerald-300/80 dark:border-emerald-700/50 shadow-xs",
      highlight: true,
    },
    {
      title: "সাধারণ ভিজিটর",
      value: stats?.guestCalls ?? 0,
      description: "লগইনবিহীন ভিজিটরদের কল",
      icon: Users,
      color: "text-slate-600 dark:text-slate-400",
      bg: "bg-slate-50/70 dark:bg-slate-900/40 border-slate-200/60 dark:border-slate-800/40",
    },
    {
      title: "ডাক্তারদের কল",
      value: stats?.doctorCalls ?? 0,
      description: "সিরিয়াল ও চেম্বার ডায়ালিং",
      icon: Stethoscope,
      color: "text-blue-600 dark:text-blue-400",
      bg: "bg-blue-50/70 dark:bg-blue-950/40 border-blue-200/60 dark:border-blue-800/40",
    },
    {
      title: "ডায়াগনস্টিক কল",
      value: stats?.diagnosticCalls ?? 0,
      description: "ল্যাব ও টেস্ট অনুসন্ধান",
      icon: Activity,
      color: "text-sky-600 dark:text-sky-400",
      bg: "bg-sky-50/70 dark:bg-sky-950/40 border-sky-200/60 dark:border-sky-800/40",
    },
    {
      title: "আজকের কল",
      value: stats?.todayCalls ?? 0,
      description: "গত ২৪ ঘণ্টায় সক্রিয় লিড",
      icon: Flame,
      color: "text-amber-600 dark:text-amber-400",
      bg: "bg-amber-50/70 dark:bg-amber-950/40 border-amber-200/60 dark:border-amber-800/40",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <Card
            key={idx}
            className={`border rounded-2xl transition-all duration-200 shadow-2xs hover:shadow-sm ${card.bg}`}
          >
            <CardContent className="p-4 sm:p-5 flex flex-col justify-between h-full">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-muted-foreground line-clamp-1">
                  {card.title}
                </span>
                <div className={`p-2 rounded-xl bg-background/80 shadow-2xs shrink-0 ${card.color}`}>
                  <Icon className="h-4 w-4" />
                </div>
              </div>

              <div className="mt-3">
                <div className="text-2xl sm:text-3xl font-heading font-extrabold text-foreground">
                  {loading ? (
                    <span className="inline-block w-12 h-7 bg-muted animate-pulse rounded" />
                  ) : (
                    toBanglaNums(card.value)
                  )}
                  <span className="text-xs font-normal text-muted-foreground ml-1.5 font-sans">টি</span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-1 line-clamp-1">
                  {card.description}
                </p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
