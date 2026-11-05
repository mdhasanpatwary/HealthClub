export interface OvulationResult {
  ovulationDate: Date;
  fertileWindowStart: Date;
  fertileWindowEnd: Date;
  peakFertileStart: Date;
  peakFertileEnd: Date;
  nextPeriodDate: Date;
  pregnancyTestDate: Date;
  estimatedDueDate: Date;
  cycleLength: number;
  daysUntilOvulation: number;
  isOvulationPast: boolean;
}

export interface CyclePrediction {
  cycleNumber: number;
  monthNameBn: string;
  fertileWindowBn: string;
  ovulationDateBn: string;
  nextPeriodBn: string;
  startDate: Date;
  ovulationDate: Date;
}

export interface OvulationSymptom {
  titleBn: string;
  titleEn: string;
  descriptionBn: string;
  badgeBn: string;
  iconName: "Droplet" | "Thermometer" | "Heart" | "Sparkles";
}

export const OVULATION_SYMPTOMS: OvulationSymptom[] = [
  {
    titleBn: "সারভাইকাল মিউকাস পরিবর্তন",
    titleEn: "Cervical Mucus Changes",
    descriptionBn: "ডিম্বস্ফোটনের সময়ে জরায়ুমুখের স্রাব ডিমের সাদা অংশের মতো স্বচ্ছ, পাতলা, পিচ্ছিল ও স্থিতিস্থাপক (Stretchy) হয়ে যায়, যা শুক্রাণু বেঁচে থাকতে সাহায্য করে।",
    badgeBn: "প্রধান লক্ষণ",
    iconName: "Droplet",
  },
  {
    titleBn: "শরীরের ভিত্তি তাপমাত্রা (BBT) বৃদ্ধি",
    titleEn: "Basal Body Temperature Shift",
    descriptionBn: "ওভুলেশনের পর প্রোজেস্টেরন হরমোনের কারণে সকালে ঘুম ভাঙার সাথে সাথে শরীরের বেসাল তাপমাত্রা ০.৫ থেকে ১.০ ডিগ্রি ফারেনহাইট সামান্য বৃদ্ধি পায়।",
    badgeBn: "তাপমাত্রা ট্র্যাকিং",
    iconName: "Thermometer",
  },
  {
    titleBn: "তলপেটে মৃদু ব্যথা (মিটেলস্মার্জ)",
    titleEn: "Mittelschmerz Pain",
    descriptionBn: "ডিম্বাশয় থেকে ডিম্বাণু নির্গমনের মুহূর্তে প্রায় ২০% নারী তলপেটের একপাশে হালকা টান বা মৃদু চিনচিন ব্যথা অনুভব করতে পারেন।",
    badgeBn: "শারীরিক অনুভূতি",
    iconName: "Heart",
  },
  {
    titleBn: "এলএইচ (LH) হরমোন বৃদ্ধি ও কিট পজিটিভ",
    titleEn: "Luteinizing Hormone Surge",
    descriptionBn: "ওভুলেশনের ২৪-৩৬ ঘণ্টা আগে রক্তে ও প্রস্রাবে এলএইচ হরমোনের মাত্রা দ্রুত বাড়ে। হোম ওভুলেশন প্রেডিক্টর কিট (OPK) দিয়ে এটি সহজেই শনাক্ত করা যায়।",
    badgeBn: "ল্যাব ও কিট টেস্ট",
    iconName: "Sparkles",
  },
];

export const CYCLE_LENGTH_REFERENCE_TABLE = [
  { cycleLength: 22, ovulationDay: 8, fertileRangeBn: "দিন ৩ - দিন ৯", descriptionBn: "সংক্ষিপ্ত চক্র" },
  { cycleLength: 24, ovulationDay: 10, fertileRangeBn: "দিন ৫ - দিন ১১", descriptionBn: "সংক্ষিপ্ত চক্র" },
  { cycleLength: 26, ovulationDay: 12, fertileRangeBn: "দিন ৭ - দিন ১৩", descriptionBn: "স্বাভাবিক চক্র" },
  { cycleLength: 28, ovulationDay: 14, fertileRangeBn: "দিন ৯ - দিন ১৫", descriptionBn: "আদর্শ স্বাভাবিক চক্র" },
  { cycleLength: 30, ovulationDay: 16, fertileRangeBn: "দিন ১১ - দিন ১৭", descriptionBn: "স্বাভাবিক চক্র" },
  { cycleLength: 32, ovulationDay: 18, fertileRangeBn: "দিন ১৩ - দিন ১৯", descriptionBn: "দীর্ঘ চক্র" },
  { cycleLength: 34, ovulationDay: 20, fertileRangeBn: "দিন ১৫ - দিন ২১", descriptionBn: "দীর্ঘ চক্র" },
  { cycleLength: 36, ovulationDay: 22, fertileRangeBn: "দিন ১৭ - দিন ২৩", descriptionBn: "দীর্ঘ চক্র" },
];

export function calculateOvulation(lmp: Date, cycleLength: number = 28): OvulationResult {
  const safeCycle = Math.max(20, Math.min(45, cycleLength));
  // In a standard cycle, luteal phase is 14 days; ovulation is (cycleLength - 14) days after LMP
  const ovulationDayOffset = safeCycle - 14;

  const ovulationDate = new Date(lmp.getTime() + ovulationDayOffset * 24 * 60 * 60 * 1000);
  const fertileWindowStart = new Date(ovulationDate.getTime() - 5 * 24 * 60 * 60 * 1000);
  const fertileWindowEnd = new Date(ovulationDate.getTime() + 1 * 24 * 60 * 60 * 1000);

  const peakFertileStart = new Date(ovulationDate.getTime() - 1 * 24 * 60 * 60 * 1000);
  const peakFertileEnd = new Date(ovulationDate.getTime());

  const nextPeriodDate = new Date(lmp.getTime() + safeCycle * 24 * 60 * 60 * 1000);
  const pregnancyTestDate = new Date(nextPeriodDate.getTime() + 1 * 24 * 60 * 60 * 1000);
  // Conception typically on ovulation day; Gestation is 266 days from conception
  const estimatedDueDate = new Date(ovulationDate.getTime() + 266 * 24 * 60 * 60 * 1000);

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffTime = ovulationDate.getTime() - today.getTime();
  const daysUntilOvulation = Math.round(diffTime / (24 * 60 * 60 * 1000));
  const isOvulationPast = daysUntilOvulation < 0;

  return {
    ovulationDate,
    fertileWindowStart,
    fertileWindowEnd,
    peakFertileStart,
    peakFertileEnd,
    nextPeriodDate,
    pregnancyTestDate,
    estimatedDueDate,
    cycleLength: safeCycle,
    daysUntilOvulation,
    isOvulationPast,
  };
}

export function generateUpcomingCycles(
  lmp: Date,
  cycleLength: number = 28,
  count: number = 4
): CyclePrediction[] {
  const safeCycle = Math.max(20, Math.min(45, cycleLength));
  const predictions: CyclePrediction[] = [];

  for (let i = 1; i <= count; i++) {
    const cycleLmp = new Date(lmp.getTime() + (i - 1) * safeCycle * 24 * 60 * 60 * 1000);
    const ovResult = calculateOvulation(cycleLmp, safeCycle);

    const monthNameBn = ovResult.ovulationDate.toLocaleDateString("bn-BD", {
      month: "long",
      year: "numeric",
    });

    const fertileStartBn = ovResult.fertileWindowStart.toLocaleDateString("bn-BD", {
      day: "numeric",
      month: "short",
    });
    const fertileEndBn = ovResult.fertileWindowEnd.toLocaleDateString("bn-BD", {
      day: "numeric",
      month: "short",
    });

    const ovulationDateBn = ovResult.ovulationDate.toLocaleDateString("bn-BD", {
      day: "numeric",
      month: "long",
      weekday: "long",
    });

    const nextPeriodBn = ovResult.nextPeriodDate.toLocaleDateString("bn-BD", {
      day: "numeric",
      month: "short",
    });

    predictions.push({
      cycleNumber: i,
      monthNameBn,
      fertileWindowBn: `${fertileStartBn} - ${fertileEndBn}`,
      ovulationDateBn,
      nextPeriodBn,
      startDate: cycleLmp,
      ovulationDate: ovResult.ovulationDate,
    });
  }

  return predictions;
}

