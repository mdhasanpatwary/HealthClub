import { QUIZ_QUESTIONS } from "./questions";
import { UserAnswers, BodyAgeResult, MetricPill } from "./types";
import { toBanglaNums } from "@/lib/utils";

export function calculateBodyAge(userAnswers: UserAnswers): BodyAgeResult {
  const realAge = Math.max(15, Math.min(85, userAnswers.realAge || 25));
  let totalImpact = 0;

  const traitSelections: Record<string, string> = {};

  QUIZ_QUESTIONS.forEach((q) => {
    const selectedOptionId = userAnswers.answers[q.id];
    const option = q.options.find((opt) => opt.id === selectedOptionId);
    if (option) {
      totalImpact += option.ageImpact;
      traitSelections[option.trait] = option.id;
    }
  });

  // Calibrate age adjustment:
  // If healthy: max reduction is -5 years (biologically realistic)
  // If unhealthy: penalty can range up to +22 years
  const ageDiff = totalImpact < 0 ? Math.max(-5, totalImpact) : Math.min(22, totalImpact);
  const bodyAge = Math.max(16, Math.min(88, realAge + ageDiff));

  // Determine Primary Traits & Metrics
  const metrics: MetricPill[] = [];

  // 1. Water metric
  if (traitSelections.water === "cactus") {
    metrics.push({
      label: "পানি পান",
      value: "মরুভূমির খরা (জরুরি রিচার্জ দরকার)",
      status: "danger",
      emoji: "🌵",
    });
  } else if (traitSelections.water === "hydrated_pro") {
    metrics.push({
      label: "পানি পান",
      value: "হাইড্রেশন চ্যাম্পিয়ন (২-৩ লিটার)",
      status: "good",
      emoji: "💧",
    });
  } else {
    metrics.push({
      label: "পানি পান",
      value: "চলনসই (আরেকটু বাড়ানো ভালো)",
      status: "warning",
      emoji: "🚰",
    });
  }

  // 2. Tea metric
  if (traitSelections.tea === "tea_addict") {
    metrics.push({
      label: "রক্তে চা",
      value: "৮৫% লিকার ও চিনি কনসেন্ট্রেশন",
      status: "danger",
      emoji: "☕",
    });
  } else if (traitSelections.tea === "green_tea") {
    metrics.push({
      label: "চা অভ্যাস",
      value: "জিরো সুগার / অ্যান্টিঅক্সিডেন্ট",
      status: "good",
      emoji: "🍵",
    });
  } else {
    metrics.push({
      label: "চা অভ্যাস",
      value: "নরমাল মাত্রা (১-২ কাপ)",
      status: "good",
      emoji: "🫖",
    });
  }

  // 3. Sleep metric
  if (traitSelections.sleep === "night_owl") {
    metrics.push({
      label: "ঘুমের শিডিউল",
      value: "প্যাঁচার সমকক্ষ (রাত ৩টায় ঘুম)",
      status: "danger",
      emoji: "🦉",
    });
  } else if (traitSelections.sleep === "deep_sleep") {
    metrics.push({
      label: "ঘুমের শিডিউল",
      value: "শান্ত ও গভীর ঘুম (৭-৮ ঘণ্টা)",
      status: "good",
      emoji: "🌅",
    });
  } else {
    metrics.push({
      label: "ঘুমের শিডিউল",
      value: "মাঝারি রুটিন (৬ ঘণ্টা)",
      status: "warning",
      emoji: "😴",
    });
  }

  // 4. Posture & Joints metric
  if (traitSelections.posture === "shrimp_posture" || traitSelections.stairs === "oxygen_needed") {
    metrics.push({
      label: "মেরুদণ্ড ও পিঠ",
      value: "কুঁজো চিংড়ি মোড (পেনশনের অপেক্ষায়)",
      status: "danger",
      emoji: "🦐",
    });
  } else {
    metrics.push({
      label: "শারীরিক দম",
      value: "সচল ও কর্মক্ষম",
      status: "good",
      emoji: "⚡",
    });
  }

  // Archetype & Verdict Selection
  let archetypeTitleBn = "";
  let archetypeSubtitleBn = "";
  let archetypeBadgeBn = "";
  let archetypeEmoji = "👴";
  let funVerdictBn = "";
  let doctorFunAdviceBn = "";

  if (ageDiff <= -1) {
    archetypeTitleBn = "চিরসবুজ ফিটনেস সন্ন্যাসী";
    archetypeSubtitleBn = "আসল বয়সের চেয়েও শরীর তরুণ ও তরতাজা!";
    archetypeBadgeBn = "লেভেল: অলিম্পিক গ্রেড ফিটনেস 🏆";
    archetypeEmoji = "🧘‍♂️";
    funVerdictBn = `আপনার আসল বয়স ${toBanglaNums(realAge)} বছর হলেও অভ্যাসের গুণে শরীরের বয়স মাত্র ${toBanglaNums(bodyAge)} বছর (${toBanglaNums(Math.abs(ageDiff))} বছর তরুণ)! এই যুগে এমন ব্যালেন্সড রুটিন সত্যিই দারুণ।`;
    doctorFunAdviceBn = "অসাধারণ! আপনার মতো মানুষ এখন বিরল। এই রুটিন ধরে রাখুন আর বন্ধুদের একটু পানি খাওয়ার পরামর্শ দিন!";
  } else if (ageDiff >= 14) {
    if (traitSelections.water === "cactus" && traitSelections.tea === "tea_addict") {
      archetypeTitleBn = "চা-চালিত মরুভূমির ক্যাকটাস";
      archetypeSubtitleBn = "শরীরে পানির বদলে দুধ-চা আর শিরায় লিকার!";
      archetypeBadgeBn = "লেভেল: ফুল টাইম চাখোর প্রো ম্যাক্স ☕";
      archetypeEmoji = "🌵";
      funVerdictBn = `বয়স এনআইডিতে ${toBanglaNums(realAge)} বছর, কিন্তু দেহের ভেতর বয়স গিয়ে ঠেকেছে ${toBanglaNums(bodyAge)} বছরে! পানি না খেয়ে শুধু চা খেয়ে বেঁচে থাকার এক অনন্য নজির গড়েছেন আপনি।`;
      doctorFunAdviceBn = "জরুরি প্রেসক্রিপশন: চায়ের কাপ নামিয়ে এক্ষুনি ১ বোতল পানি খান, না হলে কিডনি আপনাকে নোটিশ পাঠাবে!";
    } else if (traitSelections.sleep === "night_owl") {
      archetypeTitleBn = "ডিজিটাল প্যাঁচা ও রিলস যোদ্ধা";
      archetypeSubtitleBn = "রাত যত গভীর হয়, ফেসবুকের রিলস তত রঙিন হয়!";
      archetypeBadgeBn = "লেভেল: নিশাচর জম্বি 🦉";
      archetypeEmoji = "🦉";
      funVerdictBn = `এনআইডি কার্ডে বয়স ${toBanglaNums(realAge)} হলেও দেহের সেলগুলো অলরেডি ${toBanglaNums(bodyAge)} বছরের ক্লান্তিতে ভুগছে! রাত জেগে রিলস স্ক্রোলিং আপনার বয়সে +${toBanglaNums(ageDiff)} বছর যোগ করেছে।`;
      doctorFunAdviceBn = "ভাই/আপু, ফোনটা বালিশের নিচে নয়—টেবিলের ওপর রেখে চোখ বুজুন। ব্রেইন আর চোখকে একটু অবসর দিন!";
    } else {
      archetypeTitleBn = "পেনশনার দাদু এনার্জি";
      archetypeSubtitleBn = "সোফা ও বিছানার বাইরে দুনিয়া দেখার সময় নেই!";
      archetypeBadgeBn = "লেভেল: ৬০+ বয়স্কদের রিটায়ারমেন্ট ফিল্ড 👴";
      archetypeEmoji = "👴";
      funVerdictBn = `আপনার বয়স মাত্র ${toBanglaNums(realAge)} বছর, অথচ শরীরের জয়েন্ট আর ফিটনেস বলতেছে আপনি পেনশনের ফাইল রেডি করুন (${toBanglaNums(bodyAge)} বছর)! ৩ তলা সিঁড়িতেই দম ফুরিয়ে যাওয়া এর বড় প্রমাণ।`;
      doctorFunAdviceBn = "ডাক্তারি দাওয়াই: প্রতিদিন অন্তত ২০ মিনিট হাঁটাহাঁটি করুন এবং পিঠটা একটু সোজা করে বসুন!";
    }
  } else if (ageDiff >= 5) {
    if (traitSelections.posture === "shrimp_posture") {
      archetypeTitleBn = "কুঁজো চিংড়ি ও স্ক্রিন স্পেশালিস্ট";
      archetypeSubtitleBn = "সারাদিন ল্যাপটপ আর ফোনে ঘাড়ে চিনচিন ব্যথা!";
      archetypeBadgeBn = "লেভেল: সার্ভাইকাল ডিস্ক ডেঞ্জার 🦐";
      archetypeEmoji = "🦐";
      funVerdictBn = `আপনার বডি বয়স এখন ${toBanglaNums(bodyAge)} বছর (আসল বয়সের চেয়ে +${toBanglaNums(ageDiff)} বছর বেশি)। একটানা ঝুঁকে বসে থাকার কারণে আপনার মেরুদণ্ডের বয়স দ্রুত বাড়ছে!`;
      doctorFunAdviceBn = "প্রতি আধা ঘণ্টা পর পর চেয়ার ছেড়ে দাঁড়ান, বুক টানটান করে স্ট্রেচিং করুন।";
    } else if (traitSelections.food === "junk_lover") {
      archetypeTitleBn = "তেলতেলে সিঙ্গারা ও বিরিয়ানি ভক্ত";
      archetypeSubtitleBn = "রসনার কাছে ফিটনেস পরাস্ত!";
      archetypeBadgeBn = "লেভেল: রসনাবিলাসী খাদ্যপ্রেমী 🍗";
      archetypeEmoji = "🍗";
      funVerdictBn = `আপনার আসল বয়স ${toBanglaNums(realAge)} কিন্তু বডি বয়স দাঁড়িয়েছে ${toBanglaNums(bodyAge)} বছর। অতিরিক্ত ফাস্টফুড আর বাইরের ভাজাপোড়া পেটের বয়স বাড়িয়ে দিয়েছে।`;
      doctorFunAdviceBn = "বাইরের খোলা ভাজাপোড়া আর অতিরিক্ত কোল্ড ড্রিঙ্কস একটু কমিয়ে বাড়ির তরতাজা খাবার বেশি খান।";
    } else {
      archetypeTitleBn = "অলস আরামপ্রিয় নাগরিক";
      archetypeSubtitleBn = "শরীর ভালো আছে, তবে অলসতার ছোঁয়া লেগেছে!";
      archetypeBadgeBn = "লেভেল: একটু সচেতন হলেই ফুল ফিট 🛋️";
      archetypeEmoji = "🛋️";
      funVerdictBn = `বডি বয়স ${toBanglaNums(bodyAge)} বছর। আসল বয়সের চেয়ে সামান্য একটু বেশি (+${toBanglaNums(ageDiff)} বছর)। একটু নিয়মানুবর্তিতা আনলেই বয়স কমে যাবে!`;
      doctorFunAdviceBn = "সকালে ১০ মিনিট হালকা ফ্রি-হ্যান্ড এক্সারসাইজ এবং নিয়মিত পর্যাপ্ত পানি পানেই আপনি সেরা শেপে ফিরবেন।";
    }
  } else {
    // Balanced
    archetypeTitleBn = "ব্যালেন্সড মধ্যপন্থী মানুষ";
    archetypeSubtitleBn = "জীবন উপভোগও করছেন, আবার স্বাস্থ্যও মোটামুটি সামলে রেখেছেন!";
    archetypeBadgeBn = "লেভেল: ব্যালেন্সড পারফেকশন ⚖️";
    archetypeEmoji = "😎";
    funVerdictBn = `আপনার বয়স ${toBanglaNums(realAge)} এবং বডি বয়সও প্রায় সমান (${toBanglaNums(bodyAge)} বছর)। আপনি বেশ ভারসাম্য বজায় রেখে চলছেন।`;
    doctorFunAdviceBn = "আপনার এই ব্যালেন্স বজায় রাখুন। নিয়মিত রুটিন চেকআপ করে স্বাস্থ্য সবসময় নিয়ন্ত্রণে রাখুন।";
  }

  const rawName = userAnswers.name?.trim();
  return {
    realAge,
    bodyAge,
    ageDiff,
    archetypeTitleBn,
    archetypeSubtitleBn,
    archetypeBadgeBn,
    archetypeEmoji,
    funVerdictBn,
    doctorFunAdviceBn,
    metrics,
    userName: rawName || "আমার",
  };
}
