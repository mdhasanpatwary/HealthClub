import type { Metadata } from "next";
import { HospitalBillsClient } from "./components/HospitalBillsClient";
import {
  getHospitalBillsAction,
  getHospitalBillStatsAction,
  HospitalBillRecord,
} from "@/app/actions/hospitalBillActions";
import { getPartnersAction } from "@/app/actions/partnerActions";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "হাসপাতাল বিল কালেকশন | Admin Portal",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminHospitalBillsPage() {
  const [billsRes, statsRes, partners] = await Promise.all([
    getHospitalBillsAction({ page: 1, pageSize: 20 }),
    getHospitalBillStatsAction(),
    getPartnersAction(),
  ]);

  const sanitizedPartners = partners.map((p) => ({
    id: p.id,
    name: p.name,
    category: p.category,
  }));

  return (
    <div className="space-y-6">
      <HospitalBillsClient
        initialBills={(billsRes.data || []) as HospitalBillRecord[]}
        initialTotalItems={billsRes.totalItems || 0}
        initialTotalPages={billsRes.totalPages || 1}
        initialStats={
          statsRes.stats || {
            totalAmount: 0,
            totalEntries: 0,
            thisMonthAmount: 0,
            thisMonthEntries: 0,
            partnerCount: 0,
            partnerBreakdown: [],
          }
        }
        partners={sanitizedPartners}
      />
    </div>
  );
}
