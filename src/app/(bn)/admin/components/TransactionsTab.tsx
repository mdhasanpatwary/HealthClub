"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Pagination } from "@/components/ui/pagination";
import { Transaction } from "@/services/db";
import { formatNum } from "@/lib/utils";
import { formatTransactionDateTime, resolveTransactionAddedBy } from "@/lib/transactionFormat";
import { Download, Pencil, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { exportToCsv } from "@/lib/exportUtils";

import { Skeleton } from "@/components/ui/skeleton";

interface TransactionsTabProps {
  transactions: Transaction[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  loading?: boolean;
  onEdit?: (tx: Transaction) => void;
}

export function TransactionsTab({
  transactions,
  totalItems,
  totalPages,
  currentPage,
  pageSize,
  onPageChange,
  onPageSizeChange,
  loading = false,
  onEdit,
}: TransactionsTabProps) {
  return (
    <Card className="border-border shadow-md">
      <CardHeader className="flex flex-row justify-between items-center">
        <div>
          <CardTitle className="font-heading text-lg font-bold text-secondary">সাম্প্রতিক লেনদেন সমূহ</CardTitle>
          <CardDescription>মেম্বারদের ডিসকাউন্ট ও সেভিংসের রেকর্ড</CardDescription>
        </div>
        <Button
          onClick={() =>
            exportToCsv(
              transactions.map((tx) => ({
                ...tx,
                formattedDate: formatTransactionDateTime(tx.date).full,
                addedBy: resolveTransactionAddedBy(tx),
              })),
              "healthclub_transactions",
              [
                { header: "Transaction ID", accessor: "id" },
                { header: "Member ID", accessor: "memberId" },
                { header: "Member Name", accessor: "memberName" },
                { header: "Partner ID", accessor: "partnerId" },
                { header: "Partner Name", accessor: "partnerName" },
                { header: "Bill Amount (BDT)", accessor: "amount" },
                { header: "Saved Amount (BDT)", accessor: "saved" },
                { header: "Date", accessor: "formattedDate" },
                { header: "Added By", accessor: "addedBy" },
              ]
            )
          }
          variant="outline"
          size="sm"
          className="border-border gap-1.5 text-xs font-semibold shrink-0"
        >
          <Download className="h-3.5 w-3.5" />
          <span>এক্সপোর্ট</span>
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="font-semibold text-secondary whitespace-nowrap">মেম্বারের নাম</TableHead>
                <TableHead className="font-semibold text-secondary whitespace-nowrap">মেডিক্যাল সেন্টার / পার্টনার</TableHead>
                <TableHead className="font-semibold text-secondary whitespace-nowrap">তারিখ</TableHead>
                <TableHead className="font-semibold text-secondary text-right whitespace-nowrap">মোট বিল</TableHead>
                <TableHead className="font-semibold text-primary text-right whitespace-nowrap">সাশ্রয় (ডিসকাউন্ট)</TableHead>
                <TableHead className="font-semibold text-secondary whitespace-nowrap">কে যুক্ত করেছেন</TableHead>
                <TableHead className="font-semibold text-secondary text-right whitespace-nowrap">অ্যাকশন</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="text-xs sm:text-sm">
              {loading ? (
                Array.from({ length: Math.min(pageSize, 10) }).map((_, i) => (
                  <TableRow key={`skeleton-${i}`} className="hover:bg-transparent">
                    <TableCell>
                      <div className="space-y-1">
                        <Skeleton className="h-4 w-28" />
                        <Skeleton className="h-3 w-20 font-mono" />
                      </div>
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-36" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-24" />
                    </TableCell>
                    <TableCell className="text-right">
                      <Skeleton className="h-4 w-16 ml-auto font-mono" />
                    </TableCell>
                    <TableCell className="text-right">
                      <Skeleton className="h-4 w-16 ml-auto font-mono" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-28" />
                    </TableCell>
                    <TableCell className="text-right">
                      <Skeleton className="h-7 w-7 ml-auto rounded-lg" />
                    </TableCell>
                  </TableRow>
                ))
              ) : transactions.length > 0 ? (
                transactions.map((tx) => (
                  <TableRow key={tx.id}>
                    <TableCell className="font-semibold text-secondary whitespace-nowrap">
                      {tx.memberName}
                      <span className="block text-[10px] text-muted-foreground font-mono font-normal">{tx.memberId}</span>
                    </TableCell>
                    <TableCell className="text-secondary whitespace-nowrap">{tx.partnerName}</TableCell>
                    <TableCell className="text-muted-foreground whitespace-nowrap">
                      {(() => {
                        const { date, time } = formatTransactionDateTime(tx.date);
                        return (
                          <div title={tx.date}>
                            <span className="font-medium text-foreground block">
                              {date}
                            </span>
                            {time && (
                              <span className="text-[11px] text-muted-foreground font-mono">
                                {time}
                              </span>
                            )}
                          </div>
                        );
                      })()}
                    </TableCell>
                    <TableCell className="text-right font-mono whitespace-nowrap">৳{formatNum(tx.amount)}</TableCell>
                    <TableCell className="text-right font-mono text-primary font-bold whitespace-nowrap">৳{formatNum(tx.saved)}</TableCell>
                    <TableCell className="whitespace-nowrap">
                      {(() => {
                        const addedBy = resolveTransactionAddedBy(tx);
                        const isMissing = addedBy === "ডাটা নেই";
                        return (
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${
                              isMissing
                                ? "bg-muted/30 text-muted-foreground border-border/30"
                                : "bg-muted/60 text-foreground border-border/40"
                            }`}
                          >
                            <UserCheck className={`h-3 w-3 shrink-0 ${isMissing ? "text-muted-foreground" : "text-primary"}`} />
                            {addedBy}
                          </span>
                        );
                      })()}
                    </TableCell>
                    <TableCell className="text-right whitespace-nowrap">
                      {onEdit && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onEdit(tx)}
                          className="h-8 w-8 p-0 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg cursor-pointer"
                          title="লেনদেন সংশোধন করুন"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          <span className="sr-only">এডিট</span>
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-muted-foreground text-xs">
                    কোনো লেনদেনের রেকর্ড পাওয়া যায়নি।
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
            itemLabel="টি লেনদেন"
          />
        )}
      </CardContent>
    </Card>
  );
}

