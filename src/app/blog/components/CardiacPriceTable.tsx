import { CardiacPackagePriceItem } from "@/types/blog";
import { BlogPriceTable } from "./BlogPriceTable";
import { formatNumberedTitle } from "@/app/blog/utils/blogAeoHeadingUtils";

interface CardiacPriceTableProps {
  pricingData: {
    titleBn: string;
    subtitleBn: string;
    packages: CardiacPackagePriceItem[];
  };
  pricingNum?: number;
}

export function CardiacPriceTable({
  pricingData,
  pricingNum,
}: CardiacPriceTableProps) {
  const rawPackages =
    pricingData.packages ||
    (pricingData as unknown as { tests?: CardiacPackagePriceItem[] }).tests ||
    (pricingData as unknown as { items?: CardiacPackagePriceItem[] }).items ||
    [];

  const items = rawPackages.map((item) => ({
    name:
      item.testOrPackageNameBn ||
      (item as unknown as { testNameBn?: string }).testNameBn ||
      (item as unknown as { nameBn?: string }).nameBn ||
      "",
    category: item.categoryBn,
    regularPriceRange: item.regularPriceRangeBn,
    durationOrTurnaround:
      item.reportTimeBn ||
      (item as unknown as { turnaroundTimeBn?: string }).turnaroundTimeBn ||
      (item as unknown as { turnaroundOrDurationBn?: string }).turnaroundOrDurationBn ||
      "",
    discountText: "মেম্বার হলে ১০-৩০% ডিসকাউন্ট",
  }));

  return (
    <BlogPriceTable
      id="cardiac-price-guide"
      title={formatNumberedTitle(pricingData.titleBn, pricingNum)}
      subtitle={"ফেনীর শীর্ষ ডায়াগনস্টিক সেন্টারে কার্ডিয়াক পরীক্ষাগুলোর সাধারণ বাজারদর এবং হেলথ ক্লাব মেম্বারদের জন্য ১০-৩০% ডিসকাউন্ট সুবিধা।"
      }
      items={items}
      columnHeaders={{
        item: "হৃদরোগ পরীক্ষা ও বিভাগ",
        regularPrice: "সাধারণ বাজারদর",
        benefit: "হেলথ ক্লাব মেম্বার সুবিধা",
        duration: "রিপোর্ট পাওয়ার সময়",
      }}
      conversionBanner={{
        text: "হেলথ ক্লাব মেম্বার হলে ফেনীর পার্টনার ডায়াগনস্টিক সেন্টারে (প্যাসিফিক হেলথ কেয়ার, লাইফ কেয়ার ডায়াগনস্টিক ও ইম্পেরিয়াল নিউরোকেয়ার) সকল কার্ডিয়াক টেস্টে ১০-৩০% ডিসকাউন্ট পাবেন।",
        buttonText: "সদস্যপদ নিন",
        href: "/membership",
        variant: "link",
      }}
    />
  );
}
