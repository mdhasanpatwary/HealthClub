"use client";

import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Pagination } from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatNum } from "@/lib/utils";
import { exportToCsv } from "@/lib/exportUtils";
import { HospitalBillRecord } from "@/app/actions/hospitalBillActions";
import { Download, Pencil, Trash2, FileSpreadsheet } from "lucide-react";

interface HospitalBillsTableProps {
  bills: HospitalBillRecord[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  loading?: boolean;
  onEdit: (bill: HospitalBillRecord) => void;
  onDelete: (id: string) => void;
  partners: Array<{ id: string; name: string }>;
  selectedPartner: string;
  onPartnerChange: (partnerId: string) => void;
  selectedMonth: string;
  onMonthChange: (month: string) => void;
}

export function HospitalBillsTable({
  bills,
  totalItems,
  totalPages,
  currentPage,
  pageSize,
  onPageChange,
  loading = false,
  onEdit,
  onDelete,
  partners,
  selectedPartner,
  onPartnerChange,
  selectedMonth,
  onMonthChange,
}: HospitalBillsTableProps) {
  const getMethodBadge = (method: string | null) => {
    switch (method) {
      case "bkash":
        return <Badge className="bg-pink-500/15 text-pink-700 dark:text-pink-400 border-pink-500/30 font-medium">বিকাশ</Badge>;
      case "bank":
        return <Badge className="bg-blue-500/15 text-blue-700 dark:text-blue-400 border-blue-500/30 font-medium">ব্যাংক</Badge>;
      case "cheque":
        return <Badge className="bg-purple-500/15 text-purple-700 dark:text-purple-400 border-purple-500/30 font-medium">চেক</Badge>;
      case "nagad":
        return <Badge className="bg-orange-500/15 text-orange-700 dark:text-orange-400 border-orange-500/30 font-medium">নগদ</Badge>;
      case "cash":
      default:
        return <Badge className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/30 font-medium">ক্যাশ</Badge>;
    }
  };

  const formatDateBn = (dateVal: string | Date) => {
    try {
      const d = new Date(dateVal);
      return d.toLocaleDateString("bn-BD", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch {
      return String(dateVal);
    }
  };

  const handleExport = () => {
    exportToCsv(
      bills,
      "healthclub_hospital_bills",
      [
        { header: "বিল আইডি", accessor: "id" },
        { header: "হাসপাতালের নাম", accessor: "partnerName" },
        { header: "টাকার পরিমাণ (BDT)", accessor: "amount" },
        {
          header: "প্রাপ্তির তারিখ",
          accessor: (b) => new Date(b.receivedAt).toISOString().split("T")[0],
        },
        { header: "পেমেন্ট মাধ্যম", accessor: (b) => b.method || "cash" },
        { header: "নোট / রেফারেন্স", accessor: (b) => b.notes || "" },
      ],
      {
        emptyMessage: "এক্সপোর্ট করার জন্য কোনো বিল রেকর্ড নেই।",
        successMessage: "হাসপাতাল বিল রিপোর্ট সফলভাবে ডাউনলোড হয়েছে।",
      }
    );
  };

  // Generate recent 12 months for the month selector
  const monthOptions = React.useMemo(() => {
    const list = [{ value: "all", label: "সকল মাস ও বছর" }];
    const now = new Date();
    for (let i = 0; i < 12; i++) {
      const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 1));
      const val = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
      const label = d.toLocaleDateString("bn-BD", { month: "long", year: "numeric" });
      list.push({ value: val, label });
    }
    return list;
  }, []);

  const partnerFilterItems = React.useMemo(() => [
    { value: "all", label: "সকল হাসপাতাল" },
    ...partners.map((p) => ({ value: p.id, label: p.name })),
  ], [partners]);

  return (
    <Card className="border-border shadow-xs">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4">
        <div>
          <CardTitle className="text-lg font-bold text-foreground">
            বিল কালেকশন হিস্ট্রি ও রিপোর্ট
          </CardTitle>
          <CardDescription className="text-xs text-muted-foreground">
            হাসপাতাল থেকে প্রাপ্ত সকল বিলের বিস্তারিত তালিকা ও হিসাব
          </CardDescription>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Partner Filter */}
          <Select
            items={partnerFilterItems}
            value={selectedPartner}
            onValueChange={(val) => onPartnerChange(val || "all")}
          >
            <SelectTrigger className="w-[180px] h-9 text-xs">
              <SelectValue placeholder="সকল হাসপাতাল">
                {(val: string | null) =>
                  val === "all" || !val
                    ? "সকল হাসপাতাল"
                    : partners.find((p) => p.id === val)?.name || null
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="max-h-60">
              <SelectItem value="all">সকল হাসপাতাল</SelectItem>
              {partners.map((p) => (
                <SelectItem key={p.id} value={p.id} className="text-xs">
                  {p.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Month Filter */}
          <Select
            items={monthOptions}
            value={selectedMonth}
            onValueChange={(val) => onMonthChange(val || "all")}
          >
            <SelectTrigger className="w-[170px] h-9 text-xs">
              <SelectValue placeholder="মাস নির্বাচন">
                {(val: string | null) =>
                  monthOptions.find((m) => m.value === val)?.label || null
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="max-h-60">
              {monthOptions.map((m) => (
                <SelectItem key={m.value} value={m.value} className="text-xs">
                  {m.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* CSV Export Button */}
          <Button
            onClick={handleExport}
            variant="outline"
            size="sm"
            className="h-9 gap-1.5 text-xs font-semibold"
            disabled={bills.length === 0}
          >
            <Download className="h-3.5 w-3.5" />
            CSV এক্সপোর্ট
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/40 hover:bg-muted/40">
                <TableHead className="w-[140px] text-xs font-bold">তারিখ</TableHead>
                <TableHead className="text-xs font-bold">হাসপাতাল / প্রতিষ্ঠান</TableHead>
                <TableHead className="text-right text-xs font-bold">প্রাপ্ত টাকা</TableHead>
                <TableHead className="text-center text-xs font-bold">মাধ্যম</TableHead>
                <TableHead className="text-xs font-bold">বিবরণ / নোট</TableHead>
                <TableHead className="w-[100px] text-right text-xs font-bold">অ্যাকশন</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-36" /></TableCell>
                    <TableCell className="text-right"><Skeleton className="h-4 w-20 ml-auto" /></TableCell>
                    <TableCell className="text-center"><Skeleton className="h-5 w-14 mx-auto rounded-full" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                    <TableCell className="text-right"><Skeleton className="h-8 w-16 ml-auto" /></TableCell>
                  </TableRow>
                ))
              ) : bills.length > 0 ? (
                bills.map((bill) => (
                  <TableRow key={bill.id} className="hover:bg-muted/30 transition-colors">
                    <TableCell className="text-xs font-medium text-foreground whitespace-nowrap">
                      {formatDateBn(bill.receivedAt)}
                    </TableCell>
                    <TableCell className="text-xs font-semibold text-foreground">
                      {bill.partnerName}
                    </TableCell>
                    <TableCell className="text-right text-sm font-bold text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                      ৳{formatNum(bill.amount.toLocaleString("en-US"))}
                    </TableCell>
                    <TableCell className="text-center">
                      {getMethodBadge(bill.method)}
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground max-w-xs truncate">
                      {bill.notes || "—"}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-foreground"
                          onClick={() => onEdit(bill)}
                          title="সম্পাদনা করুন"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive hover:bg-destructive/10"
                          onClick={() => {
                            if (window.confirm("আপনি কি নিশ্চিতভাবে এই বিল এন্ট্রি মুছে ফেলতে চান?")) {
                              onDelete(bill.id);
                            }
                          }}
                          title="মুছে ফেলুন"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12">
                    <div className="flex flex-col items-center justify-center space-y-2 text-muted-foreground">
                      <FileSpreadsheet className="h-10 w-10 stroke-1 text-muted-foreground/50" />
                      <p className="text-sm font-medium">কোনো বিল কালেকশন পাওয়া যায়নি।</p>
                      <p className="text-xs">নতুন বিল এন্ট্রি যোগ করতে উপরের বাটনে ক্লিক করুন।</p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {totalPages > 1 && (
          <div className="p-4 border-t border-border flex items-center justify-between">
            <p className="text-xs text-muted-foreground">
              মোট {formatNum(totalItems)} টি এন্ট্রির মধ্যে পৃষ্ঠা {formatNum(currentPage)} / {formatNum(totalPages)}
            </p>
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              pageSize={pageSize}
              totalItems={totalItems}
              onPageChange={onPageChange}
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
