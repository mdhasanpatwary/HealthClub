"use client";

import { Printer } from "lucide-react";
import { toast } from "sonner";

interface BlogPrintButtonProps {
  label?: string;
  toastMessage: string;
  className?: string;
}

export function BlogPrintButton({
  label = "প্রিন্ট / PDF",
  toastMessage,
  className = "inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-muted transition-colors print:hidden cursor-pointer",
}: BlogPrintButtonProps) {
  const handlePrint = () => {
    toast.success(toastMessage);
    setTimeout(() => {
      window.print();
    }, 250);
  };

  return (
    <button type="button" onClick={handlePrint} className={className}>
      <Printer className="h-3.5 w-3.5 text-primary" />
      <span>{label}</span>
    </button>
  );
}
