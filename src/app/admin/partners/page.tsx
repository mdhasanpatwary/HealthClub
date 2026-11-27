"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { Partner } from "@/services/db";
import {
  getPaginatedPartnersAdminAction,
  getPartnerImageAction,
  updatePartnerAction,
  addPartnerAction,
  deletePartnerAction,
  resetPartnerPasswordByAdminAction,
} from "@/app/actions/partnerActions";
import { getStatsAction } from "@/app/actions/transactionActions";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { useDebounce } from "@/hooks/useDebounce";
import { PartnersTab } from "../components/PartnersTab";
import { PartnerDialog, PartnerFormData } from "../components/PartnerDialog";
import { PartnerImpersonateDialog } from "../components/PartnerImpersonateDialog";

function AdminPartnersContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const urlCategory = searchParams.get("category");
  const initialCategory =
    urlCategory && ["hospital", "diagnostic", "pharmacy"].includes(urlCategory)
      ? urlCategory
      : "all";

  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);
  const [loading, setLoading] = useState(true);
  const [partners, setPartners] = useState<Partner[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [partnerSearch, setPartnerSearch] = useState("");
  const debouncedSearch = useDebounce(partnerSearch, 300);

  const [categoryCounts, setCategoryCounts] = useState({
    all: 0,
    hospital: 0,
    diagnostic: 0,
    pharmacy: 0,
  });

  // Dialog States
  const [isPartnerOpen, setIsPartnerOpen] = useState(false);
  const [editingPartner, setEditingPartner] = useState<Partner | null>(null);
  const [impersonatingPartner, setImpersonatingPartner] = useState<Partner | null>(null);
  const [newPartner, setNewPartner] = useState<PartnerFormData>({
    name: "",
    slug: "",
    category: "hospital" as Partner["category"],
    address: "",
    discount: "",
    phone: "",
    logoText: "",
    mapLink: "",
    imageUrl: "",
    upazila: "feni-sadar",
  });

  // Sync category if URL parameter changes
  useEffect(() => {
    if (urlCategory && ["hospital", "diagnostic", "pharmacy"].includes(urlCategory)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setActiveCategory(urlCategory);
      setPage(1);
    } else if (!urlCategory) {
      setActiveCategory("all");
    }
  }, [urlCategory]);

  const loadCounts = useCallback(async () => {
    try {
      const stats = await getStatsAction();
      setCategoryCounts({
        all: stats.partnerCount,
        hospital: stats.partnerHospitals,
        diagnostic: stats.partnerDiagnostics,
        pharmacy: stats.partnerPharmacies,
      });
    } catch {
      // Ignore background counts error
    }
  }, []);

  const loadData = useCallback(async () => {
    try {
      const res = await getPaginatedPartnersAdminAction({
        page,
        pageSize,
        search: debouncedSearch,
        category: activeCategory !== "all" ? activeCategory : undefined,
      });
      setPartners(res.data);
      setTotalItems(res.totalItems);
      setTotalPages(res.totalPages);
    } catch {
      toast.error("পার্টনারদের তালিকা লোড করতে সমস্যা হয়েছে।");
    } finally {
      setLoading(false);
    }
  }, [page, pageSize, debouncedSearch, activeCategory]);

  useEffect(() => {
    let isMounted = true;
    Promise.resolve().then(() => {
      if (isMounted) {
        loadData();
        loadCounts();
      }
    });
    return () => {
      isMounted = false;
    };
  }, [loadData, loadCounts]);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setPage(1);
    const newParams = new URLSearchParams(searchParams.toString());
    if (cat === "all") {
      newParams.delete("category");
    } else {
      newParams.set("category", cat);
    }
    const qs = newParams.toString();
    router.replace(`/admin/partners${qs ? `?${qs}` : ""}`, { scroll: false });
  };

  const notifyChange = () => {
    window.dispatchEvent(new Event("admin-data-change"));
    loadCounts();
  };

  const handleSavePartner = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPartner.name || !newPartner.phone || !newPartner.discount) {
      toast.error("নাম, মোবাইল নম্বর ও ছাড়ের হার পূরণ করুন।");
      return;
    }

    try {
      if (editingPartner) {
        const updateRes = await updatePartnerAction(editingPartner.id, {
          name: newPartner.name,
          slug: newPartner.slug || undefined,
          category: newPartner.category,
          address: newPartner.address,
          discount: newPartner.discount,
          phone: newPartner.phone,
          logoText: newPartner.logoText || newPartner.name.substring(0, 5),
          mapLink: newPartner.mapLink,
          imageUrl: newPartner.imageUrl,
          upazila: newPartner.upazila || "feni-sadar",
        });
        if (!updateRes.success) {
          toast.error(updateRes.error || "আপডেট ব্যর্থ হয়েছে।");
          return;
        }
      } else {
        const res = await addPartnerAction({
          name: newPartner.name,
          slug: newPartner.slug || undefined,
          category: newPartner.category,
          address: newPartner.address,
          discount: newPartner.discount,
          phone: newPartner.phone,
          logoText: newPartner.logoText || newPartner.name.substring(0, 5),
          mapLink: newPartner.mapLink,
          imageUrl: newPartner.imageUrl,
          upazila: newPartner.upazila || "feni-sadar",
        });
        if (!res.success) {
          toast.error(res.error || "পার্টনার যুক্ত করতে ব্যর্থ হয়েছে।");
          return;
        }
      }

      setNewPartner({
        name: "",
        slug: "",
        category: (activeCategory !== "all" ? activeCategory : "hospital") as Partner["category"],
        address: "",
        discount: "",
        phone: "",
        logoText: "",
        mapLink: "",
        imageUrl: "",
        upazila: "feni-sadar",
      });
      setEditingPartner(null);
      setIsPartnerOpen(false);
      await loadData();
      notifyChange();
      toast.success(
        editingPartner
          ? "পার্টনার সফলভাবে আপডেট করা হয়েছে!"
          : "পার্টনার সফলভাবে যুক্ত করা হয়েছে!"
      );
    } catch {
      toast.error(
        editingPartner
          ? "পার্টনার আপডেট করতে সমস্যা হয়েছে।"
          : "পার্টনার যুক্ত করতে ব্যর্থ হয়েছে।"
      );
    }
  };

  const handleDeletePartner = async (id: string, name: string) => {
    if (confirm(`আপনি কি "${name}" পার্টনারকে নিশ্চিতভাবে মুছে ফেলতে চান?`)) {
      try {
        const res = await deletePartnerAction(id);
        if (res.success) {
          toast.success("পার্টনার সফলভাবে মুছে ফেলা হয়েছে।");
          await loadData();
          notifyChange();
        } else {
          toast.error(res.error || "পার্টনার মুছে ফেলতে ব্যর্থ হয়েছে।");
        }
      } catch {
        toast.error("পার্টনার মুছে ফেলতে ব্যর্থ হয়েছে।");
      }
    }
  };

  const handleResetPassword = async (p: Partner) => {
    if (confirm(`আপনি কি "${p.name}" এর জন্য একটি নতুন নিরাপদ র্যান্ডম পাসওয়ার্ড তৈরি করতে চান?`)) {
      try {
        const res = await resetPartnerPasswordByAdminAction(p.id);
        if (res.success) {
          toast.success(res.message, { duration: 8000 });
        } else {
          toast.error(res.message || "পাসওয়ার্ড রিসেট করতে সমস্যা হয়েছে।");
        }
      } catch {
        toast.error("সার্ভার ত্রুটি।");
      }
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
                <div className="space-y-1">
                  <Skeleton className="h-4 w-40" />
                  <Skeleton className="h-3 w-28" />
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
      <PartnersTab
        partners={partners}
        totalItems={totalItems}
        totalPages={totalPages}
        currentPage={page}
        pageSize={pageSize}
        onPageChange={setPage}
        onPageSizeChange={(newSize) => {
          setPageSize(newSize);
          setPage(1);
        }}
        partnerSearch={partnerSearch}
        setPartnerSearch={setPartnerSearch}
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
        categoryCounts={categoryCounts}
        onNewPartnerClick={() => {
          setEditingPartner(null);
          setNewPartner({
            name: "",
            slug: "",
            category: (activeCategory !== "all" ? activeCategory : "hospital") as Partner["category"],
            address: "",
            discount: "",
            phone: "",
            logoText: "",
            mapLink: "",
            imageUrl: "",
            upazila: "feni-sadar",
          });
          setIsPartnerOpen(true);
        }}
        onEditClick={async (p) => {
          setEditingPartner(p);
          setNewPartner({
            name: p.name,
            slug: p.slug || "",
            category: p.category,
            address: p.address,
            discount: p.discount,
            phone: p.phone,
            logoText: p.logoText || "",
            mapLink: p.mapLink || "",
            imageUrl: p.imageUrl || "",
            upazila: p.upazila || "feni-sadar",
          });
          setIsPartnerOpen(true);

          if (!p.imageUrl) {
            try {
              const img = await getPartnerImageAction(p.id);
              if (img) {
                setNewPartner((prev) => ({
                  ...prev,
                  imageUrl: img,
                }));
              }
            } catch {
              // ignore background image fetch error
            }
          }
        }}
        onDeleteClick={handleDeletePartner}
        onResetPasswordClick={handleResetPassword}
        onImpersonateClick={(p) => setImpersonatingPartner(p)}
        loading={loading}
      />

      <PartnerImpersonateDialog
        partner={impersonatingPartner}
        open={Boolean(impersonatingPartner)}
        onOpenChange={(open) => {
          if (!open) setImpersonatingPartner(null);
        }}
      />

      {isPartnerOpen && (
        <PartnerDialog
          isOpen={isPartnerOpen}
          onClose={() => {
            setIsPartnerOpen(false);
            setEditingPartner(null);
            setNewPartner({
              name: "",
              slug: "",
              category: "hospital",
              address: "",
              discount: "",
              phone: "",
              logoText: "",
              mapLink: "",
              imageUrl: "",
              upazila: "feni-sadar",
            });
          }}
          editingPartner={editingPartner}
          newPartner={newPartner}
          setNewPartner={setNewPartner}
          onSubmit={handleSavePartner}
        />
      )}
    </div>
  );
}

export default function AdminPartnersPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-4 animate-pulse">
          <Skeleton className="h-10 w-48 rounded-lg" />
          <Skeleton className="h-64 w-full rounded-xl" />
        </div>
      }
    >
      <AdminPartnersContent />
    </Suspense>
  );
}

