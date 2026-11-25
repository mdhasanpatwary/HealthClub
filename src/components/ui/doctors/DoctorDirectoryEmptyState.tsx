import { Stethoscope } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getDoctorDayFilterLabel, DoctorDayFilter } from "@/lib/dateUtils";

interface DoctorDirectoryEmptyStateProps {
  selectedDay: DoctorDayFilter;
  todayNameBn: string;
  onReset: () => void;
}

export function DoctorDirectoryEmptyState({
  selectedDay,
  todayNameBn,
  onReset,
}: DoctorDirectoryEmptyStateProps) {
  return (
    <Card className="p-8 sm:p-12 text-center rounded-3xl border-dashed border-2 border-border/80 bg-muted/10">
      <Stethoscope className="h-12 w-12 mx-auto text-muted-foreground/50 mb-3" />
      <h3 className="font-heading font-bold text-base sm:text-lg text-secondary dark:text-white mb-1">
        কোনো ডাক্তার পাওয়া যায়নি
      </h3>
      <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto mb-4">
        {selectedDay === "today"
          ? `আজ (${todayNameBn}) আপনার ফিল্টারের সাথে মিলে এমন কোনো ডাক্তারের চেম্বার পাওয়া যায়নি। অন্যান্য দিন বা বিভাগে দেখতে ফিল্টার মুছুন।`
          : selectedDay !== "all"
          ? `${getDoctorDayFilterLabel(selectedDay, todayNameBn)} আপনার ফিল্টারের সাথে মিলে এমন কোনো ডাক্তারের চেম্বার পাওয়া যায়নি। অন্যান্য দিন বা বিভাগে দেখতে ফিল্টার মুছুন।`
          : "অনুগ্রহ করে অন্য কোনো কি-ওয়ার্ড, বিভাগ বা চেম্বার দিয়ে পুনরায় চেষ্টা করুন।"}
      </p>
      <Button
        variant="outline"
        size="sm"
        onClick={onReset}
        className="rounded-xl cursor-pointer"
      >
        ফিল্টার রিসেট করুন
      </Button>
    </Card>
  );
}
