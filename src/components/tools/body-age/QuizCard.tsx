"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, RotateCcw } from "lucide-react";
import { QuizQuestion } from "./types";
import { toBanglaNums } from "@/lib/utils";

interface QuizCardProps {
  currentQuestionIndex: number;
  totalQuestions: number;
  question: QuizQuestion;
  selectedOptionId: string | undefined;
  onSelectOption: (optionId: string) => void;
  onReset: () => void;
}

export default function QuizCard({
  currentQuestionIndex,
  totalQuestions,
  question,
  selectedOptionId,
  onSelectOption,
  onReset,
}: QuizCardProps) {
  const progressPercent = Math.round(((currentQuestionIndex + 1) / totalQuestions) * 100);

  return (
    <Card className="border-border/70 shadow-lg bg-card/95 backdrop-blur-xs overflow-hidden">
      {/* Top Progress bar */}
      <div className="w-full bg-muted/60 h-2">
        <div
          className="bg-primary h-2 transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <CardContent className="p-4 sm:p-6 md:p-8 space-y-5">
        {/* Header with question counter, progress, and Reset button */}
        <div className="flex items-center justify-between gap-2">
          <Badge
            variant="outline"
            className="text-xs font-semibold px-2.5 py-0.5 bg-primary/5 text-primary border-primary/20"
          >
            প্রশ্ন {toBanglaNums(currentQuestionIndex + 1)} / {toBanglaNums(totalQuestions)}
          </Badge>
          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground font-medium">
              অগ্রগতি: {toBanglaNums(progressPercent)}%
            </span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onReset}
              className="text-xs text-muted-foreground hover:text-rose-500 hover:bg-rose-500/10 gap-1 h-7 px-2"
              title="নতুন করে শুরু করুন"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              রিসেট
            </Button>
          </div>
        </div>

        {/* Question Titles */}
        <div className="space-y-1.5">
          <h2 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight leading-snug">
            {question.titleBn}
          </h2>
          <p className="text-sm text-muted-foreground">{question.subtitleBn}</p>
        </div>

        {/* Options Grid (Clicking auto-advances to next question) */}
        <div className="space-y-3 pt-1">
          {question.options.map((option) => {
            const isSelected = selectedOptionId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onSelectOption(option.id)}
                className={`w-full text-left p-3.5 sm:p-4 rounded-xl border-2 transition-all duration-150 flex items-start gap-3.5 sm:gap-4 active:scale-[0.99] cursor-pointer ${
                  isSelected
                    ? "border-primary bg-primary/10 shadow-xs ring-2 ring-primary/40"
                    : "border-border/70 bg-card hover:bg-muted/50 hover:border-primary/50"
                }`}
              >
                {/* Emoji Avatar */}
                <div
                  className={`shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-lg flex items-center justify-center text-xl sm:text-2xl transition-colors ${
                    isSelected ? "bg-primary/20" : "bg-muted"
                  }`}
                >
                  {option.emoji}
                </div>

                {/* Option text */}
                <div className="flex-1 min-w-0 pr-1">
                  <p
                    className={`text-sm sm:text-base font-bold leading-snug ${
                      isSelected ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {option.labelBn}
                  </p>
                  {option.subLabelBn && (
                    <p className="text-xs text-muted-foreground mt-0.5 leading-normal">
                      {option.subLabelBn}
                    </p>
                  )}
                </div>

                {/* Selection Check Indicator */}
                <div className="shrink-0 mt-0.5">
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                      isSelected
                        ? "border-primary bg-primary text-white scale-110"
                        : "border-muted-foreground/30 bg-background"
                    }`}
                  >
                    {isSelected && <CheckCircle2 className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Helper Tip */}
        <p className="text-[11px] text-muted-foreground text-center pt-2 border-t border-border/40">
          💡 অপশনে চাপলেই স্বয়ংক্রিয়ভাবে পরবর্তী প্রশ্ন আসবে। নতুন করে শুরু করতে উপরে <strong>রিসেট</strong> চাপুন।
        </p>
      </CardContent>
    </Card>
  );
}

