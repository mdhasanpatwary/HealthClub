"use client";

import React, { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { PlusCircle, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import {
  getHospitalBillsAction,
  getHospitalBillStatsAction,
  deleteHospitalBillAction,
  HospitalBillRecord,
  HospitalBillStats,
} from "@/app/actions/hospitalBillActions";
import { HospitalBillStatsCards } from "./HospitalBillStatsCards";
import { HospitalBillsTable } from "./HospitalBillsTable";
import { HospitalBillDialog } from "./HospitalBillDialog";
import { PartnerRevenueBreakdown } from "./PartnerRevenueBreakdown";

interface HospitalBillsClientProps {
  initialBills: HospitalBillRecord[];
  initialTotalItems: number;
  initialTotalPages: number;
  initialStats: HospitalBillStats;
  partners: Array<{ id: string; name: string; category?: string }>;
}

export function HospitalBillsClient({
  initialBills,
  initialTotalItems,
  initialTotalPages,
  initialStats,
  partners,
}: HospitalBillsClientProps) {
  const [bills, setBills] = useState<HospitalBillRecord[]>(initialBills);
  const [totalItems, setTotalItems] = useState(initialTotalItems);
  const [totalPages, setTotalPages] = useState(initialTotalPages);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(20);
  const [stats, setStats] = useState<HospitalBillStats>(initialStats);
  const [loading, setLoading] = useState(false);

  // Filter states
  const [selectedPartner, setSelectedPartner] = useState("all");
  const [selectedMonth, setSelectedMonth] = useState("all");

  // Dialog states
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingBill, setEditingBill] = useState<HospitalBillRecord | null>(null);

  const fetchBills = useCallback(
    async (page = currentPage, partnerId = selectedPartner, yearMonth = selectedMonth) => {
      setLoading(true);
      try {
        const [billsRes, statsRes] = await Promise.all([
          getHospitalBillsAction({
            page,
            pageSize,
            partnerId,
            yearMonth,
          }),
          getHospitalBillStatsAction(),
        ]);

        if (billsRes.success) {
          setBills(billsRes.data as HospitalBillRecord[]);
          setTotalItems(billsRes.totalItems || 0);
          setTotalPages(billsRes.totalPages || 1);
          setCurrentPage(billsRes.currentPage || 1);
        } else {
          toast.error(billsRes.error || "বিল লোড করা যায়নি।");
        }

        if (statsRes.success) {
          setStats(statsRes.stats);
        }
      } catch {
        toast.error("ডেটা লোড করতে সমস্যা হয়েছে।");
      } finally {
        setLoading(false);
      }
    },
    [currentPage, pageSize, selectedPartner, selectedMonth]
  );

  const handlePartnerChange = (partnerId: string) => {
    setSelectedPartner(partnerId);
    setCurrentPage(1);
    fetchBills(1, partnerId, selectedMonth);
  };

  const handleMonthChange = (month: string) => {
    setSelectedMonth(month);
    setCurrentPage(1);
    fetchBills(1, selectedPartner, month);
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    fetchBills(newPage, selectedPartner, selectedMonth);
  };

  const handleOpenAddDialog = () => {
    setEditingBill(null);
    setIsDialogOpen(true);
  };

  const handleOpenEditDialog = (bill: HospitalBillRecord) => {
    setEditingBill(bill);
    setIsDialogOpen(true);
  };

  const handleDeleteBill = async (id: string) => {
    try {
      const res = await deleteHospitalBillAction(id);
      if (res.success) {
        toast.success("বিল এন্ট্রি সফলভাবে মুছে ফেলা হয়েছে।");
        fetchBills(currentPage, selectedPartner, selectedMonth);
        window.dispatchEvent(new Event("admin-data-change"));
      } else {
        toast.error(res.error || "মুছে ফেলা সম্ভব হয়নি।");
      }
    } catch {
      toast.error("বিল মুছে ফেলতে সমস্যা হয়েছে।");
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground font-heading">
            হাসপাতাল বিল কালেকশন ও রাজস্ব
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            অংশীদার হাসপাতাল ও ডায়াগনস্টিক সেন্টার থেকে প্রাপ্ত রোগী রেফারেল বিল এন্ট্রি, ট্র্যাকিং ও রিপোর্ট
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => fetchBills(currentPage, selectedPartner, selectedMonth)}
            disabled={loading}
            className="h-9 gap-1 text-xs"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            রিফ্রেশ
          </Button>
          <Button
            onClick={handleOpenAddDialog}
            size="sm"
            className="h-9 gap-1.5 text-xs font-semibold"
          >
            <PlusCircle className="h-4 w-4" />
            নতুন বিল এন্ট্রি
          </Button>
        </div>
      </div>

      {/* Summary Stats Cards */}
      <HospitalBillStatsCards stats={stats} loading={loading} />

      {/* Revenue Breakdown by Partner */}
      <PartnerRevenueBreakdown
        breakdown={stats.partnerBreakdown}
        totalRevenue={stats.totalAmount}
      />

      {/* Table & Filtering */}
      <HospitalBillsTable
        bills={bills}
        totalItems={totalItems}
        totalPages={totalPages}
        currentPage={currentPage}
        pageSize={pageSize}
        onPageChange={handlePageChange}
        loading={loading}
        onEdit={handleOpenEditDialog}
        onDelete={handleDeleteBill}
        partners={partners}
        selectedPartner={selectedPartner}
        onPartnerChange={handlePartnerChange}
        selectedMonth={selectedMonth}
        onMonthChange={handleMonthChange}
      />

      {/* Add / Edit Dialog */}
      <HospitalBillDialog
        isOpen={isDialogOpen}
        onClose={() => {
          setIsDialogOpen(false);
          setEditingBill(null);
        }}
        onSuccess={() => {
          fetchBills(currentPage, selectedPartner, selectedMonth);
          window.dispatchEvent(new Event("admin-data-change"));
        }}
        initialData={editingBill}
        partners={partners}
      />
    </div>
  );
}
