"use client";

import { useState, useRef, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";
import { QUIZ_QUESTIONS } from "./questions";
import { calculateBodyAge } from "./calculation";
import { UserAnswers, BodyAgeResult } from "./types";
import QuizCard from "./QuizCard";
import ResultView from "./ResultView";
import { trackEvent } from "@/lib/analytics";

type Step = "welcome" | "quiz" | "result";

export function parseBanglaOrEnglishInt(val: string | number): number {
  if (typeof val === "number") return isNaN(val) ? 0 : val;
  if (!val) return 0;
  const banglaToEnglishMap: Record<string, string> = {
    "০": "0", "১": "1", "২": "2", "৩": "3", "৪": "4",
    "৫": "5", "৬": "6", "৭": "7", "৮": "8", "৯": "9",
  };
  const normalized = val.toString().replace(/[০-৯]/g, (d) => banglaToEnglishMap[d] || d);
  const parsed = parseInt(normalized.replace(/[^0-9]/g, ""), 10);
  return isNaN(parsed) ? 0 : parsed;
}

export default function BodyAgeCalculator() {
  const [step, setStep] = useState<Step>("welcome");
  const [name, setName] = useState("");
  const [ageInput, setAgeInput] = useState("30");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<BodyAgeResult | null>(null);

  const autoNextTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Clean up any pending timer when unmounting
  useEffect(() => {
    return () => {
      if (autoNextTimerRef.current) {
        clearTimeout(autoNextTimerRef.current);
      }
    };
  }, []);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAge = parseBanglaOrEnglishInt(ageInput);
    if (!parsedAge || parsedAge < 12 || parsedAge > 95) {
      toast.error("অনুগ্রহ করে একটি সঠিক বয়স দিন (১২ থেকে ৯৫ এর মধ্যে)");
      return;
    }

    if (autoNextTimerRef.current) {
      clearTimeout(autoNextTimerRef.current);
    }
    setStep("quiz");
    setCurrentQuestionIndex(0);
  };

  const handleSelectOption = (optionId: string) => {
    const currentQuestion = QUIZ_QUESTIONS[currentQuestionIndex];
    const newAnswers = {
      ...answers,
      [currentQuestion.id]: optionId,
    };
    setAnswers(newAnswers);

    // Clear any previous timer to prevent double-skipping
    if (autoNextTimerRef.current) {
      clearTimeout(autoNextTimerRef.current);
    }

    // Auto advance to next question after 300ms so user gets clear visual selection feedback
    autoNextTimerRef.current = setTimeout(() => {
      if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
        setCurrentQuestionIndex((prev) => prev + 1);
      } else {
        // Last question! Calculate result automatically
        const parsedAge = parseBanglaOrEnglishInt(ageInput) || 30;
        const userAnswers: UserAnswers = {
          name: name.trim(),
          realAge: parsedAge,
          answers: newAnswers,
        };
        const finalResult = calculateBodyAge(userAnswers);
        setResult(finalResult);
        setStep("result");

        trackEvent("health_tool_used", {
          tool_name: "body_age",
          result_status: finalResult.archetypeTitleBn,
        });
      }
    }, 300);
  };

  const handleReset = () => {
    if (autoNextTimerRef.current) {
      clearTimeout(autoNextTimerRef.current);
    }
    setStep("welcome");
    setCurrentQuestionIndex(0);
    setAnswers({});
    setResult(null);
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6">
      {step === "welcome" && (
        <Card className="border-border/70 shadow-lg bg-card/95 backdrop-blur-xs overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-600 to-teal-700 p-6 sm:p-8 text-white relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none" />
            <div className="space-y-3 relative z-10">
              <Badge className="bg-white/20 hover:bg-white/30 text-white border-white/30 text-xs font-bold gap-1 px-3 py-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                ফ্রি ভাইরাল লাইফস্টাইল টেস্ট
              </Badge>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
                আপনার লাইফস্টাইল অনুযায়ী বডি বয়স কত?
              </h2>
              <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-2xl">
                এনআইডির বয়স তো সবাই জানে! কিন্তু রাত জাগা, পানি না খাওয়া আর সারাদিন চায়ের কাপে চুমুক দেওয়ার পর শরীরের ভেতর বয়স কত দাঁড়িয়েছে? মাত্র ১ মিনিটের মজার কুইজে জানুন।
              </p>
            </div>
          </div>

          <CardContent className="p-5 sm:p-8">
            <form onSubmit={handleStart} className="space-y-5">
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="user-name" className="text-sm font-bold text-foreground">
                    আপনার নাম / ডাকনাম (সোশ্যাল কার্ডে বড় করে থাকবে)
                  </Label>
                  <Input
                    id="user-name"
                    type="text"
                    placeholder="যেমন: তানভীর আহমেদ / সুমাইয়া"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    maxLength={35}
                    className="h-11 text-base"
                  />
                  <span className="text-xs text-muted-foreground">
                    (কার্ডে আপনার নাম উজ্জ্বলভাবে ফোকাস করে দেখানো হবে)
                  </span>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="real-age" className="text-sm font-bold text-foreground">
                    আপনার আসল বয়স (বছরে) <span className="text-rose-500">*</span>
                  </Label>
                  <Input
                    id="real-age"
                    type="text"
                    inputMode="numeric"
                    required
                    placeholder="যেমন: 31 বা ৩১"
                    value={ageInput}
                    onChange={(e) => setAgeInput(e.target.value)}
                    className="h-11 text-base font-semibold"
                  />
                  <span className="text-xs text-muted-foreground">
                    (ইংরেজি বা বাংলা যেকোনো সংখ্যায় লিখতে পারেন, যেমন: ৩১ বা 31)
                  </span>
                </div>
              </div>

              {/* Highlights feature boxes */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-muted/40 border border-border/50 text-center space-y-1">
                  <div className="text-xl">⏱️</div>
                  <p className="text-xs font-bold text-foreground">১ মিনিটের কুইজ</p>
                  <p className="text-[11px] text-muted-foreground">৭টি বাস্তব ও মজার প্রশ্ন</p>
                </div>
                <div className="p-3 rounded-xl bg-muted/40 border border-border/50 text-center space-y-1">
                  <div className="text-xl">📸</div>
                  <p className="text-xs font-bold text-foreground">১-ক্লিক স্টোরি কার্ড</p>
                  <p className="text-[11px] text-muted-foreground">ফেসবুক ও ইনস্টাগ্রামের জন্য</p>
                </div>
                <div className="p-3 rounded-xl bg-muted/40 border border-border/50 text-center space-y-1">
                  <div className="text-xl">🏆</div>
                  <p className="text-xs font-bold text-foreground">লাইফস্টাইল অবতার</p>
                  <p className="text-[11px] text-muted-foreground">ক্যাকটাস নাকি সন্ন্যাসী?</p>
                </div>
              </div>

              <div className="pt-3">
                <Button
                  type="submit"
                  size="lg"
                  className="w-full text-base font-bold bg-primary hover:bg-primary/90 text-white h-12 gap-2 shadow-md"
                >
                  কুইজ শুরু করুন
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {step === "quiz" && (
        <QuizCard
          currentQuestionIndex={currentQuestionIndex}
          totalQuestions={QUIZ_QUESTIONS.length}
          question={QUIZ_QUESTIONS[currentQuestionIndex]}
          selectedOptionId={answers[QUIZ_QUESTIONS[currentQuestionIndex].id]}
          onSelectOption={handleSelectOption}
          onReset={handleReset}
        />
      )}

      {step === "result" && result && (
        <ResultView result={result} onReset={handleReset} />
      )}
    </div>
  );
}
