import { BlogPriceTable, BlogPriceTableItem } from "./BlogPriceTable";
import { formatNumberedTitle } from "@/app/(bn)/blog/utils/blogAeoHeadingUtils";
import {
  PriceTableNotice,
  PriceTableConfig,
  SPECIALTY_PRICE_TABLE_CONFIGS,
} from "./priceTableConfigs";

export type { PriceTableNotice, PriceTableConfig };
export { SPECIALTY_PRICE_TABLE_CONFIGS };

export interface ConfigurablePriceTableProps {
  id?: string;
  title: string;
  subtitle?: string;
  pricingNum?: number;
  items: unknown[];
  specialtyKey?: string;
  config?: PriceTableConfig;
  showBenefitColumn?: boolean;
  columnHeaders?: PriceTableConfig["columnHeaders"];
  conversionBanner?: PriceTableConfig["conversionBanner"];
  notice?: PriceTableNotice;
}

export function normalizePriceItem(
  rawItem: Record<string, unknown>,
  defaultDiscount = "১০-৩০% মেম্বার ছাড়"
): BlogPriceTableItem {
  const name = String(
    rawItem.procedureOrTestNameBn ||
      rawItem.procedureOrServiceNameBn ||
      rawItem.procedureNameBn ||
      rawItem.packageNameBn ||
      rawItem.testOrPackageNameBn ||
      rawItem.serviceOrBedNameBn ||
      rawItem.serviceOrVaccineNameBn ||
      rawItem.treatmentNameBn ||
      rawItem.testNameBn ||
      rawItem.serviceNameBn ||
      rawItem.nameBn ||
      rawItem.name ||
      ""
  );

  const category = (rawItem.categoryBn ||
    rawItem.category ||
    rawItem.departmentBn ||
    rawItem.typeBn ||
    undefined) as string | undefined;

  const regularPriceRange = String(
    rawItem.regularPriceRangeBn ||
      rawItem.regularPriceBn ||
      rawItem.priceRangeBn ||
      rawItem.govtFeeBn ||
      rawItem.fareRangeBn ||
      rawItem.regularPriceRange ||
      ""
  );

  const durationOrTurnaround = String(
    rawItem.durationOrTurnaroundBn ||
      rawItem.stayOrDurationBn ||
      rawItem.reportTimeBn ||
      rawItem.turnaroundTimeBn ||
      rawItem.turnaroundOrDurationBn ||
      rawItem.durationBn ||
      rawItem.ageOrDurationBn ||
      rawItem.deliveryTimeBn ||
      rawItem.durationOrTurnaround ||
      ""
  );

  const discountText = String(rawItem.discountText || defaultDiscount);

  return {
    name,
    category,
    regularPriceRange,
    durationOrTurnaround,
    discountText,
  };
}

export function ConfigurablePriceTable({
  id,
  title,
  subtitle,
  pricingNum,
  items,
  specialtyKey,
  config,
  showBenefitColumn,
  columnHeaders,
  conversionBanner,
  notice,
}: ConfigurablePriceTableProps) {
  const preset = specialtyKey ? SPECIALTY_PRICE_TABLE_CONFIGS[specialtyKey] : undefined;
  const mergedConfig: PriceTableConfig = {
    ...preset,
    ...config,
  };

  const resolvedId = id || mergedConfig.id || "price-guide";
  const resolvedBenefit = showBenefitColumn ?? mergedConfig.showBenefitColumn ?? true;
  const resolvedHeaders = columnHeaders || mergedConfig.columnHeaders;
  const resolvedBanner = conversionBanner || mergedConfig.conversionBanner;
  const resolvedNotice = notice || mergedConfig.notice;
  const resolvedSubtitle = mergedConfig.subtitleOverride || subtitle || "";

  const defaultDiscount = mergedConfig.defaultDiscountText || "১০-৩০% মেম্বার ছাড়";

  const rawList = Array.isArray(items) ? items : [];
  const normalizedItems: BlogPriceTableItem[] = rawList.map((item) =>
    normalizePriceItem((item || {}) as Record<string, unknown>, defaultDiscount)
  );

  const tableComponent = (
    <BlogPriceTable
      id={resolvedId}
      title={formatNumberedTitle(title, pricingNum)}
      subtitle={resolvedSubtitle}
      items={normalizedItems}
      showBenefitColumn={resolvedBenefit}
      columnHeaders={resolvedHeaders}
      conversionBanner={resolvedBanner}
    />
  );

  if (!resolvedNotice) {
    return tableComponent;
  }

  const isSky = resolvedNotice.variant === "sky";
  const borderBgClass = isSky
    ? "border-sky-500/20 bg-sky-500/5"
    : "border-amber-500/20 bg-amber-500/5";
  const titleClass = isSky
    ? "text-sky-700 dark:text-sky-400"
    : "text-amber-700 dark:text-amber-400";

  return (
    <div className="space-y-3">
      <div className={`rounded-xl border ${borderBgClass} p-3 text-xs text-muted-foreground flex items-start gap-2`}>
        {resolvedNotice.title && (
          <span className={`font-bold ${titleClass} shrink-0`}>
            {resolvedNotice.title}
          </span>
        )}
        <span>{resolvedNotice.text}</span>
      </div>
      {tableComponent}
    </div>
  );
}
