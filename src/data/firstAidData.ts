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
import { FIRST_AID_EN_MAP } from "./firstAid/firstAidEnMap";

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

const RAW_FIRST_AID_PROTOCOLS: FirstAidProtocolItem[] = [
  ...acuteProtocols,
  ...traumaProtocols,
];

export const FIRST_AID_PROTOCOLS: FirstAidProtocolItem[] =
  RAW_FIRST_AID_PROTOCOLS.map((protocol) => {
    const overlay = FIRST_AID_EN_MAP[protocol.slug];
    if (!overlay) return protocol;
    const stepByNum = new Map(overlay.stepsEn.map((s) => [s.stepNumber, s]));
    return {
      ...protocol,
      immediateActions: protocol.immediateActions.map((step) => {
        const en = stepByNum.get(step.stepNumber);
        return en
          ? { ...step, titleEn: en.titleEn, descriptionEn: en.descriptionEn }
          : step;
      }),
      prohibitedActionsEn: overlay.prohibitedActionsEn,
      redFlagSymptomsEn: overlay.redFlagSymptomsEn,
    };
  });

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

export function getAllProtocolSlugs(): string[] {
  return FIRST_AID_PROTOCOLS.map((p) => p.slug);
}

export function getRelatedProtocols(
  currentSlug: string,
  category: string,
  limit = 3
): FirstAidProtocolItem[] {
  // First prefer same category protocols excluding current
  const sameCategory = FIRST_AID_PROTOCOLS.filter(
    (p) => p.slug !== currentSlug && p.category === category
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  // Otherwise fill with other protocols
  const others = FIRST_AID_PROTOCOLS.filter(
    (p) => p.slug !== currentSlug && p.category !== category
  );
  return [...sameCategory, ...others].slice(0, limit);
}
