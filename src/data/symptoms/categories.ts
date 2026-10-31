import { SymptomCategory } from "./types";

export const SYMPTOM_CATEGORIES: SymptomCategory[] = [
  { id: "all", labelBn: "সব লক্ষণ", iconName: "LayoutGrid" },
  { id: "chest", labelBn: "বুক ও শ্বাসতন্ত্র", iconName: "HeartPulse" },
  { id: "abdomen", labelBn: "পেট ও পরিপাক", iconName: "Activity" },
  { id: "urinary", labelBn: "কিডনি ও মূত্র", iconName: "Droplet" },
  { id: "head", labelBn: "মাথা ও স্নায়ু", iconName: "Brain" },
  { id: "pediatric", labelBn: "শিশু স্বাস্থ্য", iconName: "Baby" },
  { id: "bones", labelBn: "হাড় ও জয়েন্ট", iconName: "Bone" },
  { id: "women", labelBn: "নারী স্বাস্থ্য", iconName: "Sparkles" },
  { id: "skin", labelBn: "ত্বক ও চুল", iconName: "ShieldAlert" },
  { id: "ent", labelBn: "নাক, কান ও গলা", iconName: "Ear" },
  { id: "general", labelBn: "হরমোন ও ডায়াবেটিস", iconName: "Sparkles" },
];
