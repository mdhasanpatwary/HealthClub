import { OrthopedicCarePackageItem } from "@/types/blog";
import { BlogPriceTable } from "./BlogPriceTable";
import { formatNumberedTitle } from "@/app/blog/utils/blogAeoHeadingUtils";

interface OrthopedicPriceTableProps {
  pricingData: {
    titleBn: string;
    subtitleBn: string;
    packages: OrthopedicCarePackageItem[];
  };
  pricingNum?: number;
}

export function OrthopedicPriceTable({
  pricingData,
  pricingNum,
}: OrthopedicPriceTableProps) {
  const packages =
    pricingData?.packages ||
    (pricingData as unknown as { tests?: OrthopedicCarePackageItem[] })?.tests ||
    (pricingData as unknown as { items?: OrthopedicCarePackageItem[] })?.items ||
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
      id="orthopedic-price-guide"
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
        text: "হেলথ ক্লাব মেম্বারশিপ থাকলে পার্টনার ডায়াগনস্টিক ল্যাবে ডিজিটাল এক্স-রে, ১.৫ টেসলা এমআরআই, বিএমডি বোন ডেনসিটি ও রক্তের ক্যালসিয়াম-ভিটামিন ডি টেস্টে নিশ্চিত ছাড় পাওয়া যায়।",
        buttonText: "মেম্বারশিপ গ্রহণ করুন",
        href: "/membership",
        variant: "link",
      }}
    />
  );
}
