"use client";

import { useState } from "react";
import {
  Search,
  Stethoscope,
  Download,
  UploadCloud,
  RefreshCw,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toBanglaNums } from "@/lib/utils";
import {
  Table,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Pagination } from "@/components/ui/pagination";
import { Doctor } from "@/services/db";
import { exportToCsv } from "@/lib/exportUtils";
import { BulkImportDialog } from "./BulkImportDialog";
import { DoctorsTableBody } from "./doctors/DoctorsTableBody";

interface DoctorsTabProps {
  doctors: Doctor[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  doctorSearch: string;
  setDoctorSearch: (val: string) => void;
  statusFilter?: "all" | "pending" | "active" | "duplicate";
  onStatusFilterChange?: (status: "all" | "pending" | "active" | "duplicate") => void;
  pendingCount?: number;
  uniqueDoctorsCount?: number;
  duplicateCount?: number;
  revalidating?: boolean;
  onRevalidate?: () => void;
  onApprove?: (id: string, name: string) => void;
  processingId?: string | null;
  onNewDoctorClick: () => void;
  onEditClick: (doc: Doctor) => void;
  onDeleteClick: (id: string, name: string) => void;
  loading?: boolean;
}

export function DoctorsTab({
  doctors,
  totalItems,
  totalPages,
  currentPage,
  pageSize,
  onPageChange,
  onPageSizeChange,
  doctorSearch,
  setDoctorSearch,
  statusFilter = "all",
  onStatusFilterChange,
  pendingCount = 0,
  uniqueDoctorsCount = 0,
  duplicateCount = 0,
  revalidating = false,
  onRevalidate,
  onApprove,
  processingId = null,
  onNewDoctorClick,
  onEditClick,
  onDeleteClick,
  loading = false,
}: DoctorsTabProps) {
  const [isImportOpen, setIsImportOpen] = useState(false);

  return (
    <>
      <Card className="border-border shadow-md">
        <CardHeader className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <CardTitle className="font-heading text-lg font-bold text-secondary flex items-center gap-2">
              <Stethoscope className="h-5 w-5 text-primary" />
              <span>ডাক্তারদের তালিকা</span>
            </CardTitle>
            <CardDescription className="text-xs text-muted-foreground mt-0.5">
              ডাক্তারদের তথ্য ও চেম্বারের সময়সূচি পরিচালনা করুন
              {uniqueDoctorsCount > 0 && (
                <span>
                  {" "}• মোট ইউনিক ডাক্তার:{" "}
                  <strong className="text-foreground">{toBanglaNums(uniqueDoctorsCount)} জন</strong>{" "}
                  (চেম্বার প্রোফাইল: {toBanglaNums(totalItems)}টি)
                </span>
              )}
            </CardDescription>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="নাম, পদবী বা চেম্বার দিয়ে খুঁজুন..."
                value={doctorSearch}
                onChange={(e) => {
                  setDoctorSearch(e.target.value);
                  onPageChange(1);
                }}
                className="pl-9 h-9 border-border bg-background"
              />
            </div>

            {onRevalidate && (
              <Button
                onClick={onRevalidate}
                variant="outline"
                size="sm"
                disabled={revalidating}
                className="border-border gap-1.5 text-xs font-semibold shrink-0 cursor-pointer"
                title="ফ্রন্টএন্ড ডাক্তার ডিরেক্টরি ক্যাশ রিফ্রেশ ও রিভ্যালিডেট করুন"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${revalidating ? "animate-spin text-primary" : "text-muted-foreground"}`} />
                <span>{revalidating ? "সিঙ্ক হচ্ছে..." : "ডিরেক্টরি সিঙ্ক"}</span>
              </Button>
            )}

            <Button
              onClick={() => setIsImportOpen(true)}
              variant="outline"
              size="sm"
              className="border-border gap-1.5 text-xs font-semibold shrink-0"
            >
              <UploadCloud className="h-3.5 w-3.5 text-primary" />
              <span>বাল্ক ইম্পোর্ট</span>
            </Button>

            <Button
              onClick={() =>
                exportToCsv(doctors, "healthclub_doctors", [
                  { header: "Doctor ID", accessor: "id" },
                  { header: "Name", accessor: "name" },
                  { header: "Specialty", accessor: "specialty" },
                  { header: "Department", accessor: "department" },
                  { header: "Degrees", accessor: "degrees" },
                  { header: "Designation", accessor: (d) => d.designation || "" },
                  { header: "Chamber Name", accessor: "chamberName" },
                  { header: "Chamber Address", accessor: "chamberAddress" },
                  { header: "Visiting Days", accessor: "visitingDays" },
                  { header: "Visiting Hours", accessor: "visitingHours" },
                  { header: "Serial Phone", accessor: "serialPhone" },
                  { header: "Fee", accessor: (d) => d.consultationFee || "" },
                ])
              }
              variant="outline"
              size="sm"
              className="border-border gap-1.5 text-xs font-semibold shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              <span>এক্সপোর্ট</span>
            </Button>

            <Button
              onClick={onNewDoctorClick}
              size="sm"
              className="bg-primary hover:bg-primary-dark text-white shrink-0 font-semibold"
            >
              + নতুন ডাক্তার যোগ করুন
            </Button>
          </div>
        </CardHeader>

      <CardContent className="p-0">
        {/* Status Filters and Notification Ribbon */}
        {onStatusFilterChange && (
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-border bg-muted/20">
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-background/80 rounded-xl border border-border/80 w-fit">
              <Button
                type="button"
                variant={statusFilter === "all" ? "default" : "ghost"}
                size="sm"
                onClick={() => {
                  onStatusFilterChange("all");
                  onPageChange(1);
                }}
                className={`text-xs h-7 px-3 rounded-lg cursor-pointer transition-colors ${
                  statusFilter === "all" ? "bg-primary text-white" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                সকল চেম্বার ({toBanglaNums(totalItems)})
              </Button>
              <Button
                type="button"
                variant={statusFilter === "pending" ? "default" : "ghost"}
                size="sm"
                onClick={() => {
                  onStatusFilterChange("pending");
                  onPageChange(1);
                }}
                className={`text-xs h-7 px-3 rounded-lg cursor-pointer transition-colors flex items-center gap-1.5 ${
                  statusFilter === "pending"
                    ? "bg-amber-600 text-white hover:bg-amber-700"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span>রিভিউ অপেক্ষমাণ</span>
                {pendingCount > 0 && (
                  <span
                    className={`inline-flex items-center justify-center px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                      statusFilter === "pending"
                        ? "bg-white text-amber-700"
                        : "bg-amber-500/20 text-amber-700 dark:text-amber-300"
                    }`}
                  >
                    {toBanglaNums(pendingCount)}
                  </span>
                )}
              </Button>
              <Button
                type="button"
                variant={statusFilter === "active" ? "default" : "ghost"}
                size="sm"
                onClick={() => {
                  onStatusFilterChange("active");
                  onPageChange(1);
                }}
                className={`text-xs h-7 px-3 rounded-lg cursor-pointer transition-colors ${
                  statusFilter === "active"
                    ? "bg-emerald-600 text-white hover:bg-emerald-700"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                অনুমোদিত ও লাইভ
              </Button>
              {duplicateCount > 0 && (
                <Button
                  type="button"
                  variant={statusFilter === "duplicate" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => {
                    onStatusFilterChange("duplicate");
                    onPageChange(1);
                  }}
                  className={`text-xs h-7 px-3 rounded-lg cursor-pointer transition-colors flex items-center gap-1.5 ${
                    statusFilter === "duplicate"
                      ? "bg-purple-600 text-white hover:bg-purple-700"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  title="যেসব ডাক্তারের একাধিক চেম্বার বা এন্ট্রি রয়েছে"
                >
                  <span>মাল্টি-চেম্বার / ডুপ্লিকেট</span>
                  <span
                    className={`inline-flex items-center justify-center px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                      statusFilter === "duplicate"
                        ? "bg-white text-purple-700"
                        : "bg-purple-500/20 text-purple-700 dark:text-purple-300"
                    }`}
                  >
                    {toBanglaNums(duplicateCount)}
                  </span>
                </Button>
              )}
            </div>

            {pendingCount > 0 && statusFilter !== "pending" && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  onStatusFilterChange("pending");
                  onPageChange(1);
                }}
                className="text-xs h-7 text-amber-700 dark:text-amber-400 border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 font-semibold gap-1.5 cursor-pointer"
              >
                <AlertCircle className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                <span>{toBanglaNums(pendingCount)}টি আবেদন পর্যালোচনার অপেক্ষায়</span>
              </Button>
            )}
          </div>
        )}

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="font-semibold text-secondary whitespace-nowrap">
                  নাম ও বিশেষজ্ঞতা
                </TableHead>
                <TableHead className="font-semibold text-secondary whitespace-nowrap">
                  বিভাগ
                </TableHead>
                <TableHead className="font-semibold text-secondary">
                  চেম্বার ও ঠিকানা
                </TableHead>
                <TableHead className="font-semibold text-secondary whitespace-nowrap">
                  রোগী দেখার সময়
                </TableHead>
                <TableHead className="font-semibold text-secondary whitespace-nowrap">
                  সিরিয়াল নম্বর
                </TableHead>
                <TableHead className="font-semibold text-secondary whitespace-nowrap">
                  স্ট্যাটাস
                </TableHead>
                <TableHead className="font-semibold text-secondary text-right whitespace-nowrap">
                  অ্যাকশন
                </TableHead>
              </TableRow>
            </TableHeader>
            <DoctorsTableBody
              loading={loading}
              pageSize={pageSize}
              doctors={doctors}
              statusFilter={statusFilter}
              processingId={processingId}
              onApprove={onApprove}
              onEditClick={onEditClick}
              onDeleteClick={onDeleteClick}
            />
          </Table>
        </div>

        {/* Pagination Footer */}
        {totalItems > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={pageSize}
            totalItems={totalItems}
            onPageChange={onPageChange}
            onPageSizeChange={onPageSizeChange}
            pageSizeOptions={[10, 20, 50, 100]}
            itemLabel="জন ডাক্তার"
          />
        )}
      </CardContent>
    </Card>

    {isImportOpen && (
      <BulkImportDialog
        isOpen={isImportOpen}
        onClose={() => setIsImportOpen(false)}
        entityType="doctors"
        onSuccess={() => {
          onPageChange(1);
          window.dispatchEvent(new Event("admin-data-change"));
        }}
      />
    )}
  </>
  );
}

