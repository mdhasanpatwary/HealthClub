import type { Metadata } from "next";
import { ExpensesClient } from "./components/ExpensesClient";
import {
  getExpensesAction,
  getExpenseStatsAction,
  ExpenseRecord,
} from "@/app/actions/expenseActions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "ব্যয় ও খরচ ব্যবস্থাপনা | Admin Portal",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminExpensesPage() {
  const [expensesRes, statsRes] = await Promise.all([
    getExpensesAction({ page: 1, pageSize: 20 }),
    getExpenseStatsAction(),
  ]);

  return (
    <div className="space-y-6">
      <ExpensesClient
        initialExpenses={(expensesRes.data || []) as ExpenseRecord[]}
        initialTotalItems={expensesRes.totalItems || 0}
        initialTotalPages={expensesRes.totalPages || 1}
        initialStats={
          statsRes.stats || {
            totalAmount: 0,
            totalEntries: 0,
            thisMonthAmount: 0,
            thisMonthEntries: 0,
            todayAmount: 0,
            todayEntries: 0,
            totalRevenue: 0,
            netBalance: 0,
            categoryBreakdown: [],
          }
        }
      />
    </div>
  );
}
