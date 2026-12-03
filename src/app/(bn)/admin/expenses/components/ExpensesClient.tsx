"use client";

import { useState, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { PlusCircle, RefreshCw, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import {
  getExpensesAction,
  getExpenseStatsAction,
  deleteExpenseAction,
  ExpenseRecord,
  ExpenseStats,
} from "@/app/actions/expenseActions";
import { ExpenseStatsCards } from "./ExpenseStatsCards";
import { ExpenseCategoryBreakdownCard } from "./ExpenseCategoryBreakdownCard";
import { ExpensesTable } from "./ExpensesTable";
import { ExpenseDialog } from "./ExpenseDialog";

interface ExpensesClientProps {
  initialExpenses: ExpenseRecord[];
  initialTotalItems: number;
  initialTotalPages: number;
  initialStats: ExpenseStats;
}

export function ExpensesClient({
  initialExpenses,
  initialTotalItems,
  initialTotalPages,
  initialStats,
}: ExpensesClientProps) {
  const [expenses, setExpenses] = useState<ExpenseRecord[]>(initialExpenses);
  const [totalItems, setTotalItems] = useState(initialTotalItems);
  const [totalPages, setTotalPages] = useState(initialTotalPages);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(20);
  const [stats, setStats] = useState<ExpenseStats>(initialStats);
  const [loading, setLoading] = useState(false);

  // Filters
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("all");
  const [selectedMonth, setSelectedMonth] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Dialog State
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<ExpenseRecord | null>(null);

  const fetchExpenses = useCallback(
    async (
      page = currentPage,
      category = selectedCategory,
      paymentMethod = selectedPaymentMethod,
      yearMonth = selectedMonth,
      search = searchQuery
    ) => {
      setLoading(true);
      try {
        const [expRes, statsRes] = await Promise.all([
          getExpensesAction({
            page,
            pageSize,
            category,
            paymentMethod,
            yearMonth,
            search,
          }),
          getExpenseStatsAction(),
        ]);

        if (expRes.success) {
          setExpenses(expRes.data as ExpenseRecord[]);
          setTotalItems(expRes.totalItems || 0);
          setTotalPages(expRes.totalPages || 1);
          setCurrentPage(expRes.currentPage || 1);
        } else {
          toast.error(expRes.error || "খরচের তথ্য লোড করা যায়নি।");
        }

        if (statsRes.success && statsRes.stats) {
          setStats(statsRes.stats);
        }
      } catch {
        toast.error("ডাটা রিফ্রেশ করতে সমস্যা হয়েছে।");
      } finally {
        setLoading(false);
      }
    },
    [currentPage, pageSize, selectedCategory, selectedPaymentMethod, selectedMonth, searchQuery]
  );

  // Refetch when filters change
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1);
    fetchExpenses(1, category, selectedPaymentMethod, selectedMonth, searchQuery);
  };

  const handlePaymentMethodChange = (paymentMethod: string) => {
    setSelectedPaymentMethod(paymentMethod);
    setCurrentPage(1);
    fetchExpenses(1, selectedCategory, paymentMethod, selectedMonth, searchQuery);
  };

  const handleMonthChange = (month: string) => {
    setSelectedMonth(month);
    setCurrentPage(1);
    fetchExpenses(1, selectedCategory, selectedPaymentMethod, month, searchQuery);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  // Debounce search query changes
  useEffect(() => {
    const handler = setTimeout(() => {
      setCurrentPage(1);
      fetchExpenses(1, selectedCategory, selectedPaymentMethod, selectedMonth, searchQuery);
    }, 400);

    return () => clearTimeout(handler);
  }, [searchQuery]); // eslint-disable-line react-hooks/exhaustive-deps

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    fetchExpenses(page, selectedCategory, selectedPaymentMethod, selectedMonth, searchQuery);
  };

  const handleAddNew = () => {
    setEditingExpense(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (expense: ExpenseRecord) => {
    setEditingExpense(expense);
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await deleteExpenseAction(id);
      if (res.success) {
        toast.success("খরচ এন্ট্রি সফলভাবে মুছে ফেলা হয়েছে।");
        fetchExpenses();
      } else {
        toast.error(res.error || "মুছে ফেলা সম্ভব হয়নি।");
      }
    } catch {
      toast.error("অনাকাঙ্ক্ষিত সমস্যা হয়েছে।");
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-border">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Link
              href="/admin"
              prefetch={false}
              className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
            >
              <ArrowLeft className="h-3 w-3" /> ড্যাশবোর্ড
            </Link>
            <span className="text-xs text-muted-foreground">/</span>
            <span className="text-xs font-semibold text-primary">খরচ ব্যবস্থাপনা</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            ব্যয় ও খরচ ব্যবস্থাপনা (Expense Management)
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            হেলথ ক্লাবের দৈনন্দিন অফিস, পরিচালনা, স্টাফ ও প্রচার খরচের হিসাব এবং ভাউচার লগ
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <Button
            variant="outline"
            size="sm"
            onClick={() => fetchExpenses()}
            disabled={loading}
            className="h-9 gap-1.5 text-xs"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            রিফ্রেশ
          </Button>

          <Button
            onClick={handleAddNew}
            size="sm"
            className="h-9 gap-1.5 text-xs bg-primary hover:bg-primary/90 text-white shadow-xs"
          >
            <PlusCircle className="h-4 w-4" />
            নতুন খরচ এন্ট্রি
          </Button>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <ExpenseStatsCards stats={stats} loading={loading} />

      {/* Category Breakdown (If data exists) */}
      {stats.categoryBreakdown && stats.categoryBreakdown.length > 0 && (
        <ExpenseCategoryBreakdownCard
          breakdown={stats.categoryBreakdown}
          totalAmount={stats.totalAmount}
        />
      )}

      {/* Expenses Table */}
      <ExpensesTable
        expenses={expenses}
        totalItems={totalItems}
        totalPages={totalPages}
        currentPage={currentPage}
        pageSize={pageSize}
        onPageChange={handlePageChange}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
        selectedCategory={selectedCategory}
        onCategoryChange={handleCategoryChange}
        selectedPaymentMethod={selectedPaymentMethod}
        onPaymentMethodChange={handlePaymentMethodChange}
        selectedMonth={selectedMonth}
        onMonthChange={handleMonthChange}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
      />

      {/* Add / Edit Dialog */}
      <ExpenseDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onSuccess={() => fetchExpenses()}
        initialData={editingExpense}
      />
    </div>
  );
}
