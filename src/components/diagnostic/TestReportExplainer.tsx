"use client";

import { useState, useMemo } from "react";
import {
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Calculator,
} from "lucide-react";
import { DiagnosticTestReport, ReportParameter } from "@/data/diagnosticTestReportsData";

interface TestReportExplainerProps {
  report: DiagnosticTestReport;
}

export function TestReportExplainer({ report }: TestReportExplainerProps) {
  const [selectedParamId, setSelectedParamId] = useState<string>(
    report.parameters[0]?.id || ""
  );
  const [gender, setGender] = useState<"male" | "female" | "child">("male");
  const [inputValue, setInputValue] = useState<string>("");

  const currentParam: ReportParameter | undefined = useMemo(() => {
    return report.parameters.find((p) => p.id === selectedParamId) || report.parameters[0];
  }, [report.parameters, selectedParamId]);

  // Evaluated status
  const evaluation = useMemo(() => {
    if (!currentParam || inputValue === "" || isNaN(Number(inputValue))) {
      return null;
    }

    const val = parseFloat(inputValue);
    const min = currentParam.normalMin ?? 0;
    const max = currentParam.normalMax ?? 999999;
    const critLow = currentParam.criticalLow;
    const critHigh = currentParam.criticalHigh;

    // Critical low
    if (critLow !== undefined && val < critLow) {
      return {
        status: "critical",
        titleBn: "উদ্বেগজনক কম মান (Critical Low)",
        color: "bg-red-500/15 text-red-700 dark:text-red-400 border-red-500/30",
        badgeBg: "bg-red-600 text-white",
        message: currentParam.lowMeaningBn,
        urgent: true,
      };
    }

    // Critical high
    if (critHigh !== undefined && val > critHigh) {
      return {
        status: "critical",
        titleBn: "উদ্বেগজনক উচ্চ মান (Critical High)",
        color: "bg-red-500/15 text-red-700 dark:text-red-400 border-red-500/30",
        badgeBg: "bg-red-600 text-white",
        message: currentParam.highMeaningBn,
        urgent: true,
      };
    }

    // High
    if (val > max) {
      return {
        status: "high",
        titleBn: "স্বাভাবিকের চেয়ে বেশি (High / Elevated)",
        color: "bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30",
        badgeBg: "bg-amber-600 text-white",
        message: currentParam.highMeaningBn,
        urgent: false,
      };
    }

    // Low
    if (val < min) {
      return {
        status: "low",
        titleBn: "স্বাভাবিকের চেয়ে কম (Low)",
        color: "bg-blue-500/15 text-blue-800 dark:text-blue-300 border-blue-500/30",
        badgeBg: "bg-blue-600 text-white",
        message: currentParam.lowMeaningBn,
        urgent: false,
      };
    }

    // Normal
    return {
      status: "normal",
      titleBn: "স্বাভাবিক সুস্থ মাত্রা (Normal Range)",
      color: "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/30",
      badgeBg: "bg-emerald-600 text-white",
      message: "আপনার এই প্যারামিটারের মান স্ট্যান্ডার্ড চিকিৎসা নির্দেশিকা অনুযায়ী সম্পূর্ণ স্বাভাবিক সীমার মধ্যে রয়েছে।",
      urgent: false,
    };
  }, [currentParam, inputValue]);

  if (!currentParam) return null;

  return (
    <div className="rounded-3xl border border-primary/20 bg-linear-to-b from-card via-card to-primary/5 p-5 sm:p-7 shadow-xs space-y-6">
      {/* Title & Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary border border-primary/20">
            <Calculator className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-foreground">
              ইন্টারঅ্যাক্টিভ ল্যাব রিপোর্ট ভ্যালু চেকার
            </h3>
            <p className="text-xs text-muted-foreground">
              রিপোর্টের মান বসিয়ে তাৎক্ষণিক স্বাভাবিক ও ঝুঁকিপূর্ণ স্ট্যাটাস যাচাই করুন
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 self-start sm:self-auto">
          <Sparkles className="h-3.5 w-3.5" />
          <span>স্মার্ট ইন্টারপ্রিটেশন</span>
        </span>
      </div>

      {/* Parameter Selector (if multiple) */}
      {report.parameters.length > 1 && (
        <fieldset className="space-y-1.5 border-none p-0 m-0">
          <legend className="text-xs font-semibold text-foreground">
            টেস্ট প্যারামিটার নির্বাচন করুন:
          </legend>
          <div role="radiogroup" aria-label="টেস্ট প্যারামিটার নির্বাচন করুন" className="flex flex-wrap gap-2">
            {report.parameters.map((param) => (
              <button
                key={param.id}
                type="button"
                role="radio"
                aria-checked={selectedParamId === param.id}
                onClick={() => {
                  setSelectedParamId(param.id);
                  setInputValue("");
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary ${
                  selectedParamId === param.id
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "bg-muted/80 hover:bg-muted text-muted-foreground border border-border/70"
                }`}
              >
                {param.nameBn}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {/* Demographic Profile & Value Input */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Gender / Demographic */}
        <fieldset className="space-y-1.5 border-none p-0 m-0">
          <legend className="text-xs font-semibold text-foreground">
            রোগীর ক্যাটাগরি:
          </legend>
          <div role="radiogroup" aria-label="রোগীর ক্যাটাগরি" className="grid grid-cols-3 gap-2">
            {(
              [
                { id: "male", labelBn: "পুরুষ (Male)" },
                { id: "female", labelBn: "নারী (Female)" },
                { id: "child", labelBn: "শিশু (Child)" },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={gender === item.id}
                onClick={() => setGender(item.id)}
                className={`py-2 px-2 text-center rounded-xl text-xs font-bold transition-colors cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary ${
                  gender === item.id
                    ? "bg-foreground text-background shadow-xs"
                    : "bg-muted/70 hover:bg-muted text-foreground border border-border/70"
                }`}
              >
                {item.labelBn}
              </button>
            ))}
          </div>
        </fieldset>

        {/* Input Field */}
        <div className="space-y-1.5">
          <label htmlFor="test-report-value-input" className="text-xs font-semibold text-foreground flex justify-between cursor-pointer">
            <span>আপনার রিপোর্টের সংখ্যা মান লিখুন:</span>
            <span className="text-muted-foreground font-mono">একক: {currentParam.unit}</span>
          </label>
          <div className="relative">
            <input
              id="test-report-value-input"
              type="number"
              step="any"
              placeholder={`যেমন: ${currentParam.normalMin ?? 5}`}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl border border-input bg-background text-foreground font-mono text-base focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary/40 focus:border-primary"
            />
            {inputValue && (
              <button
                type="button"
                onClick={() => setInputValue("")}
                className="absolute right-3 top-3 text-muted-foreground hover:text-foreground cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                title="মুছে ফেলুন"
                aria-label="মান মুছে ফেলুন"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Quick Presets (if available) */}
      {currentParam.presets && currentParam.presets.length > 0 && (
        <div className="space-y-1.5 pt-1">
          <span className="text-xs text-muted-foreground font-medium">
            বা দ্রুত যাচাই করতে ক্লিক করুন:
          </span>
          <div className="flex flex-wrap gap-2">
            {currentParam.presets.map((preset, pIdx) => (
              <button
                key={pIdx}
                type="button"
                onClick={() => setInputValue(String(preset.value))}
                aria-pressed={inputValue === String(preset.value)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-background hover:bg-muted border border-border/80 transition-colors cursor-pointer focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span>{preset.labelBn}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Normal Range Reference Banner */}
      <div className="rounded-xl p-3 bg-muted/60 border border-border/60 text-xs flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-bold text-foreground">স্বাভাবিক মাত্রা: </span>
          <span className="text-foreground font-mono font-semibold">
            {gender === "male"
              ? currentParam.maleRange
              : gender === "female"
              ? currentParam.femaleRange
              : currentParam.childRange || currentParam.maleRange}
          </span>
        </div>
        <span className="text-[11px] text-muted-foreground">নমুনা: {currentParam.specimen}</span>
      </div>

      {/* Evaluation Result Card */}
      {evaluation && (
        <div className={`rounded-2xl border p-4.5 space-y-3 transition-all ${evaluation.color}`}>
          <div className="flex items-center justify-between">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${evaluation.badgeBg}`}
            >
              {evaluation.status === "normal" && <CheckCircle2 className="h-3.5 w-3.5" />}
              {evaluation.status === "low" && <AlertCircle className="h-3.5 w-3.5" />}
              {evaluation.status === "high" && <AlertTriangle className="h-3.5 w-3.5" />}
              {evaluation.status === "critical" && <AlertTriangle className="h-3.5 w-3.5 animate-pulse" />}
              <span>{evaluation.titleBn}</span>
            </span>

            <span className="text-xs font-mono font-bold">
              ইনপুট: {inputValue} {currentParam.unit}
            </span>
          </div>

          <p className="text-xs sm:text-sm font-medium leading-relaxed">
            {evaluation.message}
          </p>

          {evaluation.urgent && (
            <div className="pt-2 border-t border-red-500/30 flex items-center gap-2 text-xs font-bold text-red-800 dark:text-red-300">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>
                সতর্কতা: এটি একটি ঝুঁকিপূর্ণ মান। নিজে ওষুধ পরিবর্তন না করে অবিলম্বে একজন বিশেষজ্ঞ ডাক্তার দেখান।
              </span>
            </div>
          )}
        </div>
      )}

      {/* Educational Disclaimer */}
      <div className="text-[11px] text-muted-foreground flex items-center gap-1.5 pt-1">
        <HelpCircle className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
        <span>
          অনলাইন ইন্টারপ্রিটেশন নির্দেশিকা শুধুমাত্র তথ্য ও প্রাথমিক সচেতনতার জন্য। যেকোনো চিকিৎসার সিদ্ধান্ত সংশ্লিষ্ট রেজিস্টার্ড চিকিৎসকের প্রেসক্রিপশন অনুযায়ী নিন।
        </span>
      </div>
    </div>
  );
}
