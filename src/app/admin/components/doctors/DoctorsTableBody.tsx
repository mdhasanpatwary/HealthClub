"use client";

import { Doctor } from "@/services/db";
import { TableBody, TableCell, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { DoctorAvailabilityBadge } from "@/components/ui/doctors/DoctorAvailabilityBadge";
import { Edit3, Trash2, Phone, CheckCircle2, Loader2, Layers } from "lucide-react";

interface DoctorsTableBodyProps {
  loading: boolean;
  pageSize: number;
  doctors: Doctor[];
  statusFilter?: "all" | "pending" | "active" | "duplicate";
  processingId?: string | null;
  onApprove?: (id: string, name: string) => void;
  onEditClick: (doc: Doctor) => void;
  onDeleteClick: (id: string, name: string) => void;
}

export function DoctorsTableBody({
  loading,
  pageSize,
  doctors,
  statusFilter,
  processingId,
  onApprove,
  onEditClick,
  onDeleteClick,
}: DoctorsTableBodyProps) {
  if (loading) {
    return (
      <TableBody className="text-xs sm:text-sm">
        {Array.from({ length: Math.min(pageSize, 10) }).map((_, i) => (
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
        ))}
      </TableBody>
    );
  }

  if (doctors.length === 0) {
    return (
      <TableBody className="text-xs sm:text-sm">
        <TableRow>
          <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
            কোনো ডাক্তার পাওয়া যায়নি
          </TableCell>
        </TableRow>
      </TableBody>
    );
  }

  return (
    <TableBody className="text-xs sm:text-sm">
      {doctors.map((doc) => (
        <TableRow key={doc.id}>
          <TableCell className="font-bold text-secondary whitespace-nowrap">
            <div>
              <div className="flex items-center gap-1.5">
                <p>{doc.name}</p>
                {statusFilter === "duplicate" && (
                  <span className="inline-flex items-center gap-0.5 text-[10px] bg-purple-500/15 text-purple-700 dark:text-purple-300 px-1.5 py-0.2 rounded font-medium border border-purple-500/30">
                    <Layers className="h-2.5 w-2.5" />
                    <span>মাল্টি-চেম্বার</span>
                  </span>
                )}
              </div>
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
      ))}
    </TableBody>
  );
}
