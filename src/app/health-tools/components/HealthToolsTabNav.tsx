import Link from "next/link";
import { LayoutGrid, Scale, HeartPulse, Droplet, Flame, Baby } from "lucide-react";

export type HealthToolTabKey =
  | "all"
  | "bmi"
  | "bp-diabetes"
  | "water"
  | "calories"
  | "pregnancy";

interface TabItem {
  key: HealthToolTabKey;
  href: string;
  labelBn: string;
  icon: typeof Scale;
  activeColorClass: string;
}

const TABS: TabItem[] = [
  {
    key: "all",
    href: "/health-tools",
    labelBn: "সব টুলস",
    icon: LayoutGrid,
    activeColorClass: "text-primary dark:text-emerald-400",
  },
  {
    key: "bmi",
    href: "/health-tools/bmi-calculator",
    labelBn: "বিএমআই",
    icon: Scale,
    activeColorClass: "text-emerald-600 dark:text-emerald-400",
  },
  {
    key: "bp-diabetes",
    href: "/health-tools/blood-pressure-evaluator",
    labelBn: "রক্তচাপ ও সুগার",
    icon: HeartPulse,
    activeColorClass: "text-rose-600 dark:text-rose-400",
  },
  {
    key: "water",
    href: "/health-tools/water-intake-calculator",
    labelBn: "পানির চাহিদা",
    icon: Droplet,
    activeColorClass: "text-cyan-600 dark:text-cyan-400",
  },
  {
    key: "calories",
    href: "/health-tools/calorie-calculator",
    labelBn: "ক্যালোরি",
    icon: Flame,
    activeColorClass: "text-orange-600 dark:text-orange-400",
  },
  {
    key: "pregnancy",
    href: "/health-tools/pregnancy-calculator",
    labelBn: "গর্ভকালীন ইডিডি",
    icon: Baby,
    activeColorClass: "text-pink-600 dark:text-pink-400",
  },
];

interface HealthToolsTabNavProps {
  activeTool?: HealthToolTabKey;
}

export function HealthToolsTabNav({ activeTool = "all" }: HealthToolsTabNavProps) {
  return (
    <div className="sticky top-14 min-[992px]:top-16 z-30 w-full py-2 bg-background/95 backdrop-blur-md sm:bg-transparent sm:backdrop-blur-none border-b sm:border-b-0 border-border/40">
      <div className="mx-auto max-w-4xl px-2 sm:px-0 w-full">
        <nav
          aria-label="স্বাস্থ্য টুলস তালিকা"
          className="flex flex-row flex-nowrap items-center justify-start sm:justify-center overflow-x-auto no-scrollbar scroll-smooth p-1.5 bg-muted/90 dark:bg-muted/70 rounded-2xl gap-1 sm:gap-1.5 border border-border/60 shadow-xs touch-pan-x w-full"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTool === tab.key;

            return (
              <Link
                key={tab.key}
                href={tab.href}
                className={`shrink-0 flex-1 min-w-[95px] sm:min-w-0 rounded-xl text-xs sm:text-sm py-2 px-2.5 sm:px-2 flex flex-row items-center justify-center gap-1.5 transition-all whitespace-nowrap text-center ${
                  isActive
                    ? `bg-background font-bold shadow-xs ${tab.activeColorClass}`
                    : "text-muted-foreground hover:text-secondary dark:hover:text-white hover:bg-background/60 font-medium"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{tab.labelBn}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
