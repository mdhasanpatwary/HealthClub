"use client";

import Link from "next/link";
import { ChevronDown, Pill, Calculator, HeartPulse, Sparkles } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const TOOLS_ITEMS = [
  {
    href: "/medicines",
    title: "ওষুধ নির্দেশিকা",
    description: "ব্যবহার, সঠিক ডোজ ও পার্শ্বপ্রতিক্রিয়া",
    icon: Pill,
    iconBg: "bg-cyan-500/15 dark:bg-cyan-500/25",
    iconColor: "text-cyan-600 dark:text-cyan-400",
    hoverBg: "hover:bg-cyan-500/10 dark:hover:bg-cyan-950/40",
    hoverText: "group-hover:text-cyan-600 dark:group-hover:text-cyan-400",
  },
  {
    href: "/health-tools",
    title: "হেলথ টুলস",
    description: "বিএমআই, ক্যালোরি ও স্বাস্থ্য ক্যালকুলেটর",
    icon: Calculator,
    iconBg: "bg-teal-500/15 dark:bg-teal-500/25",
    iconColor: "text-teal-600 dark:text-teal-400",
    hoverBg: "hover:bg-teal-500/10 dark:hover:bg-teal-950/40",
    hoverText: "group-hover:text-teal-600 dark:group-hover:text-teal-400",
  },
  {
    href: "/emergency/first-aid",
    title: "প্রাথমিক চিকিৎসা",
    description: "লাইফ-সেভিং ফার্স্ট এইড ও জরুরি প্রটোকল",
    icon: HeartPulse,
    iconBg: "bg-rose-500/15 dark:bg-rose-500/25",
    iconColor: "text-rose-600 dark:text-rose-400",
    hoverBg: "hover:bg-rose-500/10 dark:hover:bg-rose-950/40",
    hoverText: "group-hover:text-rose-600 dark:group-hover:text-rose-400",
  },
  {
    href: "/health-tips",
    title: "স্বাস্থ্য টিপস",
    description: "সুস্থ থাকার প্রতিদিনের ডাক্তারি পরামর্শ",
    icon: Sparkles,
    iconBg: "bg-amber-500/15 dark:bg-amber-500/25",
    iconColor: "text-amber-600 dark:text-amber-400",
    hoverBg: "hover:bg-amber-500/10 dark:hover:bg-amber-950/40",
    hoverText: "group-hover:text-amber-600 dark:group-hover:text-amber-400",
  },
];

interface HealthToolsNavDropdownProps {
  pathname: string;
}

export default function HealthToolsNavDropdown({ pathname }: HealthToolsNavDropdownProps) {
  const isItemActive = (path: string) => {
    if (path === "/emergency/first-aid") return pathname.startsWith("/emergency/first-aid");
    return pathname.startsWith(path);
  };

  const isTriggerActive = TOOLS_ITEMS.some((item) => isItemActive(item.href));

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={`relative inline-flex items-center gap-1 rounded-lg px-2.5 lg:px-3 py-2 text-sm font-medium transition-all duration-200 outline-hidden cursor-pointer select-none ${isTriggerActive
          ? "text-primary font-bold"
          : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
          }`}
      >
        <span>টুলস</span>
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
          স্বাস্থ্য টুলস ও নির্দেশিকা
        </div>
        {TOOLS_ITEMS.map((item) => {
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
                  <span
                    className={`block text-xs font-bold text-foreground ${item.hoverText} transition-colors truncate`}
                  >
                    {item.title}
                  </span>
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

