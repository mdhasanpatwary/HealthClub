import { PRODUCTS_SEO_PART1, type ProductSeoData } from "./productsSeoCatalogPart1";
import { PRODUCTS_SEO_PART2 } from "./productsSeoCatalogPart2";

export type { ProductSeoData };

export const PRODUCTS_SEO_CATALOG: ProductSeoData[] = [
  ...PRODUCTS_SEO_PART1,
  ...PRODUCTS_SEO_PART2,
];

