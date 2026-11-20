"use client";

import { useState, useEffect, useCallback } from "react";
import { History, PlusCircle, ReceiptText, Pencil } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Pagination } from "@/components/ui/pagination";
import { Transaction, Member, Partner } from "@/services/db";
import { getPaginatedTransactionsAction } from "@/app/actions/transactionActions";
import { formatTransactionDateTime } from "@/lib/transactionFormat";
import { EditMemberTxDialog } from "./EditMemberTxDialog";

interface DashboardHistoryTabProps {
  transactions?: Transaction[];
  allowMemberTx: boolean;
  user: Member;
  partners?: Partner[];
  setIsAddTxOpen: (open: boolean) => void;
  onTransactionUpdated?: (savedDiff: number) => Promise<void> | void;
}

export function DashboardHistoryTab({
  transactions,
  allowMemberTx,
  user,
  partners = [],
  setIsAddTxOpen,
  onTransactionUpdated,
}: DashboardHistoryTabProps) {
  const [paginatedTxs, setPaginatedTxs] = useState<Transaction[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [loading, setLoading] = useState(false);
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);

  const userId = user?.id;

  const loadData = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    try {
      const res = await getPaginatedTransactionsAction({
        page: currentPage,
        pageSize,
        memberId: userId,
      });
      setPaginatedTxs(res.data);
      setTotalItems(res.totalItems);
      setTotalPages(res.totalPages);
    } catch {
      // Ignore user transactions load errors
    } finally {
      setLoading(false);
    }
  }, [userId, currentPage, pageSize]);

  useEffect(() => {
    let isMounted = true;
    Promise.resolve().then(() => {
      if (isMounted) loadData();
    });
    return () => {
      isMounted = false;
    };
  }, [loadData, transactions]);

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="border-b border-border/60 bg-muted/30 dark:bg-slate-900/40 flex flex-row items-center justify-between gap-2 flex-wrap">
        <div>
          <CardTitle className="font-heading text-base font-bold text-secondary dark:text-white flex items-center gap-2">
            <History className="h-4 w-4 text-primary" />
            সেভিংস ও ডিসকাউন্ট হিস্ট্রি
          </CardTitle>
          <CardDescription>
            পার্টনার চিকিৎসাকেন্দ্রগুলোতে আপনার নেওয়া সেবা এবং সাশ্রয়ের পূর্ণাঙ্গ বিবরণ।
          </CardDescription>
        </div>
        {allowMemberTx && user.status === "active" && (
          <Button
            onClick={() => setIsAddTxOpen(true)}
            size="sm"
            className="bg-primary hover:bg-primary-dark text-white text-xs font-semibold gap-1.5 shrink-0 w-full sm:w-auto"
          >
            <PlusCircle className="h-4 w-4" />
            <span>নতুন ডিসকাউন্ট যোগ করুন</span>
          </Button>
        )}
      </CardHeader>
      <CardContent className="p-0">
        {loading ? (
          <div className="text-center py-16 text-muted-foreground text-xs">
            ইতিহাস লোড হচ্ছে...
          </div>
        ) : paginatedTxs.length > 0 ? (
          <div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/40 dark:bg-slate-900/40">
                    <TableHead className="font-semibold text-secondary dark:text-white whitespace-nowrap">পার্টনার চিকিৎসাকেন্দ্র</TableHead>
                    <TableHead className="font-semibold text-secondary dark:text-white whitespace-nowrap">তারিখ</TableHead>
                    <TableHead className="font-semibold text-secondary dark:text-white text-right whitespace-nowrap">বিলের পরিমাণ</TableHead>
                    <TableHead className="font-semibold text-primary text-right whitespace-nowrap">সাশ্রয়</TableHead>
                    <TableHead className="font-semibold text-secondary dark:text-white text-right whitespace-nowrap">অ্যাকশন</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="text-xs sm:text-sm">
                  {paginatedTxs.map((tx) => (
                    <TableRow key={tx.id} className="hover:bg-muted/40 dark:hover:bg-slate-800/40 transition-colors">
                      <TableCell className="font-medium text-secondary dark:text-white">{tx.partnerName}</TableCell>
                      <TableCell className="text-muted-foreground whitespace-nowrap">
                        {(() => {
                          const { date, time } = formatTransactionDateTime(tx.date);
                          return (
                            <span title={tx.date}>
                              {date}
                              {time && <span className="text-[11px] block font-mono text-muted-foreground">{time}</span>}
                            </span>
                          );
                        })()}
                      </TableCell>
                      <TableCell className="text-right font-mono">৳{tx.amount.toLocaleString("bn-BD")}</TableCell>
                      <TableCell className="text-right font-mono text-emerald-600 dark:text-emerald-400 font-bold">৳{tx.saved.toLocaleString("bn-BD")}</TableCell>
                      <TableCell className="text-right whitespace-nowrap">
                        {allowMemberTx && user.status === "active" && !tx.staffId ? (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setEditingTx(tx);
                              setIsEditOpen(true);
                            }}
                            className="h-7 w-7 p-0 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg cursor-pointer"
                            title="ট্রানজেকশন সংশোধন করুন"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            <span className="sr-only">এডিট</span>
                          </Button>
                        ) : tx.staffId ? (
                          <span
                            className="text-[10px] text-muted-foreground bg-muted/60 px-1.5 py-0.5 rounded border border-border"
                            title="হাসপাতাল কাউন্টার ভেরিফাইড লেনদেন"
                          >
                            কাউন্টার
                          </span>
                        ) : null}
                      </TableCell>
                    </TableRow>
                  ))}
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
                onPageChange={setCurrentPage}
                onPageSizeChange={(size) => {
                  setPageSize(size);
                  setCurrentPage(1);
                }}
                pageSizeOptions={[10, 20, 50]}
                itemLabel="টি লেনদেন"
              />
            )}
          </div>
        ) : (
          <div className="text-center py-16 text-muted-foreground">
            <ReceiptText className="h-10 w-10 mx-auto mb-3 text-muted-foreground/40" />
            <p className="text-sm font-medium">এখনও কোনো লেনদেনের রেকর্ড নেই</p>
            <p className="text-xs mt-1">পার্টনার হাসপাতালে সেবা গ্রহণের পর আপনার ডিসকাউন্ট এখানে সংরক্ষিত হবে।</p>
          </div>
        )}
      </CardContent>

      {/* Member Edit Transaction Dialog */}
      {isEditOpen && editingTx && (
        <EditMemberTxDialog
          key={editingTx.id}
          isOpen={isEditOpen}
          onClose={() => {
            setIsEditOpen(false);
            setEditingTx(null);
          }}
          transaction={editingTx}
          partners={partners}
          user={user}
          onSuccess={async (savedDiff) => {
            await loadData();
            if (onTransactionUpdated) {
              await onTransactionUpdated(savedDiff);
            }
          }}
        />
      )}
    </Card>
  );
}

