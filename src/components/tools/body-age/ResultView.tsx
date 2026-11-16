"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Download,
  RotateCcw,
  Sparkles,
  Stethoscope,
  ArrowRight,
  Copy,
  Check,
} from "lucide-react";
import { toast } from "sonner";
import { BodyAgeResult } from "./types";
import { toBanglaNums } from "@/lib/utils";
import { generateSocialCaption } from "./shareUtils";

interface ResultViewProps {
  result: BodyAgeResult;
  onReset: () => void;
}

export default function ResultView({ result, onReset }: ResultViewProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [copied, setCopied] = useState(false);

  const isOlder = result.ageDiff > 0;

  const displayName =
    result.userName && result.userName !== "আমার"
      ? `${result.userName} এর লাইফস্টাইল রিপোর্ট`
      : "আপনার লাইফস্টাইল রিপোর্ট";

  const generatedCaption = generateSocialCaption(result);

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(generatedCaption);
      setCopied(true);
      toast.success("ক্যাপশন কপি হয়েছে! ফেসবুকে ছবি পোস্ট করার সময় পেস্ট করুন 🎉");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("ক্যাপশন কপি করতে ব্যর্থ হয়েছে। নিচের বক্স থেকে কপি করে নিন।");
    }
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    setIsDownloading(true);
    const toastId = toast.loading("ফটো কার্ড প্রস্তুত হচ্ছে...");

    try {
      const { toPng } = await import("html-to-image");
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2.5,
        backgroundColor: "#0f172a",
        style: {
          transform: "scale(1)",
          transformOrigin: "top left",
        },
      });

      const link = document.createElement("a");
      link.download = `health-club-feni-body-age-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();

      // Automatically copy caption for instant convenience
      try {
        await navigator.clipboard.writeText(generatedCaption);
        setCopied(true);
        setTimeout(() => setCopied(false), 3000);
        toast.success("কার্ড ডাউনলোড ও ক্যাপশন কপি হয়েছে! ফেসবুকে ফটো পোস্ট করার সময় পেস্ট (Ctrl+V) করুন 🎉", {
          id: toastId,
        });
      } catch {
        toast.success("কার্ড ডাউনলোড সম্পন্ন হয়েছে! নিচের ক্যাপশনটি কপি করে নিন 🎉", {
          id: toastId,
        });
      }
    } catch (err) {
      console.error("Card generation failed:", err);
      toast.error("কার্ড সেভ করতে সমস্যা হয়েছে। অনুগ্রহ করে স্ক্রিনশট নিয়ে শেয়ার করুন।", {
        id: toastId,
      });
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Action Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-card border border-border/70 shadow-xs">
        <div>
          <h2 className="text-lg font-bold text-foreground">আপনার রেজাল্ট প্রস্তুত!</h2>
          <p className="text-xs text-muted-foreground">কার্ডটি ডাউনলোড করে আপনার সোশ্যাল মিডিয়ায় বন্ধুদের সাথে শেয়ার করতে পারেন।</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onReset}
            className="gap-1.5"
          >
            <RotateCcw className="w-4 h-4" />
            পুনরায় টেস্ট
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={handleDownloadCard}
            disabled={isDownloading}
            className="gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
          >
            <Download className="w-4 h-4" />
            {isDownloading ? "ডাউনলোড..." : "কার্ড ডাউনলোড"}
          </Button>
        </div>
      </div>

      {/* THE VIRAL SOCIAL SHARE CARD (Target for html-to-image) */}
      <div className="flex justify-center">
        <div
          ref={cardRef}
          className="w-full max-w-md rounded-3xl p-6 sm:p-7 bg-slate-900 text-white shadow-2xl border-2 border-emerald-500/30 relative overflow-hidden select-none"
          style={{ fontFamily: "'Noto Sans Bengali', 'Inter', sans-serif" }}
        >
          {/* Background Ambient Glow */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-teal-500/20 rounded-full blur-3xl pointer-events-none" />

          {/* Top Brand Header with Official Logo */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-800 relative z-10">
            <div className="flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/member-card-logo.webp"
                alt="Health Club Feni"
                className="w-9 h-9 object-contain drop-shadow-[0_2px_8px_rgba(34,197,94,0.4)]"
                crossOrigin="anonymous"
              />
              <div>
                <span className="text-xs font-black tracking-wider text-emerald-400 block uppercase">
                  HEALTH CLUB FENI
                </span>
                <span className="text-[10px] text-slate-400 block -mt-0.5 font-medium">
                  ফেনী স্বাস্থ্য ক্লাব • Lifestyle Wrapped 2026
                </span>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-[10px] font-bold text-emerald-300 border border-emerald-500/30">
              ভেরিফায়েড
            </span>
          </div>

          {/* Focused User Name Header */}
          <div className="pt-4 pb-2 relative z-10">
            <div className="p-3 rounded-2xl bg-gradient-to-r from-emerald-950/60 via-slate-800 to-emerald-950/60 border border-emerald-500/30 text-center shadow-xs">
              <div className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">
                লাইফস্টাইল ফিটনেস টেস্ট
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-0.5">
                {displayName}
              </h2>
            </div>
          </div>

          {/* Hero Comparison Numbers */}
          <div className="py-4 text-center space-y-3 relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>{result.archetypeBadgeBn}</span>
            </div>

            {/* Age Comparison Box with crystal clear bilingual numbers */}
            <div className="grid grid-cols-2 gap-2.5 items-center bg-slate-800/90 rounded-2xl p-4 border border-slate-700/70 mt-2">
              {/* Actual Age Box */}
              <div className="text-center border-r border-slate-700/80 pr-2">
                <span className="text-[11px] font-bold text-slate-400 block uppercase tracking-wider">
                  আসল বয়স (NID)
                </span>
                <div className="text-3xl sm:text-4xl font-extrabold text-slate-200 mt-0.5">
                  {toBanglaNums(result.realAge)}
                  <span className="text-sm font-semibold text-slate-400 ml-1.5">
                    ({result.realAge})
                  </span>
                </div>
                <span className="text-[11px] text-slate-400 block mt-0.5">ক্যালেন্ডার বছর</span>
              </div>

              {/* Habit Body Age Box */}
              <div className="text-center pl-2">
                <span className="text-[11px] font-bold text-emerald-400 block uppercase tracking-wider">
                  অভ্যাসের বডি বয়স
                </span>
                <div className="text-3xl sm:text-4xl font-black text-emerald-400 mt-0.5">
                  {toBanglaNums(result.bodyAge)}
                  <span className="text-sm font-bold text-emerald-300 ml-1.5">
                    ({result.bodyAge})
                  </span>
                </div>
                <span className="text-[11px] text-emerald-300 block mt-0.5">জীবনীশক্তি ও কোষ</span>
              </div>
            </div>

            {/* Difference Punchline */}
            <div className="pt-1">
              {isOlder ? (
                <div className="inline-block px-3.5 py-1.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 font-extrabold text-sm sm:text-base">
                  ⚠️ শরীরের বয়স +{toBanglaNums(result.ageDiff)} ({result.ageDiff}) বছর বেশি!
                </div>
              ) : (
                <div className="inline-block px-3.5 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-extrabold text-sm sm:text-base">
                  🌟 শরীরের বয়স {toBanglaNums(Math.abs(result.ageDiff))} ({Math.abs(result.ageDiff)}) বছর তরুণ!
                </div>
              )}
            </div>

            {/* Archetype Title */}
            <div className="pt-2 space-y-1">
              <div className="text-4xl sm:text-5xl my-1">{result.archetypeEmoji}</div>
              <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-snug">
                &ldquo;{result.archetypeTitleBn}&rdquo;
              </h3>
              <p className="text-xs text-slate-300 font-medium px-4">
                {result.archetypeSubtitleBn}
              </p>
            </div>
          </div>

          {/* Metric Breakdown Pills */}
          <div className="space-y-2 py-3 border-t border-slate-800 relative z-10">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              অভ্যাসের এক্স-রে রিপোর্ট:
            </span>
            <div className="grid grid-cols-2 gap-2">
              {result.metrics.map((m, idx) => (
                <div
                  key={idx}
                  className="bg-slate-800/90 rounded-xl p-2.5 border border-slate-700/50 flex flex-col justify-between"
                >
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <span>{m.emoji}</span>
                    <span className="font-semibold truncate">{m.label}</span>
                  </div>
                  <span className="text-[11px] font-bold text-slate-200 mt-1 leading-tight line-clamp-2">
                    {m.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Doctor's witty advice box */}
          <div className="mt-2.5 p-3 rounded-xl bg-emerald-950/50 border border-emerald-500/30 text-emerald-200 text-xs relative z-10 leading-relaxed">
            <span className="font-bold text-emerald-400 block mb-0.5">🩺 প্রেসক্রিপশন:</span>
            {result.doctorFunAdviceBn}
          </div>

          {/* Footer Card Watermark with Official URL */}
          <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 relative z-10">
            <span>টেস্ট করতে ভিজিট করুন:</span>
            <span className="font-mono text-emerald-400 font-bold tracking-tight">
              healthclubfeni.com
            </span>
          </div>
        </div>
      </div>

      {/* Primary Download Action Box (100% Client-side, Zero Vercel Server Resources) */}
      <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-gradient-to-b from-card/80 to-card border border-border/80 shadow-xs max-w-xl mx-auto text-center space-y-3">
        <Button
          type="button"
          onClick={handleDownloadCard}
          disabled={isDownloading}
          size="lg"
          className="w-full sm:w-auto px-8 h-12 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm sm:text-base gap-2 rounded-xl shadow-lg shadow-emerald-900/20"
        >
          <Download className="w-5 h-5" />
          {isDownloading ? "কার্ড প্রস্তুত হচ্ছে..." : "ফটো কার্ড ডাউনলোড করুন (গ্যালারিতে সেভ)"}
        </Button>
        <p className="text-xs text-muted-foreground leading-relaxed max-w-md">
          💡 <strong>টিপস:</strong> কার্ড ডাউনলোড করার সাথে সাথে নিচের ক্যাপশনটিও কপি হয়ে যাবে!
        </p>
      </div>

      {/* Generated Ready-Made Social Media Caption with Tool Link */}
      <div className="max-w-xl mx-auto w-full p-4 sm:p-5 rounded-2xl bg-card border-2 border-emerald-500/30 shadow-xs space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-foreground">
            <span className="text-base sm:text-lg">✍️</span>
            <div>
              <span className="text-xs sm:text-sm font-bold block">
                পোস্ট ক্যাপশন (টুল লিংকসহ তৈরি)
              </span>
              <span className="text-[11px] text-muted-foreground block -mt-0.5">
                ফেসবুক বা ইনস্টাগ্রামে ছবি দেওয়ার সময় এটি ব্যবহার করুন
              </span>
            </div>
          </div>
          <Button
            type="button"
            variant={copied ? "default" : "outline"}
            size="sm"
            onClick={handleCopyCaption}
            className={`h-8 text-xs font-bold gap-1.5 transition-all ${
              copied ? "bg-emerald-600 hover:bg-emerald-700 text-white" : ""
            }`}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                কপি হয়েছে!
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                ক্যাপশন কপি
              </>
            )}
          </Button>
        </div>

        {/* Caption text display */}
        <div className="p-3 sm:p-4 rounded-xl bg-muted/60 border border-border/70 text-xs sm:text-sm text-foreground/90 whitespace-pre-wrap font-sans leading-relaxed select-all">
          {generatedCaption}
        </div>

        <p className="text-[11px] text-muted-foreground flex items-center gap-1.5 pt-0.5">
          <span>💡</span>
          <span>ছবি আপলোড করার সময় ক্যাপশন বক্সে পেস্ট (Ctrl+V বা Long Press → Paste) করুন।</span>
        </p>
      </div>

      {/* Health Club Member Benefit & Consultation Promotion */}
      <Card className="border-primary/30 bg-gradient-to-br from-primary/5 via-card to-background overflow-hidden">
        <CardContent className="p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-2 text-primary">
            <Stethoscope className="w-5 h-5 shrink-0" />
            <h3 className="text-base sm:text-lg font-bold text-foreground">
              বডি বয়স কমাতে চান? রুটিন চেকআপ করান
            </h3>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            লাইফস্টাইল ও শারীরিক অভ্যাসের প্রভাব দূর করতে নিয়মিত চিকিৎসকের পরামর্শ এবং রুটিন রক্তের পরীক্ষা অত্যন্ত জরুরি। হেলথ ক্লাবের মেম্বার হয়ে ফেনী সদরের শীর্ষ বিশেষজ্ঞ চিকিৎসক ও পার্টনার ডায়াগনস্টিক সেন্টারে পান <span className="font-bold text-primary">১০-৩০% মেম্বার ছাড়</span>।
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              prefetch={false}
              href="/membership"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-primary hover:underline"
            >
              মেম্বারশিপ সুবিধা জানুন
              <ArrowRight className="w-4 h-4" />
            </Link>
            <span className="text-muted-foreground text-xs">•</span>
            <Link
              prefetch={false}
              href="/doctors"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-muted-foreground hover:text-foreground"
            >
              ফেনীর বিশেষজ্ঞ ডাক্তার তালিকা
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Disclaimer */}
      <p className="text-center text-xs text-muted-foreground">
        * দ্রষ্টব্য: এই ক্যালকুলেটরটি দৈনন্দিন অভ্যাসের ভিত্তিতে তৈরি একটি বিনোদনমূলক ও সচেতনতামূলক লাইফস্টাইল মূল্যায়ন টুল। এটি কোনো সরাসরি ক্লিনিক্যাল ডায়াগনস্টিক রিপোর্ট নয়।
      </p>
    </div>
  );
}
