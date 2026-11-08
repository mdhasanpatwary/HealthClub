import { BodyAgeResult } from "./types";
import { SITE_URL } from "@/lib/siteConfig";
import { toBanglaNums } from "@/lib/utils";

export const BODY_AGE_TOOL_URL = `${SITE_URL}/health-tools/body-age-calculator`;

/**
 * Generates a relatable, witty social media post caption
 * for users to paste when sharing their downloaded photo card.
 */
export function generateSocialCaption(result: BodyAgeResult): string {
  const isOlder = result.ageDiff > 0;
  const userGreeting =
    result.userName && result.userName !== "আমার" ? `আমি ${result.userName}। ` : "";

  return `${userGreeting}এনআইডিতে বয়স ${toBanglaNums(result.realAge)} (${result.realAge}) বছর হলেও লাইফস্টাইল অনুযায়ী আমার শরীরের বডি বয়স ${toBanglaNums(result.bodyAge)} (${result.bodyAge}) বছর! ${isOlder ? "😅" : "💪"
    }
হেলথ ক্লাব ফেনীর লাইফস্টাইল টেস্টে আমার উপাধি: "${result.archetypeTitleBn}" ${result.archetypeEmoji}।

আপনার অভ্যাসের বডি বয়স কত? এখনই টেস্ট করে নিজের ফটো কার্ড বানিয়ে নিন:
👉 ${BODY_AGE_TOOL_URL}

#HealthClubFeni #BodyAgeCalculator #LifestyleWrapped`;
}

