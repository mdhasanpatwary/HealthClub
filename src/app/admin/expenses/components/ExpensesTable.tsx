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
import { Input } from "@/components/ui/input";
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
import { ExpenseRecord } from "@/app/actions/expenseActions";
import { EXPENSE_CATEGORIES, EXPENSE_PAYMENT_METHODS } from "@/lib/validations/expense";
import { Download, Pencil, Trash2, Receipt, Search } from "lucide-react";

interface ExpensesTableProps {
  expenses: ExpenseRecord[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  loading?: boolean;
  onEdit: (expense: ExpenseRecord) => void;
  onDelete: (id: string) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  selectedPaymentMethod: string;
  onPaymentMethodChange: (method: string) => void;
  selectedMonth: string;
  onMonthChange: (month: string) => void;
  searchQuery: string;
  onSearchChange: (search: string) => void;
}

export function ExpensesTable({
  expenses,
  totalItems,
  totalPages,
  currentPage,
  pageSize,
  onPageChange,
  loading = false,
  onEdit,
  onDelete,
  selectedCategory,
  onCategoryChange,
  selectedPaymentMethod,
  onPaymentMethodChange,
  selectedMonth,
  onMonthChange,
  searchQuery,
  onSearchChange,
}: ExpensesTableProps) {
  const categoryMap = React.useMemo(() => {
    return new Map<string, { label: string; color: string }>(
      EXPENSE_CATEGORIES.map((cat) => [cat.value, { label: cat.label, color: cat.color }])
    );
  }, []);

  const getMethodBadge = (method: string) => {
    switch (method) {
      case "bkash":
        return <Badge className="bg-pink-500/15 text-pink-700 dark:text-pink-400 border-pink-500/30 font-medium">বিকাশ</Badge>;
      case "nagad":
        return <Badge className="bg-orange-500/15 text-orange-700 dark:text-orange-400 border-orange-500/30 font-medium">নগদ</Badge>;
      case "bank":
        return <Badge className="bg-blue-500/15 text-blue-700 dark:text-blue-400 border-blue-500/30 font-medium">ব্যাংক</Badge>;
      case "cheque":
        return <Badge className="bg-purple-500/15 text-purple-700 dark:text-purple-400 border-purple-500/30 font-medium">চেক</Badge>;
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
      expenses,
      "healthclub_expenses",
      [
        { header: "আইডি", accessor: "id" },
        { header: "ব্যয়ের বিবরণ / শিরোনাম", accessor: "title" },
        { header: "টাকার পরিমাণ (BDT)", accessor: "amount" },
        {
          header: "খরচের খাত",
          accessor: (e) => categoryMap.get(e.category)?.label || e.category,
        },
        {
          header: "তারিখ",
          accessor: (e) => new Date(e.date).toISOString().split("T")[0],
        },
        { header: "পেমেন্ট মাধ্যম", accessor: (e) => e.paymentMethod },
        { header: "ভাউচার / মেমো নং", accessor: (e) => e.voucherNo || "" },
        { header: "এন্ট্রিকারী", accessor: (e) => e.recordedBy || "" },
        { header: "নোট / মন্তব্য", accessor: (e) => e.note || "" },
      ],
      {
        emptyMessage: "এক্সপোর্ট করার জন্য কোনো খরচ রেকর্ড নেই।",
        successMessage: "খরচের রিপোর্ট সফলভাবে CSV ফাইলে ডাউনলোড হয়েছে।",
      }
    );
  };

  const categoryOptions = React.useMemo(() => [
    { value: "all", label: "সকল ক্যাটাগরি" },
    ...EXPENSE_CATEGORIES.map((c) => ({ value: c.value, label: c.label })),
  ], []);

  const paymentMethodOptions = React.useMemo(() => [
    { value: "all", label: "সকল পেমেন্ট মাধ্যম" },
    ...EXPENSE_PAYMENT_METHODS.map((pm) => ({ value: pm.value, label: pm.label })),
  ], []);

  // Generate recent 12 months for selector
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

  return (
    <Card className="border-border shadow-xs">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 gap-3">
        <div>
          <CardTitle className="text-base font-bold text-foreground">খরচের তালিকা ও লেনদেন লগ</CardTitle>
          <CardDescription className="text-xs text-muted-foreground">
            মোট {formatNum(totalItems)} টি ব্যয়ের রেকর্ড সংরক্ষিত রয়েছে
          </CardDescription>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={handleExport}
          disabled={expenses.length === 0}
          className="h-8 gap-1.5 text-xs self-start sm:self-auto"
        >
          <Download className="h-3.5 w-3.5" />
          CSV এক্সপোর্ট
        </Button>
      </CardHeader>

      <CardContent className="p-0">
        {/* Filters bar */}
        <div className="p-4 border-y border-border bg-muted/20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="বিবরণ, ভাউচার বা নোট দিয়ে খুঁজুন..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="h-9 pl-8 text-xs bg-background"
            />
          </div>

          {/* Category Filter */}
          <Select
            items={categoryOptions}
            value={selectedCategory}
            onValueChange={(val) => onCategoryChange(val || "all")}
          >
            <SelectTrigger className="h-9 text-xs bg-background">
              <SelectValue placeholder="সকল ক্যাটাগরি">
                {(val: string | null) =>
                  categoryOptions.find((c) => c.value === val)?.label || "সকল ক্যাটাগরি"
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="max-h-60">
              {categoryOptions.map((cat) => (
                <SelectItem key={cat.value} value={cat.value} className="text-xs">
                  {cat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Payment Method Filter */}
          <Select
            items={paymentMethodOptions}
            value={selectedPaymentMethod}
            onValueChange={(val) => onPaymentMethodChange(val || "all")}
          >
            <SelectTrigger className="h-9 text-xs bg-background">
              <SelectValue placeholder="সকল পেমেন্ট মাধ্যম">
                {(val: string | null) =>
                  paymentMethodOptions.find((p) => p.value === val)?.label || "সকল পেমেন্ট মাধ্যম"
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="max-h-60">
              {paymentMethodOptions.map((pm) => (
                <SelectItem key={pm.value} value={pm.value} className="text-xs">
                  {pm.label}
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
            <SelectTrigger className="h-9 text-xs bg-background">
              <SelectValue placeholder="সকল মাস">
                {(val: string | null) =>
                  monthOptions.find((m) => m.value === val)?.label || "সকল মাস"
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
        </div>

        {/* Table view */}
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-muted/40">
              <TableRow>
                <TableHead className="w-[120px] text-xs font-bold">তারিখ</TableHead>
                <TableHead className="text-xs font-bold">বিবরণ ও ভাউচার</TableHead>
                <TableHead className="text-xs font-bold">খাত / ক্যাটাগরি</TableHead>
                <TableHead className="text-right text-xs font-bold">পরিমাণ</TableHead>
                <TableHead className="text-center text-xs font-bold">পেমেন্ট মাধ্যম</TableHead>
                <TableHead className="text-xs font-bold">এন্ট্রিকারী / নোট</TableHead>
                <TableHead className="w-[90px] text-right text-xs font-bold">অ্যাকশন</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-36" /></TableCell>
                    <TableCell><Skeleton className="h-5 w-24 rounded-full" /></TableCell>
                    <TableCell className="text-right"><Skeleton className="h-4 w-20 ml-auto" /></TableCell>
                    <TableCell className="text-center"><Skeleton className="h-5 w-16 mx-auto rounded-full" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-28" /></TableCell>
                    <TableCell className="text-right"><Skeleton className="h-7 w-16 ml-auto" /></TableCell>
                  </TableRow>
                ))
              ) : expenses.length > 0 ? (
                expenses.map((expense) => {
                  const catMeta = categoryMap.get(expense.category) || {
                    label: expense.category,
                    color: "bg-muted text-foreground border-border",
                  };

                  return (
                    <TableRow key={expense.id} className="hover:bg-muted/30 transition-colors">
                      <TableCell className="text-xs font-medium text-foreground whitespace-nowrap">
                        {formatDateBn(expense.date)}
                      </TableCell>
                      <TableCell className="text-xs">
                        <div className="font-semibold text-foreground">{expense.title}</div>
                        {expense.voucherNo && (
                          <div className="text-[11px] text-muted-foreground flex items-center gap-1 mt-0.5">
                            <span className="font-mono bg-muted/60 px-1 py-0.2 rounded border border-border/50 text-[10px]">
                              {expense.voucherNo}
                            </span>
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={`text-[11px] font-medium border ${catMeta.color}`}>
                          {catMeta.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right text-sm font-bold text-rose-600 dark:text-rose-400 whitespace-nowrap">
                        ৳{formatNum(expense.amount.toLocaleString("en-US"))}
                      </TableCell>
                      <TableCell className="text-center">
                        {getMethodBadge(expense.paymentMethod)}
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground max-w-xs">
                        {expense.recordedBy && (
                          <div className="font-medium text-foreground/80 truncate">{expense.recordedBy}</div>
                        )}
                        {expense.note && (
                          <div className="text-[11px] truncate text-muted-foreground/80">{expense.note}</div>
                        )}
                        {!expense.recordedBy && !expense.note && <span>—</span>}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-foreground"
                            onClick={() => onEdit(expense)}
                            title="সম্পাদনা করুন"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:bg-destructive/10"
                            onClick={() => {
                              if (window.confirm("আপনি কি নিশ্চিতভাবে এই খরচ এন্ট্রি মুছে ফেলতে চান?")) {
                                onDelete(expense.id);
                              }
                            }}
                            title="মুছে ফেলুন"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-12">
                    <div className="flex flex-col items-center justify-center space-y-2 text-muted-foreground">
                      <Receipt className="h-10 w-10 stroke-1 text-muted-foreground/50" />
                      <p className="text-sm font-medium">কোনো খরচ পাওয়া যায়নি।</p>
                      <p className="text-xs">নতুন খরচের বিবরণ লিপিবদ্ধ করতে উপরের বাটনে ক্লিক করুন।</p>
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
