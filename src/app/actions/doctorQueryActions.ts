"use server";

import {
  getDoctors,
  getDoctorsByDepartment,
  getDoctorImage,
  getDoctorById,
  getRelatedDoctors,
  getDoctorSitemapEntries,
  searchDoctors,
  DoctorSitemapEntry,
} from "@/dal/doctorQueries";
import { Doctor } from "@/services/db";

export type { DoctorSitemapEntry };

export async function getDoctorsAction(): Promise<Doctor[]> {
  return getDoctors();
}

export async function getDoctorsByDepartmentAction(department: string): Promise<Doctor[]> {
  return getDoctorsByDepartment(department);
}

export async function getDoctorImageAction(id: string): Promise<string | null> {
  return getDoctorImage(id);
}

export async function getDoctorByIdAction(idOrSlug: string) {
  return getDoctorById(idOrSlug);
}

export async function getRelatedDoctorsAction(
  department: string,
  excludeDoctorId: string,
  limit = 3
) {
  return getRelatedDoctors(department, excludeDoctorId, limit);
}

export async function getDoctorSitemapEntriesAction(): Promise<DoctorSitemapEntry[]> {
  return getDoctorSitemapEntries();
}

export async function searchDoctorsAction(
  query: string,
  options?: {
    department?: string;
    upazila?: string;
    limit?: number;
  }
) {
  return searchDoctors(query, options);
}
