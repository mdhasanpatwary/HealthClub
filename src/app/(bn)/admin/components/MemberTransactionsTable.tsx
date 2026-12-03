import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Transaction } from "@/services/db";
import { toBanglaNums } from "@/lib/utils";
import { formatTransactionDateTime } from "@/lib/transactionFormat";

interface MemberTransactionsTableProps {
  loading: boolean;
  transactions: Transaction[];
}

export function MemberTransactionsTable({ loading, transactions }: MemberTransactionsTableProps) {
  if (loading) {
    return (
      <div className="space-y-2 py-2">
        <div className="h-8 bg-muted/40 animate-pulse rounded-xl" />
        <div className="h-8 bg-muted/20 animate-pulse rounded-xl" />
      </div>
    );
  }

  if (transactions.length === 0) {
    return (
      <p className="text-xs text-muted-foreground text-center py-4 bg-muted/20 border border-dashed border-border rounded-xl">
        কোনো ট্রানজেকশন রেকর্ড পাওয়া যায়নি
      </p>
    );
  }

  return (
    <div className="overflow-x-auto border border-border rounded-xl">
      <Table>
        <TableHeader className="bg-muted/40">
          <TableRow>
            <TableHead className="text-[10px] font-semibold text-secondary whitespace-nowrap py-2">
              মেডিকেল সেন্টার
            </TableHead>
            <TableHead className="text-[10px] font-semibold text-secondary whitespace-nowrap py-2">
              তারিখ
            </TableHead>
            <TableHead className="text-[10px] font-semibold text-secondary text-right whitespace-nowrap py-2">
              বিল
            </TableHead>
            <TableHead className="text-[10px] font-semibold text-primary text-right whitespace-nowrap py-2">
              সাশ্রয়
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="text-[11px]">
          {transactions.map((tx) => (
            <TableRow key={tx.id}>
              <TableCell className="font-semibold text-secondary py-2">{tx.partnerName}</TableCell>
              <TableCell className="text-muted-foreground py-2 font-mono">
                {formatTransactionDateTime(tx.date).date}
              </TableCell>
              <TableCell className="text-right font-mono py-2">৳{toBanglaNums(tx.amount)}</TableCell>
              <TableCell className="text-right font-mono text-primary font-bold py-2">
                ৳{toBanglaNums(tx.saved)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
