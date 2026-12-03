import { Skeleton } from "@/components/ui/skeleton";

export default function PartnerLoginLoading() {
  return (
    <div className="relative min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-emerald-500/5 via-teal-50/20 to-background dark:from-slate-950 dark:via-slate-900 dark:to-background">
      <div className="relative w-full max-w-md">
        <div className="relative bg-background/90 dark:bg-slate-900/90 backdrop-blur-xl border border-border/70 rounded-3xl shadow-2xl overflow-hidden p-7 sm:p-9">
          {/* Top accent line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent" />

          {/* Logo and Heading Skeleton */}
          <div className="flex flex-col items-center text-center mb-6 space-y-3">
            <Skeleton className="h-8 w-36 mx-auto rounded-lg mb-1" />
            <Skeleton className="h-6 w-44 mx-auto rounded-full" />
            <Skeleton className="h-6 w-52 mx-auto rounded-md" />
            <Skeleton className="h-4 w-72 mx-auto rounded-md" />
          </div>

          {/* Guidance pill skeleton */}
          <Skeleton className="h-14 w-full rounded-2xl mb-5" />

          {/* Form inputs skeleton */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Skeleton className="h-4 w-40 rounded" />
              <Skeleton className="h-11 w-full rounded-xl" />
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <Skeleton className="h-4 w-20 rounded" />
                <Skeleton className="h-4 w-28 rounded" />
              </div>
              <Skeleton className="h-11 w-full rounded-xl" />
            </div>
            <Skeleton className="h-11 w-full rounded-xl mt-2" />
          </div>

          {/* Bottom links skeleton */}
          <div className="border-t border-border/60 pt-5 mt-6 space-y-2">
            <Skeleton className="h-4 w-52 mx-auto rounded" />
            <Skeleton className="h-4 w-40 mx-auto rounded" />
          </div>
        </div>

        <div className="mt-5 text-center">
          <Skeleton className="h-4 w-48 mx-auto rounded" />
        </div>
      </div>
    </div>
  );
}

