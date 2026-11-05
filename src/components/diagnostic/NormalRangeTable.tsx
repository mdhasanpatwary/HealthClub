import React from "react";
import { ReportParameter } from "@/data/diagnosticTestReportsData";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface NormalRangeTableProps {
  parameters: ReportParameter[];
  testNameBn: string;
}

export function NormalRangeTable({ parameters, testNameBn }: NormalRangeTableProps) {
  if (!parameters || parameters.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-bold text-foreground">
            {testNameBn} স্বাভাবিক রেফারেন্স রেঞ্জ চার্ট (Normal Reference Ranges)
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            পুরুষ, নারী ও শিশুভেদে আন্তর্জাতিক প্যাথলজি মানদণ্ড অনুযায়ী স্বাভাবিক মাত্রা
          </p>
        </div>
        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-primary/10 text-primary border border-primary/20 shrink-0 self-start sm:self-auto">
          স্ট্যান্ডার্ড ল্যাব রেফারেন্স
        </span>
      </div>

      <div className="rounded-2xl border border-border/80 bg-card overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <Table className="w-full text-left text-xs sm:text-sm">
            <TableHeader className="bg-muted/60 border-b border-border">
              <TableRow>
                <TableHead className="font-bold text-foreground py-3.5 px-4 min-w-[140px]">
                  প্যারামিটার
                </TableHead>
                <TableHead className="font-bold text-foreground py-3.5 px-3 min-w-[110px]">
                  পুরুষ (Male)
                </TableHead>
                <TableHead className="font-bold text-foreground py-3.5 px-3 min-w-[110px]">
                  নারী (Female)
                </TableHead>
                <TableHead className="font-bold text-foreground py-3.5 px-3 min-w-[100px]">
                  শিশু (Child)
                </TableHead>
                <TableHead className="font-bold text-foreground py-3.5 px-3 min-w-[80px]">
                  একক (Unit)
                </TableHead>
                <TableHead className="font-bold text-foreground py-3.5 px-4 min-w-[180px]">
                  ফলাফল পরিবর্তনের ক্লিনিক্যাল অর্থ
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="divide-y divide-border/60">
              {parameters.map((param, idx) => (
                <TableRow
                  key={param.id || idx}
                  className={idx % 2 === 0 ? "bg-card" : "bg-muted/20 hover:bg-muted/40 transition-colors"}
                >
                  <TableCell className="py-3 px-4 font-semibold text-foreground align-top">
                    <span className="block font-bold">{param.nameBn}</span>
                    <span className="block text-[11px] text-muted-foreground font-mono font-normal">
                      {param.nameEn}
                    </span>
                    <span className="inline-block mt-1 text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                      {param.specimen}
                    </span>
                  </TableCell>
                  <TableCell className="py-3 px-3 font-mono font-medium text-foreground align-top">
                    {param.maleRange}
                  </TableCell>
                  <TableCell className="py-3 px-3 font-mono font-medium text-foreground align-top">
                    {param.femaleRange}
                  </TableCell>
                  <TableCell className="py-3 px-3 font-mono text-muted-foreground align-top">
                    {param.childRange || "প্রযোজ্য নয়"}
                  </TableCell>
                  <TableCell className="py-3 px-3 font-mono text-xs text-muted-foreground align-top">
                    {param.unit}
                  </TableCell>
                  <TableCell className="py-3 px-4 text-xs text-muted-foreground align-top space-y-1">
                    <p>
                      <span className="font-bold text-amber-700 dark:text-amber-400">বেশি হলে:</span>{" "}
                      {param.highMeaningBn}
                    </p>
                    <p>
                      <span className="font-bold text-blue-700 dark:text-blue-400">কম হলে:</span>{" "}
                      {param.lowMeaningBn}
                    </p>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}

