import { NeurologyCarePackageItem } from "@/types/blog";
import { BlogPriceTable } from "./BlogPriceTable";
import { formatNumberedTitle } from "@/app/blog/utils/blogAeoHeadingUtils";

interface NeurologyPriceTableProps {
  pricingData: {
    titleBn: string;
    subtitleBn: string;
    packages: NeurologyCarePackageItem[];
  };
  pricingNum?: number;
}

export function NeurologyPriceTable({
  pricingData,
  pricingNum,
}: NeurologyPriceTableProps) {
  const packages =
    pricingData?.packages ||
    (pricingData as unknown as { tests?: NeurologyCarePackageItem[] })?.tests ||
    (pricingData as unknown as { items?: NeurologyCarePackageItem[] })?.items ||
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
      id="neurology-price-guide"
      title={formatNumberedTitle(pricingData.titleBn, pricingNum)}
      subtitle={pricingData.subtitleBn}
      items={items}
      columnHeaders={{
        item: "পরীক্ষা বা নিউরো প্রসিডিউরের নাম",
        regularPrice: "সাধারণ বাজারদর",
        benefit: "হেলথ ক্লাব সুবিধা",
        duration: "রিপোর্ট ও টেস্টের সময়",
      }}
      conversionBanner={{
        text: "হেলথ ক্লাব মেম্বারশিপ থাকলে ফেনীর পার্টনার ডায়াগনস্টিক ও হাসপাতালে ব্রেন এমআরআই, জরুরি সিটি স্ক্যান, ডিজিটাল ইইজি, এনসিএস এবং স্ট্রোক আইসিইউ বেডে ১০-৩০% নিশ্চিত ক্যাশলেস ছাড় পাওয়া যায়।",
        buttonText: "মেম্বারশিপ গ্রহণ করুন",
        href: "/membership",
        variant: "link",
      }}
    />
  );
}
