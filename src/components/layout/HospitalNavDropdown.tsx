"use client";

import Link from "next/link";
import { ChevronDown, Building2, FlaskConical, Activity, Handshake } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const HOSPITAL_ITEMS = [
  {
    href: "/partner-hospitals",
    title: "পার্টনার হাসপাতাল",
    description: "ফেনী সদরের ভেরিফায়েড হাসপাতাল ও ল্যাব",
    badge: "১০-৩০% মেম্বার ছাড়",
    icon: Building2,
    iconBg: "bg-emerald-500/15 dark:bg-emerald-500/25",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    hoverBg: "hover:bg-emerald-500/10 dark:hover:bg-emerald-950/40",
    hoverText: "group-hover:text-emerald-600 dark:group-hover:text-emerald-400",
  },
  {
    href: "/tests",
    title: "ডায়াগনস্টিক টেস্ট হাব",
    description: "৬০+ টেস্টের প্রস্তুতি, সময় ও খরচের হিসাব",
    badge: null,
    icon: FlaskConical,
    iconBg: "bg-teal-500/15 dark:bg-teal-500/25",
    iconColor: "text-teal-600 dark:text-teal-400",
    hoverBg: "hover:bg-teal-500/10 dark:hover:bg-teal-950/40",
    hoverText: "group-hover:text-teal-600 dark:group-hover:text-teal-400",
  },
  {
    href: "/symptoms",
    title: "লক্ষণ নির্দেশিকা",
    description: "রোগের লক্ষণ অনুযায়ী সঠিক বিশেষজ্ঞ নির্বাচন",
    badge: null,
    icon: Activity,
    iconBg: "bg-cyan-500/15 dark:bg-cyan-500/25",
    iconColor: "text-cyan-600 dark:text-cyan-400",
    hoverBg: "hover:bg-cyan-500/10 dark:hover:bg-cyan-950/40",
    hoverText: "group-hover:text-cyan-600 dark:group-hover:text-cyan-400",
  },
  {
    href: "/become-partner",
    title: "পার্টনার হিসেবে যুক্ত হোন",
    description: "হাসপাতাল, ক্লিনিক ও ডায়াগনস্টিক অনবোর্ডিং",
    badge: null,
    icon: Handshake,
    iconBg: "bg-blue-500/15 dark:bg-blue-500/25",
    iconColor: "text-blue-600 dark:text-blue-400",
    hoverBg: "hover:bg-blue-500/10 dark:hover:bg-blue-950/40",
    hoverText: "group-hover:text-blue-600 dark:group-hover:text-blue-400",
  },
];

interface HospitalNavDropdownProps {
  pathname: string;
}

export default function HospitalNavDropdown({ pathname }: HospitalNavDropdownProps) {
  const isItemActive = (path: string) => pathname.startsWith(path);
  const isTriggerActive = HOSPITAL_ITEMS.some((item) => isItemActive(item.href));

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={`relative inline-flex items-center gap-1 rounded-lg px-2.5 lg:px-3 py-2 text-sm font-medium transition-all duration-200 outline-hidden cursor-pointer select-none ${isTriggerActive
          ? "text-primary font-bold"
          : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
          }`}
      >
        <span>হাসপাতাল ও টেস্ট</span>
        <ChevronDown className="h-3.5 w-3.5 opacity-70" />
        {isTriggerActive && (
          <span className="absolute bottom-1 left-2.5 lg:left-3 right-2.5 lg:right-3 h-0.5 rounded-full bg-primary animate-scale-in" />
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        sideOffset={8}
        className="w-[340px] sm:w-[370px] p-2 bg-background/95 backdrop-blur-md dark:bg-slate-900/95 border border-border shadow-2xl rounded-2xl flex flex-col gap-1 z-50 animate-in fade-in-50 zoom-in-95 data-[side=bottom]:slide-in-from-top-2"
      >
        <div className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          হাসপাতাল ও ডায়াগনস্টিক সেবা
        </div>
        {HOSPITAL_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isItemActive(item.href);
          return (
            <DropdownMenuItem
              key={item.href}
              className="p-0 rounded-xl focus:bg-transparent cursor-pointer focus:outline-hidden"
            >
              <Link
                href={item.href}
                prefetch={false}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 w-full p-2.5 rounded-xl transition-colors duration-150 text-foreground group ${active
                  ? "bg-primary/10 text-primary font-bold"
                  : `${item.hoverBg} hover:text-foreground`
                  }`}
              >
                <div
                  className={`h-9 w-9 rounded-xl ${item.iconBg} ${item.iconColor} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`block text-xs font-bold text-foreground ${item.hoverText} transition-colors truncate`}
                    >
                      {item.title}
                    </span>
                    {item.badge && (
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 shrink-0">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <span className="block text-[11px] text-muted-foreground group-hover:text-foreground/80 dark:group-hover:text-slate-300 font-normal transition-colors truncate">
                    {item.description}
                  </span>
                </div>
              </Link>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

