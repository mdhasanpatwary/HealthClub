"use client";

import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import { Doctor } from "@/services/db";
import {
  getDoctorImageAction,
  updateDoctorAction,
  addDoctorAction,
  deleteDoctorAction,
  approveDoctorAction,
  rejectDoctorAction,
} from "@/app/actions/doctorActions";
import {
  getPaginatedDoctorsAdminAction,
  revalidateDoctorsAction,
} from "@/app/actions/doctorAdminActions";
import { useDebounce } from "@/hooks/useDebounce";
import { logger } from "@/lib/logger";
import { getDoctorChambers, type DoctorChamberItem } from "@/lib/doctorChamberUtils";
import type { DoctorFormData } from "../components/DoctorDialog";

export function useAdminDoctors() {
  const [loading, setLoading] = useState(true);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [doctorSearch, setDoctorSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "pending" | "active" | "duplicate">("all");
  const [pendingCount, setPendingCount] = useState(0);
  const [uniqueDoctorsCount, setUniqueDoctorsCount] = useState(0);
  const [duplicateCount, setDuplicateCount] = useState(0);
  const [revalidating, setRevalidating] = useState(false);
  const [processingId, setProcessingId] = useState<string | null>(null);
  const debouncedSearch = useDebounce(doctorSearch, 300);

  const [isDoctorOpen, setIsDoctorOpen] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null);

  const [newDoctor, setNewDoctor] = useState<DoctorFormData>({
    name: "",
    nameEn: "",
    slug: "",
    specialty: "",
    department: "medicine",
    degrees: "",
    designation: "",
    chamberName: "",
    chamberAddress: "",
    roomNo: "",
    visitingDays: "",
    visitingHours: "",
    serialPhone: "",
    consultationFee: "",
    imageUrl: "",
    upazila: "feni-sadar",
    isActive: true,
    availableToday: true,
    onLeaveUntil: "",
    notice: "",
    chambers: [] as DoctorChamberItem[],
  });

  const loadDoctors = useCallback(async () => {
    try {
      const activeParam =
        statusFilter === "pending" ? false : statusFilter === "active" ? true : undefined;
      const res = await getPaginatedDoctorsAdminAction({
        page,
        pageSize,
        search: debouncedSearch,
        isActive: activeParam,
        statusFilter,
      });
      setDoctors(res.data);
      setTotalItems(res.totalItems);
      setTotalPages(res.totalPages);
      setPendingCount(res.pendingCount ?? 0);
      setUniqueDoctorsCount(res.uniqueDoctorsCount ?? 0);
      setDuplicateCount(res.duplicateCount ?? 0);
    } catch (error) {
      logger.error("Failed to load admin doctors:", error);
      toast.error("ডাক্তারদের তথ্য লোড করতে সমস্যা হয়েছে।");
    } finally {
      setLoading(false);
    }
  }, [page, pageSize, debouncedSearch, statusFilter]);

  useEffect(() => {
    let isMounted = true;
    Promise.resolve().then(() => {
      if (isMounted) {
        loadDoctors();
      }
    });
    return () => {
      isMounted = false;
    };
  }, [loadDoctors]);


  const handleOpenNewDoctor = () => {
    setEditingDoctor(null);
    setNewDoctor({
      name: "",
      nameEn: "",
      slug: "",
      specialty: "",
      department: "medicine",
      degrees: "",
      designation: "",
      chamberName: "",
      chamberAddress: "",
      roomNo: "",
      visitingDays: "",
      visitingHours: "",
      serialPhone: "",
      consultationFee: "",
      imageUrl: "",
      upazila: "feni-sadar",
      isActive: true,
      availableToday: true,
      onLeaveUntil: "",
      notice: "",
      chambers: [],
    });
    setIsDoctorOpen(true);
  };

  const handleEditDoctor = async (doc: Doctor) => {
    setEditingDoctor(doc);
    const docChambers = getDoctorChambers(doc);
    setNewDoctor({
      name: doc.name,
      nameEn: doc.nameEn || "",
      slug: doc.slug || "",
      specialty: doc.specialty,
      department: doc.department,
      degrees: doc.degrees,
      designation: doc.designation,
      chamberName: doc.chamberName,
      chamberAddress: doc.chamberAddress,
      roomNo: doc.roomNo || "",
      visitingDays: doc.visitingDays,
      visitingHours: doc.visitingHours,
      serialPhone: doc.serialPhone,
      consultationFee: doc.consultationFee || "",
      imageUrl: doc.imageUrl || "",
      upazila: doc.upazila || "feni-sadar",
      isActive: doc.isActive !== false,
      availableToday: doc.availableToday !== false,
      onLeaveUntil: doc.onLeaveUntil ? doc.onLeaveUntil.slice(0, 10) : "",
      notice: doc.notice || "",
      chambers: docChambers,
    });
    setIsDoctorOpen(true);

    if (!doc.imageUrl) {
      try {
        const img = await getDoctorImageAction(doc.id);
        if (img) {
          setNewDoctor((prev) => ({
            ...prev,
            imageUrl: img,
          }));
        }
      } catch {
        // ignore background image fetch error
      }
    }
  };

  const handleSaveDoctor = async (formData?: DoctorFormData | React.FormEvent) => {
    if (formData && "preventDefault" in formData) {
      formData.preventDefault();
    }
    const dataToSave = formData && !("preventDefault" in formData) ? formData : newDoctor;

    if (!dataToSave.name || !dataToSave.specialty || !dataToSave.chamberName || !dataToSave.serialPhone) {
      toast.error("সবগুলো আবশ্যক তথ্য পূরণ করুন।");
      return;
    }

    try {
      if (editingDoctor) {
        const res = await updateDoctorAction(editingDoctor.id, dataToSave);
        if (res.success) {
          toast.success("ডাক্তারের তথ্য সফলভাবে আপডেট হয়েছে!");
          setIsDoctorOpen(false);
          await loadDoctors();
        } else {
          toast.error(res.error || "আপডেট ব্যর্থ হয়েছে।");
        }
      } else {
        const res = await addDoctorAction(dataToSave);
        if (res.success) {
          toast.success("নতুন ডাক্তার সফলভাবে যুক্ত হয়েছে!");
          setIsDoctorOpen(false);
          await loadDoctors();
        } else {
          toast.error(res.error || "যুক্ত করা ব্যর্থ হয়েছে।");
        }
      }
    } catch (error) {
      logger.error("Error saving doctor:", error);
      toast.error("প্রক্রিয়াটি সম্পন্ন করতে সমস্যা হয়েছে।");
    }
  };

  const handleApproveDoctor = async (id: string, name: string) => {
    if (processingId) return;
    setProcessingId(id);
    try {
      const res = await approveDoctorAction(id);
      if (res.success) {
        toast.success(res.message || `"${name}" সফলভাবে অনুমোদিত হয়েছে এবং মূল ডিরেক্টরিতে যুক্ত করা হয়েছে!`);
        await loadDoctors();
        window.dispatchEvent(new Event("admin-data-change"));
      } else {
        toast.error(res.error || "অনুমোদন ব্যর্থ হয়েছে।");
      }
    } catch (error) {
      logger.error("Error approving doctor:", error);
      toast.error("সার্ভার ত্রুটি।");
    } finally {
      setProcessingId(null);
    }
  };

  const handleRejectDoctor = async (id: string, name: string) => {
    if (processingId) return;
    if (!confirm(`আপনি কি নিশ্চিতভাবে "${name}" ডাক্তারের আবেদনটি বাতিল করতে চান?`)) return;
    setProcessingId(id);
    try {
      const res = await rejectDoctorAction(id);
      if (res.success) {
        toast.success(`"${name}" এর আবেদন সফলভাবে বাতিল করা হয়েছে।`);
        await loadDoctors();
        window.dispatchEvent(new Event("admin-data-change"));
      } else {
        toast.error(res.error || "বাতিল করতে সমস্যা হয়েছে।");
      }
    } catch (error) {
      logger.error("Error rejecting doctor:", error);
      toast.error("সার্ভার ত্রুটি।");
    } finally {
      setProcessingId(null);
    }
  };

  const handleDeleteDoctor = async (id: string, name: string) => {
    if (!confirm(`আপনি কি নিশ্চিতভাবে "${name}" ডাক্তারকে ডিলিট করতে চান?`)) return;

    try {
      const res = await deleteDoctorAction(id);
      if (res.success) {
        toast.success("ডাক্তার সফলভাবে ডিলিট হয়েছে!");
        await loadDoctors();
      } else {
        toast.error(res.error || "ডিলিট ব্যর্থ হয়েছে।");
      }
    } catch (error) {
      logger.error("Error deleting doctor:", error);
      toast.error("ডিলিট করতে সমস্যা হয়েছে।");
    }
  };

  const handleRevalidateDirectory = async () => {
    try {
      setRevalidating(true);
      const res = await revalidateDoctorsAction();
      if (res.success) {
        toast.success(res.message);
        await loadDoctors();
        window.dispatchEvent(new Event("admin-data-change"));
      } else {
        toast.error(res.message);
      }
    } catch {
      toast.error("ক্যাশ সিঙ্ক করতে সমস্যা হয়েছে।");
    } finally {
      setRevalidating(false);
    }
  };

  return {
    loading,
    doctors,
    totalItems,
    totalPages,
    page,
    setPage,
    pageSize,
    setPageSize,
    doctorSearch,
    setDoctorSearch,
    statusFilter,
    setStatusFilter,
    pendingCount,
    uniqueDoctorsCount,
    duplicateCount,
    revalidating,
    handleRevalidateDirectory,
    processingId,
    isDoctorOpen,
    setIsDoctorOpen,
    editingDoctor,
    newDoctor,
    setNewDoctor,
    handleOpenNewDoctor,
    handleEditDoctor,
    handleSaveDoctor,
    handleApproveDoctor,
    handleRejectDoctor,
    handleDeleteDoctor,
    loadDoctors,
  };
}

