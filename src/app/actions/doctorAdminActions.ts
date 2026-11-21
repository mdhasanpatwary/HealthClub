"use server";

import { prisma } from "@/lib/prisma";
import { Prisma } from "@/generated/client/client";
import { Doctor } from "@/services/db";
import { logger } from "@/lib/logger";
import { PaginatedResult } from "@/types/pagination";
import { formatDoctor, DOCTOR_ADMIN_SELECT_FIELDS } from "@/lib/doctorFormat";
import { stripInternalDoctorNotice } from "@/lib/doctorChamberUtils";
import {
  verifyDoctorAdmin,
  bustDoctorCaches,
  normalizeDoctorCleanKey,
} from "@/lib/doctorAdminUtils";

export interface GetPaginatedDoctorsAdminParams {
  page?: number;
  pageSize?: number;
  search?: string;
  department?: string;
  upazila?: string;
  isActive?: boolean;
  statusFilter?: "all" | "pending" | "active" | "duplicate";
}

export interface PaginatedDoctorsAdminResult extends PaginatedResult<Doctor> {
  pendingCount: number;
  uniqueDoctorsCount: number;
  duplicateCount: number;
}

export async function getPaginatedDoctorsAdminAction(
  params?: GetPaginatedDoctorsAdminParams
): Promise<PaginatedDoctorsAdminResult> {
  if (!(await verifyDoctorAdmin())) {
    return {
      data: [],
      totalItems: 0,
      totalPages: 1,
      currentPage: 1,
      pageSize: params?.pageSize || 10,
      pendingCount: 0,
      uniqueDoctorsCount: 0,
      duplicateCount: 0,
    };
  }

  const page = Math.max(1, params?.page || 1);
  const pageSize = Math.max(1, params?.pageSize || 10);
  const search = params?.search?.trim();
  const department = params?.department;
  const upazila = params?.upazila;
  const isActive = params?.isActive;
  const statusFilter = params?.statusFilter;

  const where: Prisma.DoctorWhereInput = {};
  if (department && department !== "all") {
    where.department = department;
  }
  if (upazila && upazila !== "all") {
    where.upazila = upazila;
  }
  if (isActive !== undefined) {
    where.isActive = isActive;
  }
  if (search) {
    where.OR = [
      { name: { contains: search, mode: "insensitive" } },
      { nameEn: { contains: search, mode: "insensitive" } },
      { specialty: { contains: search, mode: "insensitive" } },
      { department: { contains: search, mode: "insensitive" } },
      { chamberName: { contains: search, mode: "insensitive" } },
      { chamberAddress: { contains: search, mode: "insensitive" } },
      { serialPhone: { contains: search, mode: "insensitive" } },
      { partner: { is: { name: { contains: search, mode: "insensitive" } } } },
      { partner: { is: { logoText: { contains: search, mode: "insensitive" } } } },
    ];
  }

  try {
    // 1. Compute unique doctor counts and identify duplicates across active records
    const allActiveDocs = await prisma.doctor.findMany({
      where: { isActive: true },
      select: { id: true, name: true },
    });

    const duplicateMap = new Map<string, string[]>();
    for (const doc of allActiveDocs) {
      const key = normalizeDoctorCleanKey(doc.name);
      if (!key) continue;
      if (!duplicateMap.has(key)) duplicateMap.set(key, []);
      duplicateMap.get(key)!.push(doc.id);
    }

    const uniqueDoctorsCount = duplicateMap.size;
    const duplicateIds: string[] = [];
    for (const ids of duplicateMap.values()) {
      if (ids.length > 1) {
        duplicateIds.push(...ids);
      }
    }
    const duplicateCount = duplicateIds.length;

    // If duplicate filter is active, restrict query to duplicate doctor IDs
    if (statusFilter === "duplicate") {
      where.id = { in: duplicateIds };
    }

    const [totalItems, data, pendingCount] = await Promise.all([
      prisma.doctor.count({ where }),
      prisma.doctor.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * pageSize,
        take: pageSize,
        select: {
          ...DOCTOR_ADMIN_SELECT_FIELDS,
          imageUrl: false,
        },
      }),
      prisma.doctor.count({ where: { isActive: false } }),
    ]);

    // Non-blocking auto-cleanup of legacy partner notice tags in the database
    prisma.doctor
      .findMany({
        where: { notice: { contains: "[পার্টনার আবেদন:" } },
        select: { id: true, notice: true },
        take: 20,
      })
      .then((legacyDocs) => {
        for (const d of legacyDocs) {
          prisma.doctor
            .update({
              where: { id: d.id },
              data: {
                notice: stripInternalDoctorNotice(d.notice),
                isActive: true,
                availableToday: true,
              },
            })
            .catch(() => {});
        }
      })
      .catch(() => {});

    return {
      data: data.map(formatDoctor),
      totalItems,
      totalPages: Math.max(1, Math.ceil(totalItems / pageSize)),
      currentPage: page,
      pageSize,
      pendingCount,
      uniqueDoctorsCount,
      duplicateCount,
    };
  } catch (error) {
    logger.error("Error in getPaginatedDoctorsAdminAction:", error);
    return {
      data: [],
      totalItems: 0,
      totalPages: 1,
      currentPage: 1,
      pageSize,
      pendingCount: 0,
      uniqueDoctorsCount: 0,
      duplicateCount: 0,
    };
  }
}

export async function revalidateDoctorsAction(): Promise<{ success: boolean; message: string }> {
  if (!(await verifyDoctorAdmin())) {
    return { success: false, message: "অনুমতি নেই।" };
  }
  bustDoctorCaches();
  return { success: true, message: "ডাক্তার ডিরেক্টরি ক্যাশ সফলভাবে রিফ্রেশ ও সিঙ্ক করা হয়েছে।" };
}
