import { PediatricCarePackageItem } from "@/types/blog";
import { BlogPriceTable } from "./BlogPriceTable";
import { formatNumberedTitle } from "@/app/blog/utils/blogAeoHeadingUtils";

interface PediatricPriceTableProps {
  pricingData: {
    titleBn: string;
    subtitleBn: string;
    packages: PediatricCarePackageItem[];
  };
  pricingNum?: number;
}

export function PediatricPriceTable({
  pricingData,
  pricingNum,
}: PediatricPriceTableProps) {
  const packages =
    pricingData?.packages ||
    (pricingData as unknown as { tests?: PediatricCarePackageItem[] })?.tests ||
    (pricingData as unknown as { items?: PediatricCarePackageItem[] })?.items ||
    [];

  const items = packages.map((item) => ({
    name: item.serviceOrVaccineNameBn || (item as unknown as { nameBn?: string })?.nameBn || "",
    category: item.categoryBn || "",
    regularPriceRange: item.regularPriceRangeBn || "",
    durationOrTurnaround: item.ageOrDurationBn || "",
    discountText: "১০-৩০% মেম্বার ছাড়",
  }));

  return (
    <BlogPriceTable
      id="pediatric-price-guide"
      title={formatNumberedTitle(pricingData.titleBn, pricingNum)}
      subtitle={pricingData.subtitleBn
      }
      items={items}
      columnHeaders={{
        item: "সেবা / টিকা এবং ক্যাটাগরি",
        regularPrice: "সাধারণ বাজারদর",
        benefit: "হেলথ ক্লাব সুবিধা",
        duration: "বয়সসীমা / সময়কাল",
      }}
      conversionBanner={{
        text: "হেলথ ক্লাব মেম্বার হলে ফেনীর পার্টনার ডায়াগনস্টিক ও হাসপাতালে (প্যাসিফিক হেলথ কেয়ার, লাইফ কেয়ার ডায়াগনস্টিক, ইম্পেরিয়াল নিউরোকেয়ার ও আল-আকসা হাসপাতাল) শিশুদের সিবিসি, সিআরপি, সিরাম বিলিরুবিন, ইউরিন ও এক্স-রেসহ সকল পরীক্ষায় ১০-৩০% ডিসকাউন্ট পাবেন।",
        buttonText: "মেম্বারশিপ কার্ড নিন",
        href: "/membership",
        variant: "link",
      }}
    />
  );
}
