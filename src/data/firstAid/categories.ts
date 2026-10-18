import { FirstAidCategoryMeta } from "./types";

export const FIRST_AID_CATEGORIES: FirstAidCategoryMeta[] = [
  {
    id: "all",
    labelBn: "সব প্রটোকল",
    labelEn: "All Protocols",
    iconName: "ShieldAlert",
    descriptionBn: "জরুরি চিকিৎসা, বিষক্রিয়া ও ট্রমা মোকাবিলার সকল জীবনরক্ষাকারী প্রটোকল",
  },
  {
    id: "acute-poisoning",
    labelBn: "বিষক্রিয়া ও কামড়",
    labelEn: "Poisoning & Bites",
    iconName: "Skull",
    descriptionBn: "সাপে কাটা, কুকুর-বিড়ালের কামড়, কীটনাশক ও হারপিক বিষক্রিয়া ব্যবস্থাপনা",
  },
  {
    id: "environmental",
    labelBn: "পোড়া, শক ও হিটস্ট্রোক",
    labelEn: "Burns & Shocks",
    iconName: "Flame",
    descriptionBn: "আগুনে পোড়া, গরম পানিতে ঝলসানো, ইলেকট্রিক শক ও হিটস্ট্রোক ফার্স্ট এইড",
  },
  {
    id: "respiratory-cardiac",
    labelBn: "সিপিআর ও শ্বাসরোধ",
    labelEn: "CPR & Choking",
    iconName: "HeartPulse",
    descriptionBn: "পানিতে ডোবা, শ্বাস বন্ধ হওয়া, হৃদস্পন্দনহীনতা ও গলায় খাবার আটকানো (Heimlich)",
  },
  {
    id: "trauma-injury",
    labelBn: "রক্তক্ষরণ ও ট্রমা",
    labelEn: "Bleeding & Trauma",
    iconName: "Bandage",
    descriptionBn: "মারাত্মক রক্তক্ষরণ বন্ধ, ক্ষত ড্রেসিং, হাড় ভাঙা ও জয়েন্ট মচকানো স্প্লিন্ট গাইড",
  },
];
