import { SurgicalCarePackageItem } from "@/types/blog";
import { BlogPriceTable } from "./BlogPriceTable";
import { formatNumberedTitle } from "@/app/blog/utils/blogAeoHeadingUtils";

interface SurgeryPriceTableProps {
  pricingData: {
    titleBn: string;
    subtitleBn: string;
    titleEn?: string;
    subtitleEn?: string;
    packages: SurgicalCarePackageItem[];
  };
  pricingNum?: number;
}

export function SurgeryPriceTable({
  pricingData,
  pricingNum,
}: SurgeryPriceTableProps) {
  const packages =
    pricingData?.packages ||
    (pricingData as unknown as { tests?: SurgicalCarePackageItem[] })?.tests ||
    (pricingData as unknown as { items?: SurgicalCarePackageItem[] })?.items ||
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
      id="surgery-price-guide"
      title={formatNumberedTitle(pricingData.titleBn, pricingNum)}
      subtitle={pricingData.subtitleBn
      }
      items={items}
      columnHeaders={{
        item: "অপারেশন / সার্জিক্যাল প্রসিডিউরের নাম",
        regularPrice: "সাধারণ বাজারদর",
        benefit: "হেলথ ক্লাব সুবিধা",
        duration: "হাসপাতাল অবস্থান ও সুবিধা",
      }}
      conversionBanner={{
        text: "হেলথ ক্লাব মেম্বারশিপ থাকলে ফেনীর পার্টনার হাসপাতালে ল্যাপারোস্কোপিক গলব্লাডার অপারেশন, লেজার পাইলস সার্জারি, ওটি চার্জ এবং পোস্ট-অপারেটিভ কেবিনে ১০-৩০% নিশ্চিত ছাড় পাওয়া যায়।",
        buttonText: "মেম্বারশিপ গ্রহণ করুন",
        href: "/membership",
        variant: "link",
      }}
    />
  );
}
