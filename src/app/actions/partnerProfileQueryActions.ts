"use server";

import {
  getPartnerById,
  getDoctorsByPartnerId,
  getRelatedPartners,
  getPartnerLookupList,
} from "@/dal/partnerQueries";
import { Doctor, Partner } from "@/services/db";
import { PartnerLookupItem } from "@/lib/partnerFormat";

export const getPartnerByIdAction = async (idOrSlug: string): Promise<Partner | null> => {
  return getPartnerById(idOrSlug);
};

export const getDoctorsByPartnerIdAction = async (partnerId: string): Promise<Doctor[]> => {
  return getDoctorsByPartnerId(partnerId);
};

export const getRelatedPartnersAction = async (
  category: string,
  currentId: string,
  limit: number = 3
): Promise<Partner[]> => {
  return getRelatedPartners(category, currentId, limit);
};

export const getPartnerLookupListAction = async (): Promise<PartnerLookupItem[]> => {
  return getPartnerLookupList();
};
