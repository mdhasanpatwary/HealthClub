"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Member } from "@/services/db";
import { authStore } from "@/services/authStore";
import {
  getPaginatedMembersAction,
  getMemberProfilePictureAction,
  updateMemberAction,
  deleteMemberAction,
  updateMemberStatusAction,
  updateMemberTierAction,
  MemberActivityFilter,
  MemberSortOption,
} from "@/app/actions/memberAdminActions";
import {
  getMemberActivityInsightsAction,
  MemberActivityInsights as InsightsType,
} from "@/app/actions/memberActivityAdminActions";
import { impersonateMemberAction } from "@/app/actions/memberImpersonationActions";
import { addMemberAction } from "@/app/actions/memberActions";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { useDebounce } from "@/hooks/useDebounce";
import { MembersTab } from "../components/MembersTab";
import { MemberDialog } from "../components/MemberDialog";
import { MemberDetailsDialog } from "../components/MemberDetailsDialog";
import { MemberActivityInsights } from "../components/MemberActivityInsights";

export default function AdminMembersPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [members, setMembers] = useState<Member[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [memberSearch, setMemberSearch] = useState("");
  const [tierFilter, setTierFilter] = useState<"all" | "free" | "premium">("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive" | "pending_approval">("all");
  const [activityFilter, setActivityFilter] = useState<MemberActivityFilter>("all");
  const [sortBy, setSortBy] = useState<MemberSortOption>("newest");
  const [insights, setInsights] = useState<InsightsType | null>(null);
  const [insightsLoading, setInsightsLoading] = useState(true);
  const debouncedSearch = useDebounce(memberSearch, 300);

  // Dialog States
  const [isMemberOpen, setIsMemberOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<Member | null>(null);
  const [viewingMember, setViewingMember] = useState<Member | null>(null);
  const [viewingDashboardId, setViewingDashboardId] = useState<string | null>(null);
  const [newMember, setNewMember] = useState({
    name: "",
    phone: "",
    email: "",
    tier: "free" as "free" | "premium" | "founding",
    address: "",
    birthDate: "",
    profession: "",
    profilePictureUrl: "",
  });

  const loadData = useCallback(async () => {
    try {
      const membersRes = await getPaginatedMembersAction({
        page,
        pageSize,
        search: debouncedSearch,
        tier: tierFilter !== "all" ? tierFilter : undefined,
        status: statusFilter !== "all" ? statusFilter : undefined,
        activity: activityFilter !== "all" ? activityFilter : undefined,
        sortBy,
      });
      setMembers(membersRes.data);
      setTotalItems(membersRes.totalItems);
      setTotalPages(membersRes.totalPages);
    } catch {
      toast.error("সদস্য তালিকা লোড করতে সমস্যা হয়েছে।");
    } finally {
      setLoading(false);
    }
  }, [page, pageSize, debouncedSearch, tierFilter, statusFilter, activityFilter, sortBy]);

  const loadInsights = useCallback(async () => {
    try {
      const res = await getMemberActivityInsightsAction();
      if (res) setInsights(res);
    } catch {
      // non-critical stats load error
    } finally {
      setInsightsLoading(false);
    }
  }, []);

  const handleTierFilterChange = (newTier: "all" | "free" | "premium") => {
    setTierFilter(newTier);
    setPage(1);
  };

  const handleStatusFilterChange = (newStatus: "all" | "active" | "inactive" | "pending_approval") => {
    setStatusFilter(newStatus);
    setPage(1);
  };

  const handleActivityFilterChange = (newActivity: MemberActivityFilter) => {
    setActivityFilter(newActivity);
    setPage(1);
  };

  const handleSortByChange = (newSort: MemberSortOption) => {
    setSortBy(newSort);
    setPage(1);
  };

  useEffect(() => {
    let isMounted = true;
    Promise.resolve().then(() => {
      if (isMounted) {
        loadData();
        loadInsights();
      }
    });
    return () => {
      isMounted = false;
    };
  }, [loadData, loadInsights]);

  const notifyChange = () => {
    window.dispatchEvent(new Event("admin-data-change"));
    loadInsights();
  };

  const handleSaveMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMember.name || !newMember.phone) {
      toast.error("নাম ও ফোন নম্বর আবশ্যক।");
      return;
    }

    try {
      if (editingMember) {
        const success = await updateMemberAction(editingMember.id, {
          name: newMember.name,
          phone: newMember.phone,
          email: newMember.email,
          tier: newMember.tier,
          address: newMember.address,
          birthDate: newMember.birthDate,
          profession: newMember.profession,
          profilePictureUrl: newMember.profilePictureUrl,
        });
        if (!success) throw new Error("Update failed");
      } else {
        const res = await addMemberAction({
          name: newMember.name,
          phone: newMember.phone,
          email: newMember.email,
          tier: newMember.tier,
          address: newMember.address,
          birthDate: newMember.birthDate,
          profession: newMember.profession,
          profilePictureUrl: newMember.profilePictureUrl,
        });
        if ("error" in res) {
          toast.error(res.error || "নতুন মেম্বার যুক্ত করতে সমস্যা হয়েছে।");
          return;
        }
      }

      setNewMember({
        name: "",
        phone: "",
        email: "",
        tier: "free",
        address: "",
        birthDate: "",
        profession: "",
        profilePictureUrl: "",
      });
      setEditingMember(null);
      setIsMemberOpen(false);
      await loadData();
      notifyChange();
      toast.success(editingMember ? "মেম্বারের তথ্য সফলভাবে আপডেট করা হয়েছে।" : "নতুন মেম্বার সফলভাবে যুক্ত করা হয়েছে।");
    } catch {
      toast.error(editingMember ? "মেম্বারের তথ্য আপডেট করতে সমস্যা হয়েছে।" : "নতুন মেম্বার যুক্ত করতে সমস্যা হয়েছে।");
    }
  };

  const handleDeleteMember = async (id: string, name: string) => {
    if (confirm(`আপনি কি নিশ্চিত যে "${name}" মেম্বারকে মুছে ফেলতে চান?`)) {
      try {
        const res = await deleteMemberAction(id);
        if (res.success) {
          toast.success("মেম্বার সফলভাবে মুছে ফেলা হয়েছে।");
          await loadData();
          notifyChange();
        } else {
          toast.error(res.error || "মেম্বার মুছতে সমস্যা হয়েছে।");
        }
      } catch {
        toast.error("মেম্বার মুছতে সমস্যা হয়েছে।");
      }
    }
  };

  const handleToggleMemberStatus = async (id: string) => {
    const member = members.find((m) => m.id === id);
    if (!member) return;

    let newStatus: Member["status"];
    if (member.status === "pending_approval") {
      newStatus = "active";
    } else if (member.status === "active") {
      newStatus = "inactive";
    } else if (member.status === "inactive") {
      newStatus = "active";
    } else {
      toast.error("পেন্ডিং মেম্বারকে সরাসরি সক্রিয় অথবা নিষ্ক্রিয় করা যাবে না।");
      return;
    }

    try {
      const success = await updateMemberStatusAction(id, newStatus);
      if (success) {
        toast.success("মেম্বার স্ট্যাটাস সফলভাবে আপডেট করা হয়েছে।");
        if (viewingMember && viewingMember.id === id) {
          setViewingMember({ ...viewingMember, status: newStatus });
        }
        await loadData();
        notifyChange();
      } else {
        toast.error("মেম্বার স্ট্যাটাস আপডেট করতে সমস্যা হয়েছে।");
      }
    } catch {
      toast.error("মেম্বার স্ট্যাটাস আপডেট করতে সমস্যা হয়েছে।");
    }
  };

  const handleToggleMemberTier = async (id: string, targetTier: "free" | "premium") => {
    const member = members.find((m) => m.id === id) || (viewingMember?.id === id ? viewingMember : null);
    const memberName = member?.name || "মেম্বার";

    const confirmMessage = targetTier === "premium"
      ? `আপনি কি নিশ্চিত যে "${memberName}" মেম্বারকে প্রিমিয়াম মেম্বারশিপে রূপান্তর করতে চান? (সক্রিয় স্ট্যাটাস ও ১ বছরের মেয়াদ কার্যকর হবে)`
      : `আপনি কি নিশ্চিত যে "${memberName}" মেম্বারকে ফ্রি মেম্বার কার্ডে রূপান্তর করতে চান?`;

    if (!confirm(confirmMessage)) return;

    try {
      const res = await updateMemberTierAction(id, targetTier);
      if (res.success) {
        toast.success(
          targetTier === "premium"
            ? `"${memberName}" সফলভাবে প্রিমিয়াম মেম্বার হিসেবে আপগ্রেড করা হয়েছে।`
            : `"${memberName}" সফলভাবে ফ্রি মেম্বারে পরিবর্তন করা হয়েছে।`
        );

        if (viewingMember && viewingMember.id === id) {
          setViewingMember({
            ...viewingMember,
            tier: targetTier,
            status: "active",
          });
        }

        await loadData();
        notifyChange();
      } else {
        toast.error(res.error || "মেম্বারশিপ প্ল্যান পরিবর্তন করতে সমস্যা হয়েছে।");
      }
    } catch {
      toast.error("মেম্বারশিপ প্ল্যান পরিবর্তন করতে সমস্যা হয়েছে।");
    }
  };

  const handleOpenEditMember = async (m: Member) => {
    setEditingMember(m);
    setNewMember({
      name: m.name,
      phone: m.phone,
      email: m.email || "",
      tier: m.tier,
      address: m.address || "",
      birthDate: m.birthDate || "",
      profession: m.profession || "",
      profilePictureUrl: m.profilePictureUrl || "",
    });
    setIsMemberOpen(true);

    if (!m.profilePictureUrl) {
      try {
        const pic = await getMemberProfilePictureAction(m.id);
        if (pic) {
          setNewMember((prev) => ({
            ...prev,
            profilePictureUrl: pic,
          }));
        }
      } catch {
        // ignore background picture load error
      }
    }
  };

  const handleViewDashboard = async (m: Member) => {
    setViewingDashboardId(m.id);
    try {
      const res = await impersonateMemberAction(m.id);
      if (!res.success || !res.member) {
        toast.error(res.error || "মেম্বার ড্যাশবোর্ডে প্রবেশ করতে সমস্যা হয়েছে।");
        setViewingDashboardId(null);
        return;
      }

      const currentAdmin = authStore.getCurrentUser();
      if (currentAdmin) {
        authStore.saveImpersonatorAdmin(currentAdmin);
      }

      authStore.setCurrentUser(res.member);
      toast.success(`${m.name}-এর ড্যাশবোর্ডে প্রবেশ করা হচ্ছে...`);
      router.push("/dashboard");
      router.refresh();
    } catch {
      toast.error("সার্ভার ত্রুটি। দয়া করে আবার চেষ্টা করুন।");
      setViewingDashboardId(null);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4 animate-pulse">
        <Skeleton className="h-10 w-48 rounded-lg" />
        <Card className="border-border shadow-md">
          <CardContent className="p-6 space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-border">
              <Skeleton className="h-9 w-48 rounded-md" />
              <Skeleton className="h-9 w-24 rounded-md" />
            </div>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex justify-between items-center py-3 border-b border-border last:border-0">
                <div className="flex items-center gap-3">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <div className="space-y-1">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-3 w-24" />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Skeleton className="h-8 w-16 rounded-md" />
                  <Skeleton className="h-8 w-16 rounded-md" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Member Activity Insights & Overview */}
      <MemberActivityInsights
        insights={insights}
        activeFilter={activityFilter}
        onSelectFilter={(filter, sort) => {
          setActivityFilter(filter);
          if (sort) setSortBy(sort);
          setPage(1);
        }}
        onViewMember={setViewingMember}
        onViewDashboard={handleViewDashboard}
        loading={insightsLoading}
      />

      <MembersTab
        members={members}
        totalItems={totalItems}
        totalPages={totalPages}
        currentPage={page}
        pageSize={pageSize}
        onPageChange={setPage}
        onPageSizeChange={(newSize) => {
          setPageSize(newSize);
          setPage(1);
        }}
        memberSearch={memberSearch}
        setMemberSearch={setMemberSearch}
        tierFilter={tierFilter}
        onTierFilterChange={handleTierFilterChange}
        statusFilter={statusFilter}
        onStatusFilterChange={handleStatusFilterChange}
        activityFilter={activityFilter}
        onActivityFilterChange={handleActivityFilterChange}
        sortBy={sortBy}
        onSortByChange={handleSortByChange}
        onNewMemberClick={() => {
          setEditingMember(null);
          setNewMember({
            name: "",
            phone: "",
            email: "",
            tier: "free",
            address: "",
            birthDate: "",
            profession: "",
            profilePictureUrl: "",
          });
          setIsMemberOpen(true);
        }}

        onViewMemberClick={setViewingMember}
        onViewDashboard={handleViewDashboard}
        viewingDashboardId={viewingDashboardId}
        onToggleStatus={handleToggleMemberStatus}
        onToggleTier={handleToggleMemberTier}
        onEditClick={handleOpenEditMember}
        onDeleteClick={handleDeleteMember}
        loading={loading}
      />

      {isMemberOpen && (
        <MemberDialog
          isOpen={isMemberOpen}
          onClose={() => {
            setIsMemberOpen(false);
            setEditingMember(null);
            setNewMember({
              name: "",
              phone: "",
              email: "",
              tier: "free",
              address: "",
              birthDate: "",
              profession: "",
              profilePictureUrl: "",
            });
          }}
          editingMember={editingMember}
          newMember={newMember}
          setNewMember={setNewMember}
          onSubmit={handleSaveMember}
        />
      )}

      {viewingMember && (
        <MemberDetailsDialog
          viewingMember={viewingMember}
          onClose={() => setViewingMember(null)}
          onViewDashboard={handleViewDashboard}
          viewingDashboardId={viewingDashboardId}
          onToggleStatus={handleToggleMemberStatus}
          onToggleTier={handleToggleMemberTier}
          onEditClick={(m) => {
            setViewingMember(null);
            handleOpenEditMember(m);
          }}
        />
      )}
    </div>
  );
}
