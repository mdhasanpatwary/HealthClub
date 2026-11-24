import { DiagnosticTestPriceItem } from "@/types/blog";
import { BlogPriceTable } from "./BlogPriceTable";
import { toBanglaNums } from "@/lib/utils";

interface DiagnosticPriceTableProps {
  pricingData:
    | {
        titleBn?: string;
        subtitleBn?: string;
        titleEn?: string;
        subtitleEn?: string;
        tests?: DiagnosticTestPriceItem[];
      }
    | DiagnosticTestPriceItem[];
  pricingNum?: number;
  slug?: string;
}

export function DiagnosticPriceTable({
  pricingData,
  pricingNum,
  slug,
}: DiagnosticPriceTableProps) {
  const isArray = Array.isArray(pricingData);
  const rawTests = isArray
    ? pricingData
    : pricingData?.tests ||
      (pricingData as unknown as { items?: DiagnosticTestPriceItem[] })?.items ||
      [];

  const titleBn = (!isArray && pricingData?.titleBn) ? pricingData.titleBn : "ডায়াগনস্টিক টেস্ট ও ফি তালিকা";

  const isNonPartnerHospital =
    (slug && (
      slug.includes("government-hospitals") ||
      slug.includes("dmch") ||
      slug.includes("bsmmu") ||
      slug.includes("nitor") ||
      slug.includes("birdem") ||
      slug.includes("suhrawardy") ||
      slug.includes("mitford") ||
      slug.includes("mugda") ||
      slug.includes("nicvd") ||
      slug.includes("nins") ||
      slug.includes("nikdu") ||
      slug.includes("burn") ||
      slug.includes("cancer") ||
      slug.includes("shishu") ||
      slug.includes("ophthalmology") ||
      slug.includes("chest") ||
      slug.includes("mental-health") ||
      slug.includes("ent-institute") ||
      slug.includes("cmch") ||
      slug.includes("osmani") ||
      slug.includes("rajshahi") ||
      slug.includes("mymensingh") ||
      slug.includes("barisal") ||
      slug.includes("rangpur") ||
      slug.includes("top-10-best-hospitals") ||
      slug.includes("specialized-hospitals") ||
      (slug.includes("hospital") && !slug.includes("feni"))
    )) ||
    titleBn.includes("ঢাকা মেডিকেল") ||
    titleBn.includes("সরকারি") ||
    titleBn.includes("পঙ্গু") ||
    titleBn.includes("বিএসএমএমইউ") ||
    titleBn.includes("সোহরাওয়ার্দী") ||
    titleBn.includes("মিটফোর্ড") ||
    titleBn.includes("মুগদা") ||
    titleBn.includes("জাতীয়") ||
    titleBn.includes("ইনস্টিটিউট");

  const items = rawTests.map((test) => ({
    name: test.testNameBn || (test as unknown as { nameBn?: string }).nameBn || "",
    category: test.categoryBn || (test as unknown as { category?: string }).category || "",
    regularPriceRange: test.regularPriceRangeBn || (test as unknown as { regularPriceRange?: string }).regularPriceRange || "",
    durationOrTurnaround: test.turnaroundTimeBn || (test as unknown as { reportDeliveryBn?: string }).reportDeliveryBn || "",
    discountText: test.discountPercentageBn || (test as unknown as { benefitBn?: string }).benefitBn || "১০-৩০% বিশেষ ছাড়",
  }));

  const subtitleBn =
    !isArray && pricingData?.subtitleBn
      ? pricingData.subtitleBn
      : isNonPartnerHospital
      ? "হাসপাতালে সরকার কর্তৃক নির্ধারিত নামমাত্র ফি অনুযায়ী স্বাস্থ্যসেবা ও পরীক্ষা সম্পন্ন হয়।"
      : "নিয়মিত বাজার মূল্য ও হেলথ ক্লাব মেম্বারদের জন্য ১০-৩০% নির্ধারিত ছাড়ের তুলনামূলক বিবরণ।";

  const isProcedure =
    titleBn.includes("সার্জারি") ||
    titleBn.includes("অপারেশন") ||
    titleBn.includes("ডায়ালাইসিস") ||
    titleBn.includes("প্রসিডিউর") ||
    titleBn.includes("রুট ক্যানেল") ||
    titleBn.includes("হাড়ভাঙা") ||
    titleBn.includes("লেজার") ||
    titleBn.includes("খাতনা") ||
    titleBn.includes("মুসলমানি") ||
    titleBn.includes("ট্রিটমেন্ট") ||
    titleBn.includes("চিকিৎসা") ||
    titleBn.includes("পিআরপি") ||
    titleBn.includes("থেরাপি") ||
    titleBn.includes("জরুরি") ||
    titleBn.includes("ট্রমা") ||
    titleBn.includes("ভ্যাকসিন") ||
    titleBn.includes("টিকা") ||
    titleBn.includes("এন্টিভেনম") ||
    titleBn.includes("ভর্তি");

  const cleanTitle = titleBn.replace(/^[০-৯১-৯\d]+[\.\:\-—\s]+/, "").trim();
  const numStr = pricingNum ? `${toBanglaNums(pricingNum)}. ` : "";

  return (
    <BlogPriceTable
      id="price-guide"
      title={`${numStr}${cleanTitle}`}
      subtitle={subtitleBn}
      items={items}
      showBenefitColumn={!isNonPartnerHospital}
      showConversionBanner={!isNonPartnerHospital}
      columnHeaders={{
        item: isProcedure ? "হাসপাতাল / প্রসিডিউরের ধরন ও বিবরণ" : "হাসপাতাল / ল্যাবের ধরন ও পরীক্ষার নাম",
        regularPrice: isNonPartnerHospital ? "সরকারি নির্ধারিত ফি (টাকা)" : "আনুমানিক সাধারণ ফি (টাকা)",
        benefit: "হেলথ ক্লাব মেম্বার সুবিধা (১০-৩০% মেম্বার ছাড়)",
        duration: isProcedure ? "সার্জারি ও ছুটি" : "ডেলিভারি সময়",
      }}
      conversionBanner={
        isNonPartnerHospital
          ? undefined
          : {
              title: isProcedure
                ? "ফেনীর শীর্ষ পার্টনার হাসপাতালে সার্জারি ও ডায়াগনস্টিকে বিশেষ মেম্বার ছাড় পান!"
                : "ফেনীর সেরা ডায়াগনস্টিকে টেস্টে বিশেষ মেম্বার ছাড় ও সাশ্রয় পান!",
              text: isProcedure
                ? "আজই হেলথ ক্লাবের মেম্বারশিপ কার্ড সংগ্রহ করে পরিবারের সার্জারি ও ডায়াগনস্টিক চিকিৎসায় ১০-৩০% সাশ্রয় করুন।"
                : "আজই হেলথ ক্লাবের মেম্বারশিপ কার্ড সংগ্রহ করে পরিবারের ডায়াগনস্টিক খরচ সাশ্রয় করুন।",
              buttonText: "মেম্বারশিপ কার্ড সংগ্রহ করুন",
              href: "/membership",
              variant: "button",
            }
      }
    />
  );
}
