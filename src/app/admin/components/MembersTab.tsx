"use client";

import Image from "next/image";
import { User, Edit3, Trash2, Download, Crown, Sparkles, Users, LayoutDashboard, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Pagination } from "@/components/ui/pagination";
import { Member } from "@/services/db";
import { toBanglaNums } from "@/lib/utils";
import { exportToCsv } from "@/lib/exportUtils";
import { Skeleton } from "@/components/ui/skeleton";
import { MemberActivityFilter, MemberSortOption } from "@/app/actions/memberAdminActions";
import { MemberActivityBadge } from "./MemberActivityBadge";
import { MemberActivityFilterToolbar } from "./MemberActivityFilterToolbar";

interface MembersTabProps {
  members: Member[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  memberSearch: string;
  setMemberSearch: (val: string) => void;
  tierFilter?: "all" | "free" | "premium";
  onTierFilterChange?: (tier: "all" | "free" | "premium") => void;
  statusFilter?: "all" | "active" | "inactive" | "pending_approval";
  onStatusFilterChange?: (status: "all" | "active" | "inactive" | "pending_approval") => void;
  activityFilter?: MemberActivityFilter;
  onActivityFilterChange?: (activity: MemberActivityFilter) => void;
  sortBy?: MemberSortOption;
  onSortByChange?: (sort: MemberSortOption) => void;
  onNewMemberClick: () => void;
  onViewMemberClick: (m: Member) => void;
  onViewDashboard?: (m: Member) => void;
  viewingDashboardId?: string | null;
  onToggleStatus: (id: string) => void;
  onToggleTier?: (id: string, targetTier: "free" | "premium") => void;
  onEditClick: (m: Member) => void;
  onDeleteClick: (id: string, name: string) => void;
  loading?: boolean;
}

export function MembersTab({
  members,
  totalItems,
  totalPages,
  currentPage,
  pageSize,
  onPageChange,
  onPageSizeChange,
  memberSearch,
  setMemberSearch,
  tierFilter = "all",
  onTierFilterChange,
  statusFilter = "all",
  onStatusFilterChange,
  activityFilter = "all",
  onActivityFilterChange,
  sortBy = "newest",
  onSortByChange,
  onNewMemberClick,
  onViewMemberClick,
  onViewDashboard,
  viewingDashboardId,
  onToggleStatus,
  onToggleTier,
  onEditClick,
  onDeleteClick,
  loading = false,
}: MembersTabProps) {
  return (
    <Card className="border-border shadow-md">
      <CardHeader className="space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <CardTitle className="font-heading text-lg font-bold text-secondary">নিবন্ধিত মেম্বারবৃন্দ</CardTitle>
            <CardDescription>মেম্বারদের তথ্য, অনলাইন কার্যকলাপ, সাবস্ক্রিপশন স্ট্যাটাস ও সঞ্চয় পর্যবেক্ষণ করুন</CardDescription>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              onClick={() =>
                exportToCsv(members, "healthclub_members", [
                  { header: "Member ID", accessor: "id" },
                  { header: "Name", accessor: "name" },
                  { header: "Phone", accessor: "phone" },
                  { header: "Email", accessor: (m) => m.email || "" },
                  { header: "Tier", accessor: "tier" },
                  { header: "Status", accessor: "status" },
                  { header: "Last Active", accessor: (m) => m.lastActiveAt || "" },
                  { header: "Last Login", accessor: (m) => m.lastLoginAt || "" },
                  { header: "Login Count", accessor: (m) => m.loginCount || 0 },
                  { header: "Joined Date", accessor: "joinedDate" },
                  { header: "Expiry Date", accessor: "expiryDate" },
                  { header: "Total Saved (BDT)", accessor: "totalSaved" },
                  { header: "Discount (BDT)", accessor: (m) => m.discountAmount || 0 },
                  { header: "Login Method", accessor: (m) => (m.lastLoginMethod === "google" || m.authProvider === "google") ? "Google" : "Manual" },
                  { header: "Address", accessor: (m) => m.address || "" },
                ])
              }
              variant="outline"
              size="sm"
              className="border-border gap-1.5 text-xs font-semibold shrink-0 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>এক্সপোর্ট CSV</span>
            </Button>
            <Button onClick={onNewMemberClick} size="sm" className="bg-primary hover:bg-primary-dark text-white shrink-0 cursor-pointer">
              নতুন মেম্বার যুক্ত করুন
            </Button>
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <MemberActivityFilterToolbar
          memberSearch={memberSearch}
          setMemberSearch={setMemberSearch}
          tierFilter={tierFilter}
          onTierFilterChange={(t) => onTierFilterChange?.(t)}
          statusFilter={statusFilter}
          onStatusFilterChange={(s) => onStatusFilterChange?.(s)}
          activityFilter={activityFilter}
          onActivityFilterChange={(a) => onActivityFilterChange?.(a)}
          sortBy={sortBy}
          onSortByChange={(s) => onSortByChange?.(s)}
          totalItems={totalItems}
          onPageReset={() => onPageChange(1)}
        />
      </CardHeader>

      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="font-semibold text-secondary whitespace-nowrap">মেম্বার আইডি</TableHead>
                <TableHead className="font-semibold text-secondary whitespace-nowrap">নাম</TableHead>
                <TableHead className="font-semibold text-secondary whitespace-nowrap">মোবাইল নম্বর</TableHead>
                <TableHead className="font-semibold text-secondary whitespace-nowrap">প্ল্যান / টিয়ার</TableHead>
                <TableHead className="font-semibold text-secondary whitespace-nowrap">কার্যক্রম ও অনলাইন</TableHead>
                <TableHead className="font-semibold text-secondary whitespace-nowrap">মোট সাশ্রয়</TableHead>
                <TableHead className="font-semibold text-secondary whitespace-nowrap">স্ট্যাটাস</TableHead>
                <TableHead className="font-semibold text-secondary text-right whitespace-nowrap">অ্যাকশন</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="text-xs sm:text-sm">
              {loading ? (
                Array.from({ length: Math.min(pageSize, 10) }).map((_, i) => (
                  <TableRow key={`skeleton-${i}`} className="hover:bg-transparent">
                    <TableCell>
                      <Skeleton className="h-4 w-20 font-mono" />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <Skeleton className="h-8 w-8 rounded-full shrink-0" />
                        <div className="space-y-1">
                          <Skeleton className="h-4 w-32" />
                          <Skeleton className="h-3 w-20" />
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-24 font-mono" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-16" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-5 w-24 rounded-md" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-16 font-mono" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-5 w-16 rounded-full" />
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Skeleton className="h-7 w-7 rounded-md" />
                        <Skeleton className="h-7 w-7 rounded-md" />
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : members.length > 0 ? (
                members.map((m) => (
                  <TableRow
                    key={m.id}
                    onClick={() => onViewMemberClick(m)}
                    className="cursor-pointer hover:bg-muted/50 transition-colors"
                  >
                    <TableCell className="font-mono text-primary font-bold whitespace-nowrap">{m.id}</TableCell>
                    <TableCell className="font-bold text-secondary whitespace-nowrap">
                      <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-full border border-border/80 bg-primary/10 text-primary font-bold text-xs overflow-hidden flex items-center justify-center shrink-0 shadow-xs relative select-none">
                          {m.profilePictureUrl ? (
                            <Image
                              src={m.profilePictureUrl}
                              alt={m.name}
                              width={32}
                              height={32}
                              sizes="32px"
                              unoptimized={Boolean(m.profilePictureUrl.startsWith("data:"))}
                              className="h-full w-full object-cover object-left-top"
                            />
                          ) : (
                            <span>{m.name?.trim().charAt(0).toUpperCase() || <User className="h-4 w-4 text-primary" />}</span>
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span>{m.name}</span>
                            {m.lastLoginMethod === "google" || m.authProvider === "google" ? (
                              <span
                                title="Google দিয়ে লগইন/রেজিস্ট্রেশন করেছেন"
                                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[9px] font-bold bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200/80 dark:border-blue-800"
                              >
                                <svg className="h-2.5 w-2.5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                                </svg>
                                <span>Google</span>
                              </span>
                            ) : (
                              <span
                                title="ম্যানুয়াল (মোবাইল নম্বর ও পাসওয়ার্ড) দিয়ে লগইন"
                                className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[9px] font-medium bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 border border-slate-200 dark:border-slate-700"
                              >
                                ম্যানুয়াল
                              </span>
                            )}
                          </div>
                          {m.email && <span className="block text-[10px] text-muted-foreground font-normal font-mono">{m.email}</span>}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono whitespace-nowrap">{m.phone}</TableCell>
                    <TableCell className="text-xs whitespace-nowrap">
                      <div className="flex flex-col items-start gap-1">
                        {m.tier === "premium" ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-300/40">
                            <Crown className="h-3 w-3 text-amber-500" />
                            <span>প্রিমিয়াম মেম্বার</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-300/40">
                            <Sparkles className="h-3 w-3 text-emerald-600" />
                            <span>ফ্রি মেম্বার</span>
                          </span>
                        )}
                        {onToggleTier && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleTier(m.id, m.tier === "premium" ? "free" : "premium");
                            }}
                            className={`text-[10px] font-semibold underline underline-offset-2 transition-colors cursor-pointer ${
                              m.tier === "premium"
                                ? "text-muted-foreground hover:text-emerald-600 dark:hover:text-emerald-400"
                                : "text-muted-foreground hover:text-amber-600 dark:hover:text-amber-400"
                            }`}
                            title={m.tier === "premium" ? "ফ্রি মেম্বারে রূপান্তর করুন" : "প্রিমিয়াম মেম্বারে রূপান্তর করুন"}
                          >
                            {m.tier === "premium" ? "ফ্রি করুন ⇄" : "প্রিমিয়াম করুন ⇄"}
                          </button>
                        )}
                      </div>
                    </TableCell>

                    {/* Member Activity & Online Status Column */}
                    <TableCell className="whitespace-nowrap">
                      <MemberActivityBadge member={m} />
                    </TableCell>

                    <TableCell className="font-mono font-semibold whitespace-nowrap">৳{toBanglaNums(m.totalSaved || 0)}</TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        m.status === "active"
                          ? "bg-green-50 text-green-600 border border-green-200"
                          : m.status === "pending_approval"
                            ? "bg-amber-50 text-amber-600 border border-amber-200"
                            : "bg-rose-50 text-rose-600 border border-rose-200"
                      }`}>
                        {m.status === "active"
                          ? "সক্রিয়"
                          : m.status === "pending_approval"
                            ? "অনুমোদন পেন্ডিং"
                            : "নিষ্ক্রিয়"}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end items-center gap-1">
                        {onViewDashboard && (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={(e) => {
                              e.stopPropagation();
                              onViewDashboard(m);
                            }}
                            disabled={viewingDashboardId === m.id}
                            title="ইউজার ড্যাশবোর্ড দেখুন (১-ক্লিক অ্যাক্সেস)"
                            aria-label={`${m.name} এর ড্যাশবোর্ড দেখুন`}
                            className="h-8 w-8 text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-950/40 cursor-pointer"
                          >
                            {viewingDashboardId === m.id ? (
                              <Loader2 className="h-4 w-4 animate-spin text-indigo-600" />
                            ) : (
                              <LayoutDashboard className="h-4 w-4" />
                            )}
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleStatus(m.id);
                          }}
                          className={`text-[10px] h-8 px-2.5 font-bold ${m.status === "active" ? "text-rose-600 hover:bg-rose-50" : "text-primary hover:bg-primary-light"}`}
                        >
                          {m.status === "active" ? "নিষ্ক্রিয় করুন" : "সক্রিয় করুন"}
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={(e) => {
                            e.stopPropagation();
                            onEditClick(m);
                          }}
                          aria-label={`${m.name} এর তথ্য এডিট করুন`}
                          className="h-8 w-8 text-primary hover:text-primary-dark hover:bg-primary-light cursor-pointer"
                        >
                          <Edit3 className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteClick(m.id, m.name);
                          }}
                          aria-label={`${m.name} ডিলিট করুন`}
                          className="h-8 w-8 text-destructive hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-10 text-muted-foreground text-xs sm:text-sm">
                    <div className="flex flex-col items-center justify-center gap-1.5 py-4">
                      <Users className="h-8 w-8 text-muted-foreground/40" />
                      <p className="font-medium text-foreground">
                        {activityFilter === "vanished"
                          ? "কোনো ভ্যানিশ মেম্বার পাওয়া যায়নি"
                          : activityFilter === "online"
                            ? "বর্তমানে কোনো মেম্বার অনলাইনে নেই"
                            : statusFilter === "active"
                              ? "কোনো সক্রিয় মেম্বার পাওয়া যায়নি"
                              : statusFilter === "inactive"
                                ? "কোনো নিষ্ক্রিয় মেম্বার পাওয়া যায়নি"
                                : statusFilter === "pending_approval"
                                  ? "কোনো অনুমোদন পেন্ডিং মেম্বার পাওয়া যায়নি"
                                  : tierFilter === "free"
                                    ? "কোনো ফ্রি মেম্বার পাওয়া যায়নি"
                                    : tierFilter === "premium"
                                      ? "কোনো প্রিমিয়াম মেম্বার পাওয়া যায়নি"
                                      : "কোনো মেম্বার পাওয়া যায়নি"}
                      </p>
                      {memberSearch && (
                        <span className="text-xs text-muted-foreground">
                          &ldquo;{memberSearch}&rdquo; এর সাথে মিল রেখে কোনো মেম্বার পাওয়া যায়নি
                        </span>
                      )}
                    </div>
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
            itemLabel="জন মেম্বার"
          />
        )}
      </CardContent>
    </Card>
  );
}
