import { EyeCarePackageItem } from "@/types/blog";
import { BlogPriceTable } from "./BlogPriceTable";
import { formatNumberedTitle } from "@/app/blog/utils/blogAeoHeadingUtils";

interface EyePriceTableProps {
  pricingData: {
    titleBn: string;
    subtitleBn: string;
    packages: EyeCarePackageItem[];
  };
  pricingNum?: number;
}

export function EyePriceTable({
  pricingData,
  pricingNum,
}: EyePriceTableProps) {
  const packages =
    pricingData?.packages ||
    (pricingData as unknown as { tests?: EyeCarePackageItem[] })?.tests ||
    (pricingData as unknown as { items?: EyeCarePackageItem[] })?.items ||
    [];

  const items = packages.map((item) => ({
    name: item.procedureOrTestNameBn || (item as unknown as { nameBn?: string })?.nameBn || "",
    category: item.categoryBn || "",
    regularPriceRange: item.regularPriceRangeBn || "",
    durationOrTurnaround: item.durationOrTurnaroundBn || "",
    discountText: "১০-৩০% মেম্বার ছাড়",
  }));

  return (
    <BlogPriceTable
      id="eye-price-guide"
      title={formatNumberedTitle(pricingData.titleBn, pricingNum)}
      subtitle={pricingData.subtitleBn}
      items={items}
      columnHeaders={{
        item: "টেস্ট / প্রসিডিউরের নাম ও ধরন",
        regularPrice: "সাধারণ বাজারদর",
        benefit: "হেলথ ক্লাব সুবিধা",
        duration: "সময়কাল / সুবিধা",
      }}
      conversionBanner={{
        text: "হেলথ ক্লাব মেম্বারশিপ থাকলে পার্টনার ডায়াগনস্টিক ল্যাবে ওসিটি স্ক্যান, ফান্ডাস পরীক্ষা, প্রি-অপারেটিভ রক্ত পরীক্ষা ও চশমায় নিশ্চিত ছাড় পাওয়া যায়।",
        buttonText: "মেম্বারশিপ সুবিধা দেখুন",
        href: "/membership",
        variant: "link",
      }}
    />
  );
}
