import {
  FirstAidProtocolItem,
  FirstAidCategoryMeta,
  FirstAidCategoryType,
  FirstAidStep,
  FirstAidFaq,
  QuickTableRow,
  FirstAidLocalFacility,
} from "./firstAid/types";
import { FIRST_AID_CATEGORIES } from "./firstAid/categories";
import { acuteProtocols } from "./firstAid/acuteProtocols";
import { traumaProtocols } from "./firstAid/traumaProtocols";

export type {
  FirstAidProtocolItem,
  FirstAidCategoryMeta,
  FirstAidCategoryType,
  FirstAidStep,
  FirstAidFaq,
  QuickTableRow,
  FirstAidLocalFacility,
};
export { FIRST_AID_CATEGORIES };

export const FIRST_AID_PROTOCOLS: FirstAidProtocolItem[] = [
  ...acuteProtocols,
  ...traumaProtocols,
];

export function getProtocolById(id: string): FirstAidProtocolItem | undefined {
  return FIRST_AID_PROTOCOLS.find((p) => p.id === id);
}

export function getProtocolBySlug(slug: string): FirstAidProtocolItem | undefined {
  return FIRST_AID_PROTOCOLS.find((p) => p.slug === slug || p.id === slug);
}

export function getProtocolsByCategory(
  category: FirstAidCategoryType | string
): FirstAidProtocolItem[] {
  if (!category || category === "all") return FIRST_AID_PROTOCOLS;
  return FIRST_AID_PROTOCOLS.filter((p) => p.category === category);
}
