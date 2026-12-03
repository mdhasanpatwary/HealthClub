import { Doctor } from "@/services/db";
import { CLINICAL_FOCUS_MAP, DEPT_LABEL_MAP } from "@/components/consultants/consultantData";
import { isDoctorFridaySpecialist } from "@/lib/doctorChamberUtils";
import { isDoctorAvailableToday, getBangladeshDayInfo } from "@/lib/doctorAvailability";

export interface DoctorFaqItem {
  question: string;
  answer: string;
}

const DEPT_SYMPTOM_MAP: Record<string, string> = {
  medicine: "জ্বর, কাশি, অনিয়ন্ত্রিত উচ্চ রক্তচাপ, ডায়াবেটিস, দীর্ঘমেয়াদী গ্যাস্ট্রিক, পেটের পীড়া, লিভারের সমস্যা বা যেকোনো অজানা শারীরিক দুর্বলতায় মেডিসিন বিশেষজ্ঞ হিসেবে পরামর্শ নেওয়া জরুরি।",
  cardiology: "বুকে ব্যথা বা চাপ অনুভব, বুক ধড়ফড় করা, সামান্য পরিশ্রমে অতিরিক্ত শ্বাসকষ্ট, উচ্চ রক্তচাপ বা পূর্বের হৃদরোগের নিয়মিত ফলোআপের জন্য কার্ডিওলজি বিশেষজ্ঞের পরামর্শ প্রয়োজন।",
  gynecology: "গর্ভকালীন নিয়মিত চেকআপ (ANC), অনিয়মিত মাসিক, জরায়ুর জটিলতা, বন্ধ্যাত্ব বা নরমাল ও সিজারিয়ান ডেলিভারি সংক্রান্ত পরামর্শে অভিজ্ঞ স্ত্রী ও প্রসূতিরোগ বিশেষজ্ঞের পরামর্শ নেওয়া উচিত।",
  pediatrics: "শিশুর তীব্র জ্বর, নিউমোনিয়া, শ্বাসকষ্ট, বারবার বমি, পাতলা পায়খানা, ওজন না বাড়া বা টিকা নেওয়ার বিষয়ে শিশু বিশেষজ্ঞের পরামর্শ নেওয়া জরুরি।",
  orthopedics: "হাড় ভাঙা, কোমরে বা ঘাড়ে তীব্র ব্যথা, বাত-ব্যথা, জয়েন্টের সমস্যা বা যেকোনো ট্রমা ও মেরুদণ্ডের জটিলতায় অর্থোপেডিক বিশেষজ্ঞের পরামর্শ নেওয়া উচিত।",
  psychiatry: "অতিরিক্ত মানসিক দুশ্চিন্তা, দীর্ঘমেয়াদী বিষণ্ণতা, অনিদ্রা, প্যানিক অ্যাটাক, অস্বাভাবিক আচরণ বা ফোবিয়ার ক্ষেত্রে মনোরোগ বিশেষজ্ঞের কাউন্সেলিং ও চিকিৎসা প্রয়োজন।",
  nephrology: "প্রস্রাবে প্রোটিন নির্গমন, প্রস্রাবের ইনফেকশন বা জ্বালাপোড়া, হাত-পা ফোলা, রক্তে ক্রিয়েটিনিন বৃদ্ধি বা ক্রনিক কিডনি রোগে নেফ্রোলজি বিশেষজ্ঞের পরামর্শ নেওয়া জরুরি।",
  hepatology: "জন্ডিস, ফ্যাটি লিভার, পেটে পানি আসা, লিভার সিরোসিস বা হেপাটাইটিস বি/সি ভাইরাসের জটিলতায় হেপাটোলজি (লিভার) বিশেষজ্ঞের পরামর্শ নেওয়া উচিত।",
  surgery: "অ্যাপেন্ডিসাইটিস, হার্নিয়া, পিত্তথলির পাথর, টিউমার, পাইলস-ফিস্টুলা বা ল্যাপারোস্কপিক ও জেনারেল সার্জারির প্রয়োজনে সার্জারি বিশেষজ্ঞের পরামর্শ নেওয়া প্রয়োজন।",
  dermatology: "তীব্র চুলকানি, এলার্জি, দাদ, একজিমা, সোরিয়াসিস, ব্রণ বা অতিরিক্ত চুল পড়ার সমস্যায় চর্ম ও যৌনরোগ বিশেষজ্ঞের চিকিৎসা প্রয়োজন।",
  ent: "কানের পর্দা ছিদ্র, কান দিয়ে পুঁজ পড়া, সাইনোসাইটিস, ঘনঘন টনসিলের ব্যথা, নাকের পলিপ বা থাইরয়েডের সমস্যায় ইএনটি বিশেষজ্ঞের পরামর্শ নেওয়া জরুরি।",
  eye: "চোখে ঝাপসা দেখা, চোখের ছানি, গ্লুকোমা, চোখে ব্যথা বা দৃষ্টিশক্তি হ্রাসের মতো সমস্যায় চক্ষু বিশেষজ্ঞের পরামর্শ নেওয়া উচিত।",
  dental: "দাঁতে তীব্র ব্যথা, রুট ক্যানেল, দাঁতের ক্ষয়রোগ, মাড়ি দিয়ে রক্ত পড়া বা স্কেলিং ও ফিলিংয়ের জন্য ডেন্টাল সার্জনের শরণাপন্ন হওয়া প্রয়োজন।",
  diabetes: "রক্তে সুগারের মাত্রা নিয়ন্ত্রণহীন হওয়া, ডায়াবেটিসজনিত জটিলতা, থাইরয়েড রোগ বা হরমোনজনিত সমস্যায় ডায়াবেটিস ও এন্ডোক্রাইনোলজি বিশেষজ্ঞের পরামর্শ দরকার।",
  nutrition: "ওজন নিয়ন্ত্রণ, ফ্যাটি লিভার বা কিডনি রোগীর সুষম খাদ্যাভ্যাস নির্ধারণ ও ডায়াবেটিক ডায়েট চার্টের জন্য পুষ্টিবিদের পরামর্শ নেওয়া দরকার।",
  rheumatology: "রিউমাটয়েড আর্থ্রাইটিস, গাউট, এঙ্কাইলোজিং স্পন্ডিলাইটিস বা অস্থিসন্ধির দীর্ঘমেয়াদী ব্যথা-বেদনায় রিউমাটোলজি বিশেষজ্ঞের চিকিৎসা প্রয়োজন।",
  "physical-medicine": "অপারেশন ছাড়া কোমর-ঘাড়-হাঁটু ব্যথা, পিএলআইডি (PLID), স্ট্রোক পরবর্তী প্যারালাইসিস, বাত-ব্যথা ও স্পোর্টস ইনজুরির আধুনিক পুনর্বাসনে ফিজিক্যাল মেডিসিন বিশেষজ্ঞের পরামর্শ প্রয়োজন।",
};

/**
 * Generates high-converting BLUF (Bottom Line Up Front) answer capsule text
 * for Google Assistant, Siri, ChatGPT Search, PerplexityBot and Gemini AI Overviews.
 * Target: 40-60 concise, factual, direct words with explicit entity linkages.
 */
export function generateDoctorQuickSummary(doctor: Doctor): string {
  const cleanName = doctor.name.trim();
  const cleanSpecialty = doctor.specialty.trim();
  const roomText = doctor.roomNo ? ` (রুম নং: ${doctor.roomNo.trim()})` : "";
  const feeText = doctor.consultationFee ? `। ভিজিট ফি: ${doctor.consultationFee.trim()}` : "";

  return `${cleanName} (${doctor.degrees || cleanSpecialty}) ফেনী সদরের একজন বিশেষজ্ঞ ${cleanSpecialty}। তাঁর নিয়মিত চেম্বার ${doctor.chamberName}, ${doctor.chamberAddress}${roomText}। রোগী দেখার সময়সূচী: ${doctor.visitingDays} (${doctor.visitingHours})${feeText}। অ্যাপয়েন্টমেন্ট ও সিরিয়াল হটলাইন: ${doctor.serialPhone}। প্রেসক্রিপশনকৃত ডায়াগনস্টিক টেস্টে হেলথ ক্লাব মেম্বারদের জন্য ফেনী সদরের পার্টনার সেন্টারে রয়েছে ১০-৩০% মেম্বার ছাড়।`;
}

/**
 * Generates structured, conversational department-specific Q&A pairs
 * for on-page FAQ accordion and Schema.org FAQPage structured data.
 */
export function generateDoctorProfileFaqs(doctor: Doctor): DoctorFaqItem[] {
  const cleanName = doctor.name.trim();
  const cleanSpecialty = doctor.specialty.trim();
  const deptLabel = DEPT_LABEL_MAP[doctor.department] || cleanSpecialty;
  const clinicalFocus = CLINICAL_FOCUS_MAP[doctor.department] || CLINICAL_FOCUS_MAP.other;
  const roomText = doctor.roomNo ? ` (রুম নং: ${doctor.roomNo.trim()})` : "";
  const symptomGuidance = DEPT_SYMPTOM_MAP[doctor.department] || clinicalFocus.bn;
  const todayInfo = getBangladeshDayInfo();
  const sitsOnFriday = isDoctorFridaySpecialist(doctor);
  const isOpenToday = isDoctorAvailableToday(doctor);

  return [
    {
      question: `ফেনীতে ${cleanName}-এর চেম্বার কোথায় এবং ভিজিটিং সময় (Chamber Address & Visiting Hours) কখন?`,
      answer: `${cleanName}-এর নিয়মিত চেম্বার হলো ${doctor.chamberName}, ${doctor.chamberAddress}${roomText}। রোগী দেখার সময়সূচী: ${doctor.visitingDays} (${doctor.visitingHours})। চেম্বারে সরাসরি সিরিয়াল নিতে কল করুন: ${doctor.serialPhone}।`,
    },
    {
      question: `${cleanName} কি শুক্রবার বা ছুটির দিনে ফেনীতে চেম্বার করেন?`,
      answer: sitsOnFriday
        ? `হ্যাঁ, ${cleanName} শুক্রবার ও সরকারি ছুটির দিনে ফেনীতে বিশেষজ্ঞ চেম্বার পরিচালনা করেন। চেম্বার: ${doctor.chamberName}। শুক্রবারের সিরিয়াল ও বিস্তারিত শিডিউলের জন্য কল করুন: ${doctor.serialPhone}।`
        : `না, সাধারণত শুক্রবারে ${cleanName}-এর নিয়মিত চেম্বার বন্ধ থাকে। তিনি সপ্তাহে অন্যান্য নির্ধারিত দিনে রোগী দেখেন (${doctor.visitingDays || "যোগাযোগ সাপেক্ষে"})। পরবর্তী সিরিয়ালের জন্য যোগাযোগ করুন: ${doctor.serialPhone}।`,
    },
    {
      question: `আজকে কি ফেনীতে ${cleanName}-এর চেম্বার খোলা আছে?`,
      answer: isOpenToday
        ? `হ্যাঁ, সাপ্তাহিক শিডিউল অনুযায়ী আজকে (${todayInfo.nameBn}) ফেনীতে ${cleanName}-এর চেম্বার খোলা রয়েছে। চেম্বার: ${doctor.chamberName}, ${doctor.chamberAddress}। রোগী দেখার সময়: ${doctor.visitingHours}। সিরিয়ালের জন্য সরাসরি কল করুন: ${doctor.serialPhone}।`
        : `আজকে (${todayInfo.nameBn}) ${cleanName}-এর নিয়মিত চেম্বার নেই বা বন্ধ থাকতে পারে। তাঁর নিয়মিত রোগী দেখার দিনসমূহ: ${doctor.visitingDays || "যোগাযোগ সাপেক্ষে"} (${doctor.visitingHours})। পরবর্তী কার্যদিবসের সিরিয়াল নিতে সরাসরি কল করুন: ${doctor.serialPhone}।`,
    },
    {
      question: `${cleanName}-এর সিরিয়াল নম্বর (Serial Number) ও অ্যাপয়েন্টমেন্ট কীভাবে বুক করবেন?`,
      answer: `সরাসরি সিরিয়াল বুকিংয়ের জন্য চেম্বারের অফিসিয়াল সিরিয়াল হটলাইন ${doctor.serialPhone}-এ কল দিন। কোনো প্রকার মধ্যস্বত্বভোগী বা দালাল ছাড়া সরাসরি সিরিয়াল নেওয়া যায়। ভিড় এড়াতে নির্ধারিত সময়ের ১৫-২০ মিনিট পূর্বে চেম্বারে উপস্থিত হয়ে টোকেন নিশ্চিত করার পরামর্শ দেওয়া হচ্ছে।`,
    },
    {
      question: `ফেনীতে ${cleanName}-এর ভিজিট ফি (Consultation Fee) কত এবং ডায়াগনস্টিক টেস্ট ডিসকাউন্ট কীভাবে পাবেন?`,
      answer: `${cleanName}-এর নিয়মিত কনসালটেশন/ভিজিট ফি: ${doctor.consultationFee || "চেম্বারের নিয়মিত নির্ধারিত ফি প্রযোজ্য"}। চেম্বারের নিয়ম অনুযায়ী নতুন রোগী ও ফলোআপ রোগীদের ক্ষেত্রে ফি নির্ধারিত হয়। সরাসরি সিরিয়াল নিতে কল করুন: ${doctor.serialPhone}। এছাড়া ডাক্তারের প্রেসক্রিপশন অনুযায়ী প্রয়োজনীয় ডায়াগনস্টিক টেস্টে হেলথ ক্লাব মেম্বাররা ফেনী সদরের পার্টনার হাসপাতাল ও ডায়াগনস্টিক সেন্টারে ১০-৩০% মেম্বার ছাড় উপভোগ করতে পারেন।`,
    },
    {
      question: `${deptLabel} বিশেষজ্ঞ হিসেবে কোন কোন শারীরিক সমস্যায় ${cleanName}-এর পরামর্শ নেওয়া জরুরি?`,
      answer: `${symptomGuidance} এই ধরণের যেকোনো তীব্র বা দীর্ঘমেয়াদী উপসর্গে দ্রুত বিশেষজ্ঞ চিকিৎসকের পরামর্শ নিয়ে সঠিক চিকিৎসা শুরু করা উচিত।`,
    },
    {
      question: `চেম্বারে ${cleanName}-কে দেখানোর পূর্বে রোগীর কী কী কাগজপত্র ও প্রস্তুতি সাথে নেওয়া উচিত?`,
      answer: `রোগীর পূর্বের সকল প্রেসক্রিপশন, নিয়মিত সেবন করা ওষুধের তালিকা এবং পূর্ববর্তী সকল প্যাথলজি ও রেডিওলজি টেস্ট রিপোর্ট (রক্ত পরীক্ষা, এক্স-রে, আল্ট্রাসনোগ্রাম ইত্যাদি) মূল কপি সাথে রাখুন। এতে ডাক্তার দ্রুত ও নির্ভুলভাবে চিকিৎসার ইতিহাস পর্যালোচনা করতে পারেন।`,
    },
    {
      question: `আশঙ্কাজনক জরুরি পরিস্থিতিতে কি ${cleanName}-এর চেম্বারে অপেক্ষা করা যাবে?`,
      answer: `না, ডাক্তারের চেম্বার শুধুমাত্র সিডিউলড আউটডোর স্বাস্থ্যসেবার জন্য। তীব্র শ্বাসকষ্ট, হঠাৎ অজ্ঞান হওয়া, বুকে তীব্র অসহ্য ব্যথা বা স্ট্রোকের মতো আশঙ্কাজনক জরুরি অবস্থায় আউটডোর চেম্বারের অপেক্ষা না করে অবিলম্বে রোগীকে ২৫০ শয্যা বিশিষ্ট জেনারেল হাসপাতাল, ফেনী (সদর হাসপাতাল)-এর জরুরি বিভাগ অথবা নিকটস্থ হাসপাতালে নিয়ে যান।`,
    },
  ];
}
