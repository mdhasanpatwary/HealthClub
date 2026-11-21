"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import {
  PhoneCall,
  RefreshCw,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CallTrackingStatsCards } from "./CallTrackingStatsCards";
import { CallLeaderboardTable } from "./CallLeaderboardTable";
import { CallLogsTable } from "./CallLogsTable";
import {
  CallTrackingStats,
  CallLeaderboardItem,
  CallLogItem,
  getCallTrackingStatsAction,
  getCallLeaderboardAction,
  getCallLogsAction,
} from "@/app/actions/callTrackingActions";
import { toast } from "sonner";

interface CallTrackingClientProps {
  initialStats: CallTrackingStats | null;
  initialLeaderboard: CallLeaderboardItem[];
  initialLogs: {
    data: CallLogItem[];
    totalItems: number;
    totalPages: number;
    currentPage: number;
    pageSize: number;
  };
}

export function CallTrackingClient({
  initialStats,
  initialLeaderboard,
  initialLogs,
}: CallTrackingClientProps) {
  const [stats, setStats] = useState<CallTrackingStats | null>(initialStats);
  const [leaderboard, setLeaderboard] = useState<CallLeaderboardItem[]>(initialLeaderboard);
  const [logs, setLogs] = useState<CallLogItem[]>(initialLogs.data);
  const [totalItems, setTotalItems] = useState(initialLogs.totalItems);
  const [totalPages, setTotalPages] = useState(initialLogs.totalPages);
  const [currentPage, setCurrentPage] = useState(initialLogs.currentPage || 1);
  const [pageSize, setPageSize] = useState(initialLogs.pageSize || 10);

  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Leaderboard filters
  const [leaderboardPeriod, setLeaderboardPeriod] = useState("all");
  const [leaderboardType, setLeaderboardType] = useState("all");

  // Call Log filters
  const [logSearch, setLogSearch] = useState("");
  const [logEntityType, setLogEntityType] = useState("all");
  const [logPeriod, setLogPeriod] = useState("all");
  const [logMemberFilter, setLogMemberFilter] = useState("all");

  // Fetch updated leaderboard
  const fetchLeaderboard = useCallback(async () => {
    const res = await getCallLeaderboardAction({
      entityType: leaderboardType,
      period: leaderboardPeriod,
    });
    if (res.success) {
      setLeaderboard(res.data);
    }
  }, [leaderboardType, leaderboardPeriod]);

  // Fetch updated logs
  const fetchLogs = useCallback(
    async (page: number = 1, size: number = pageSize) => {
      setLoading(true);
      try {
        const res = await getCallLogsAction({
          page,
          pageSize: size,
          search: logSearch,
          entityType: logEntityType,
          period: logPeriod,
          memberFilter: logMemberFilter,
        });

        if (res.success) {
          setLogs(res.data);
          setTotalItems(res.totalItems);
          setTotalPages(res.totalPages);
          setCurrentPage(res.currentPage);
        }
      } finally {
        setLoading(false);
      }
    },
    [logSearch, logEntityType, logPeriod, logMemberFilter, pageSize]
  );

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    fetchLogs(newPage, pageSize);
  };

  const handlePageSizeChange = (newSize: number) => {
    setPageSize(newSize);
    setCurrentPage(1);
    fetchLogs(1, newSize);
  };

  // Full refresh
  const handleFullRefresh = async () => {
    setRefreshing(true);
    try {
      const [statsRes] = await Promise.all([
        getCallTrackingStatsAction(),
        fetchLeaderboard(),
        fetchLogs(currentPage, pageSize),
      ]);

      if (statsRes.success && statsRes.data) {
        setStats(statsRes.data);
      }
      toast.success("কল ট্র্যাকিং ডাটা সফলভাবে রিফ্রেশ হয়েছে!");
    } catch {
      toast.error("ডাটা রিফ্রেশ করতে সমস্যা হয়েছে।");
    } finally {
      setRefreshing(false);
    }
  };

  const isLeaderboardMounted = useRef(false);
  const isLogsMounted = useRef(false);

  useEffect(() => {
    if (!isLeaderboardMounted.current) {
      isLeaderboardMounted.current = true;
      return;
    }
    fetchLeaderboard();
  }, [fetchLeaderboard]);

  useEffect(() => {
    if (!isLogsMounted.current) {
      isLogsMounted.current = true;
      return;
    }
    const timer = setTimeout(() => {
      setCurrentPage(1);
      fetchLogs(1, pageSize);
    }, 300);
    return () => clearTimeout(timer);
  }, [logSearch, logEntityType, logPeriod, logMemberFilter, pageSize, fetchLogs]);

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Link href="/admin" className="hover:text-foreground transition-colors">
              অ্যাডমিন পোর্টাল
            </Link>
            <span>/</span>
            <span className="text-foreground font-semibold">কল ট্র্যাকিং ও লিড অ্যানালিটিক্স</span>
          </div>

          <div className="flex items-center gap-2.5 pt-1">
            <div className="p-2.5 rounded-2xl bg-primary text-white shadow-xs">
              <PhoneCall className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-heading font-extrabold text-foreground">
                কল ট্র্যাকিং ও আউটবাউন্ড লিড
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground">
                কোন ডাক্তার, ডায়াগনস্টিক ও হাসপাতাল ওয়েবসাইট থেকে কতগুলো কল পেলেন তার পূর্ণাঙ্গ হিসাব
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/admin">
            <Button
              variant="outline"
              size="sm"
              className="rounded-xl border-border/80 text-xs font-bold gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>ড্যাশবোর্ড</span>
            </Button>
          </Link>

          <Button
            variant="default"
            size="sm"
            onClick={handleFullRefresh}
            disabled={refreshing}
            className="rounded-xl text-xs font-bold gap-1.5 bg-primary hover:bg-primary-dark text-white cursor-pointer shadow-xs"
          >
            <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
            <span>{refreshing ? "রিফ্রেশ হচ্ছে..." : "রিফ্রেশ ডাটা"}</span>
          </Button>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <CallTrackingStatsCards stats={stats} loading={refreshing} />

      {/* Leaderboard Table (Primary Requirement: Who got how many calls) */}
      <CallLeaderboardTable
        items={leaderboard}
        loading={refreshing}
        selectedPeriod={leaderboardPeriod}
        onPeriodChange={setLeaderboardPeriod}
        selectedType={leaderboardType}
        onTypeChange={setLeaderboardType}
      />

      {/* Detailed Call Logs Table */}
      <CallLogsTable
        logs={logs}
        totalItems={totalItems}
        totalPages={totalPages}
        currentPage={currentPage}
        pageSize={pageSize}
        loading={loading}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
        search={logSearch}
        onSearchChange={setLogSearch}
        entityType={logEntityType}
        onEntityTypeChange={setLogEntityType}
        period={logPeriod}
        onPeriodChange={setLogPeriod}
        memberFilter={logMemberFilter}
        onMemberFilterChange={setLogMemberFilter}
      />
    </div>
  );
}
