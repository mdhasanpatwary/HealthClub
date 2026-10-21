import { CalendarCheck, PhoneCall, FileText, BadgePercent } from "lucide-react";

interface DepartmentChamberBookingGuideProps {
  departmentNameBn: string;
}

export function DepartmentChamberBookingGuide({
  departmentNameBn,
}: DepartmentChamberBookingGuideProps) {
  const steps = [
    {
      stepNumber: "১",
      title: "ডাক্তার ও চেম্বার শিডিউল নির্বাচন",
      desc: "ডিরেক্টরি থেকে ডাক্তারের শিক্ষাগত ডিগ্রি, অভিজ্ঞতা ও রোগী দেখার দিন-সময় (যেমন: শনি-বৃহস্পতি বা শুক্রবার) মিলিয়ে নিন।",
      icon: CalendarCheck,
      color: "text-primary bg-primary/10",
    },
    {
      stepNumber: "২",
      title: "সরাসরি চেম্বার ডেস্কে সিরিয়াল কল",
      desc: "'সিরিয়াল কল করুন' বাটনে চাপ দিয়ে সরাসরি সংশ্লিষ্ট ক্লিনিক বা হাসপাতাল কাউন্টারে কথা বলে কোনো মধ্যস্বত্বভোগী ছাড়া সিরিয়াল নম্বর নিশ্চিত করুন।",
      icon: PhoneCall,
      color: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10",
    },
    {
      stepNumber: "৩",
      title: "পূর্বের প্রেসক্রিপশন ও রিপোর্ট প্রস্তুতি",
      desc: "চেম্বারে যাওয়ার সময় রোগীর পূর্ববর্তী সকল প্রেসক্রিপশন, রক্ত বা রেডিওলজি রিপোর্ট এবং নিয়মিত ওষুধের তালিকা সাথে রাখুন।",
      icon: FileText,
      color: "text-blue-600 dark:text-blue-400 bg-blue-500/10",
    },
    {
      stepNumber: "৪",
      title: "ডায়াগনস্টিক টেস্টে ১০-৩০% মেম্বার ছাড়",
      desc: "ডাক্তার কোনো রক্ত পরীক্ষা বা আল্ট্রাসাউন্ড দিলে ফেনী সদরের পার্টনার ল্যাবে হেলথ ক্লাব ডিজিটাল কার্ড প্রদর্শন করে সরাসরি ১০-৩০% ছাড় নিন।",
      icon: BadgePercent,
      color: "text-amber-600 dark:text-amber-400 bg-amber-500/10",
    },
  ];

  return (
    <div
      id="dept-booking-guide"
      className="max-w-5xl mx-auto rounded-3xl bg-card border border-border/80 p-4 sm:p-6 shadow-xs space-y-4"
    >
      <div className="text-center sm:text-left space-y-1">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-bold uppercase tracking-wider">
          <span>চেম্বার নির্দেশিকা</span>
        </div>
        <h2 className="text-base sm:text-lg font-bold text-foreground font-heading">
          ফেনীতে {departmentNameBn} ডাক্তারের চেম্বার ও সিরিয়াল বুকিং নিয়মাবলী
        </h2>
        <p className="text-xs text-muted-foreground">
          সহজ ৪ ধাপে কোনো প্রকার দালাল বা অতিরিক্ত চার্জ ছাড়াই সিরিয়াল ও সেবা নিশ্চিত করুন
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
        {steps.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="p-3.5 rounded-2xl bg-muted/40 border border-border/60 flex flex-col justify-between space-y-2 relative"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`h-9 w-9 rounded-xl ${item.color} flex items-center justify-center shrink-0`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-background border border-border text-muted-foreground">
                  ধাপ {item.stepNumber}
                </span>
              </div>
              <div className="space-y-1">
                <h3 className="text-xs sm:text-sm font-bold text-foreground leading-snug">
                  {item.title}
                </h3>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
