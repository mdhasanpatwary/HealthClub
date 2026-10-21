import * as React from "react";
import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-[88px] w-full rounded-xl border border-border/80 bg-background px-3.5 py-2.5 text-base md:text-sm text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all duration-200 ease-out outline-none placeholder:text-muted-foreground/70 hover:border-foreground/30 focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/15 disabled:cursor-not-allowed disabled:bg-muted/50 disabled:text-muted-foreground disabled:opacity-60 aria-invalid:border-destructive aria-invalid:ring-4 aria-invalid:ring-destructive/15 dark:bg-slate-900/60 dark:border-slate-800 dark:hover:border-slate-700 dark:focus-visible:border-primary dark:focus-visible:ring-primary/25 dark:disabled:bg-slate-900/90 dark:aria-invalid:border-destructive/60 dark:aria-invalid:ring-destructive/30",
        className
      )}
      {...props}
    />
  );
}

export { Textarea };
