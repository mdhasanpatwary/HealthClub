import { Metadata } from "next";
import { verifyAdmin } from "@/lib/authGuards";
import {
  getCallTrackingStatsAction,
  getCallLeaderboardAction,
  getCallLogsAction,
} from "@/app/actions/callTrackingActions";
import { CallTrackingClient } from "./components/CallTrackingClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "কল ট্র্যাকিং ও লিড অ্যানালিটিক্স | Admin Portal - Health Club",
  description: "ডাক্তার, ডায়াগনস্টিক ও হাসপাতাল ওয়েবসাইট থেকে কতগুলো কল পেলেন তার পূর্ণাঙ্গ হিসাব ও লিডারবোর্ড।",
};

export default async function AdminCallTrackingPage() {
  await verifyAdmin();

  const [statsRes, leaderboardRes, logsRes] = await Promise.all([
    getCallTrackingStatsAction(),
    getCallLeaderboardAction({ page: 1, pageSize: 10, entityType: "all", period: "all" }),
    getCallLogsAction({ page: 1, pageSize: 10, entityType: "all", period: "all" }),
  ]);

  return (
    <CallTrackingClient
      initialStats={statsRes.data}
      initialLeaderboard={{
        data: leaderboardRes.data || [],
        totalItems: leaderboardRes.totalItems || 0,
        totalPages: leaderboardRes.totalPages || 1,
        currentPage: leaderboardRes.currentPage || 1,
        pageSize: leaderboardRes.pageSize || 10,
        maxCalls: leaderboardRes.maxCalls || 1,
      }}
      initialLogs={{
        data: logsRes.data || [],
        totalItems: logsRes.totalItems || 0,
        totalPages: logsRes.totalPages || 1,
        currentPage: logsRes.currentPage || 1,
        pageSize: logsRes.pageSize || 10,
      }}
    />
  );
}
