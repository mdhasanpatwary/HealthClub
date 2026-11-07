"use client";

import { useState } from "react";
import {
  Search,
  Edit3,
  Trash2,
  Phone,
  Stethoscope,
  Download,
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toBanglaNums } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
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
import { DoctorAvailabilityBadge } from "@/components/ui/doctors/DoctorAvailabilityBadge";

import { Skeleton } from "@/components/ui/skeleton";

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
  statusFilter?: "all" | "pending" | "active";
  onStatusFilterChange?: (status: "all" | "pending" | "active") => void;
  pendingCount?: number;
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
            <CardDescription>ডাক্তারদের তথ্য, চেম্বারের সময়সূচি এবং সিরিয়াল নম্বর পরিচালনা করুন</CardDescription>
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
                সকল ডাক্তার ({toBanglaNums(totalItems)})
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
            <TableBody className="text-xs sm:text-sm">
              {loading ? (
                Array.from({ length: Math.min(pageSize, 10) }).map((_, i) => (
                  <TableRow key={`skeleton-${i}`} className="hover:bg-transparent">
                    <TableCell>
                      <div className="space-y-1.5 py-1">
                        <Skeleton className="h-4 w-36" />
                        <Skeleton className="h-3 w-28" />
                      </div>
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-5 w-20 rounded-full" />
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-3 w-24" />
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <Skeleton className="h-4 w-28" />
                        <Skeleton className="h-3 w-20" />
                      </div>
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-24 font-mono" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-5 w-20 rounded-full" />
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Skeleton className="h-7 w-7 rounded-md" />
                        <Skeleton className="h-7 w-7 rounded-md" />
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : doctors.length > 0 ? (
                doctors.map((doc) => (
                  <TableRow key={doc.id}>
                    <TableCell className="font-bold text-secondary whitespace-nowrap">
                      <div>
                        <p>{doc.name}</p>
                        <p
                          className="text-[11px] text-muted-foreground font-normal leading-tight line-clamp-2 overflow-hidden max-w-xs"
                          title={doc.degrees}
                        >
                          {doc.degrees}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      <div className="space-y-1.5">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary">
                          {doc.specialty}
                        </span>
                        <div>
                          <DoctorAvailabilityBadge doctor={doc} size="sm" />
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-foreground">{doc.chamberName}</p>
                        <p className="text-[11px] text-muted-foreground">{doc.chamberAddress}</p>
                      </div>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      <div>
                        <p className="font-medium text-foreground">{doc.visitingDays}</p>
                        <p className="text-[11px] text-muted-foreground">{doc.visitingHours}</p>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-xs whitespace-nowrap text-primary font-semibold">
                      <div className="flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        <span>{doc.serialPhone}</span>
                      </div>
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      {doc.isActive ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                          অনুমোদিত
                        </span>
                      ) : (
                        <div className="space-y-1 max-w-[150px]">
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30">
                            <span className="h-1.5 w-1.5 rounded-full bg-amber-600 dark:bg-amber-400" />
                            রিভিউ অপেক্ষমাণ
                          </span>
                          {doc.partnerId ? (
                            <p
                              className="text-[10px] text-amber-700 dark:text-amber-400 font-medium line-clamp-1 truncate"
                              title={`পার্টনার আবেদন: ${doc.chamberName}`}
                            >
                              পার্টনার: {doc.chamberName}
                            </p>
                          ) : doc.notice ? (
                            <p
                              className="text-[10px] text-muted-foreground line-clamp-1 truncate"
                              title={doc.notice}
                            >
                              {doc.notice}
                            </p>
                          ) : null}
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end items-center gap-1">
                        {!doc.isActive && onApprove && (
                          <Button
                            size="sm"
                            onClick={() => onApprove(doc.id, doc.name)}
                            disabled={processingId === doc.id}
                            className="h-8 px-2.5 text-xs bg-emerald-600 hover:bg-emerald-700 text-white font-bold gap-1 cursor-pointer shrink-0"
                            title="অনুমোদন করে মূল ডিরেক্টরিতে যোগ করুন"
                          >
                            {processingId === doc.id ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <CheckCircle2 className="h-3.5 w-3.5" />
                            )}
                            <span>অনুমোদন</span>
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onEditClick(doc)}
                          aria-label={`ডাঃ ${doc.name} এর তথ্য এডিট করুন`}
                          className="h-8 w-8 text-primary hover:text-primary-dark hover:bg-primary-light cursor-pointer"
                        >
                          <Edit3 className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onDeleteClick(doc.id, doc.name)}
                          aria-label={`ডাঃ ${doc.name} ডিলিট করুন`}
                          className="h-8 w-8 text-destructive hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                    কোনো ডাক্তার পাওয়া যায়নি
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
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

