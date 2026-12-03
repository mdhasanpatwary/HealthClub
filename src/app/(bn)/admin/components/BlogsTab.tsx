"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Newspaper,
  Search,
  Plus,
  Download,
  Loader2,
  Trash2,
  LayoutGrid,
  List,
  Send,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { BlogPost } from "@/types/blog";
import { BLOG_CATEGORIES } from "@/data/blog/blogCategories";
import {
  getPaginatedBlogPostsAdminAction,
  deleteBlogPostAction,
  pingIndexNowForBlogAction,
  getBlogPostBySlugAction,
  revalidateBlogCacheAction,
} from "@/app/actions/blogAdminActions";
import { exportToCsv } from "@/lib/exportUtils";
import { toast } from "sonner";
import { BlogDialog } from "./BlogDialog";
import { BlogStatsCards } from "./blog/BlogStatsCards";
import { BlogMobileCard } from "./blog/BlogMobileCard";
import { BlogTable } from "./blog/BlogTable";
import { BlogManagementCard } from "./blog/BlogManagementCard";
import { BlogSeoPreviewModal } from "./blog/BlogSeoPreviewModal";
import { Pagination } from "@/components/ui/pagination";
import { useDebounce } from "@/hooks/useDebounce";

export function BlogsTab() {
  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [viewMode, setViewMode] = useState<"table" | "grid">("table");

  // SEO Preview Modal
  const [seoModalOpen, setSeoModalOpen] = useState(false);
  const [seoPreviewPost, setSeoPreviewPost] = useState<BlogPost | null>(null);

  // Dialog & Delete Modal
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deletingPost, setDeletingPost] = useState<BlogPost | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [syncingIndexNow, setSyncingIndexNow] = useState(false);
  const [revalidatingCache, setRevalidatingCache] = useState(false);

  const handleSyncAllIndexNow = async () => {
    setSyncingIndexNow(true);
    try {
      const res = await pingIndexNowForBlogAction();
      if (res.success) {
        toast.success(`IndexNow সফল: ${res.submittedCount}টি পেজ সার্চ ইঞ্জিনে সাবমিট করা হয়েছে!`);
      } else {
        toast.error(res.error || "IndexNow সিঙ্ক ব্যর্থ হয়েছে");
      }
    } catch {
      toast.error("সার্ভার ত্রুটি: IndexNow সিঙ্ক করা যায়নি");
    } finally {
      setSyncingIndexNow(false);
    }
  };

  const loadPosts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getPaginatedBlogPostsAdminAction({
        page: currentPage,
        pageSize,
        search: debouncedSearch,
        category: selectedCategory,
      });
      setPosts(res.data);
      setTotalItems(res.totalItems);
      setTotalPages(res.totalPages);
    } catch {
      toast.error("ব্লগ পোস্ট লোড করতে সমস্যা হয়েছে");
    } finally {
      setLoading(false);
    }
  }, [currentPage, pageSize, debouncedSearch, selectedCategory]);

  const handleRevalidateCache = async () => {
    setRevalidatingCache(true);
    try {
      const res = await revalidateBlogCacheAction();
      if (res.success) {
        toast.success("ব্লগ পেজ ও এপিআই ক্যাশ সফলভাবে রিফ্রেশ করা হয়েছে!");
        loadPosts();
      } else {
        toast.error(res.error || "ক্যাশ রিফ্রেশ করতে সমস্যা হয়েছে");
      }
    } catch {
      toast.error("সার্ভার ত্রুটি: ক্যাশ রিফ্রেশ করা যায়নি");
    } finally {
      setRevalidatingCache(false);
    }
  };

  useEffect(() => {
    let isMounted = true;
    Promise.resolve().then(() => {
      if (isMounted) {
        loadPosts();
      }
    });
    return () => {
      isMounted = false;
    };
  }, [loadPosts]);

  const handleCreateNew = () => {
    setEditingPost(null);
    setDialogOpen(true);
  };

  const handleEdit = async (post: BlogPost) => {
    if (!post.introParagraphsBn?.length) {
      try {
        const full = await getBlogPostBySlugAction(post.slug);
        if (full) {
          setEditingPost(full);
          setDialogOpen(true);
          return;
        }
      } catch {
        // fallback to list item
      }
    }
    setEditingPost(post);
    setDialogOpen(true);
  };

  const handlePreviewSeo = async (post: BlogPost) => {
    if (!post.introParagraphsBn?.length) {
      try {
        const full = await getBlogPostBySlugAction(post.slug);
        if (full) {
          setSeoPreviewPost(full);
          setSeoModalOpen(true);
          return;
        }
      } catch {
        // fallback to list item
      }
    }
    setSeoPreviewPost(post);
    setSeoModalOpen(true);
  };

  const handleDeleteClick = (post: BlogPost) => {
    setDeletingPost(post);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!deletingPost) return;
    setDeleting(true);
    try {
      const res = await deleteBlogPostAction(deletingPost.slug);
      if (res.success) {
        toast.success("ব্লগ পোস্ট সফলভাবে মুছে ফেলা হয়েছে!");
        setDeleteModalOpen(false);
        setDeletingPost(null);
        loadPosts();
      } else {
        toast.error(res.error || "ব্লগ মুছতে সমস্যা হয়েছে");
      }
    } catch {
      toast.error("অপ্রত্যাশিত ত্রুটি ঘটেছে");
    } finally {
      setDeleting(false);
    }
  };

  const handleExport = () => {
    if (!posts.length) {
      toast.info("এক্সপোর্ট করার মতো কোনো ব্লগ নেই");
      return;
    }
    exportToCsv(posts, "healthclub_blog_posts", [
      { header: "স্লাগ", accessor: "slug" },
      { header: "বাংলা শিরোনাম", accessor: "titleBn" },
      { header: "English Title", accessor: "titleEn" },
      { header: "ক্যাটাগরি", accessor: "categoryNameBn" },
      { header: "পড়ার সময়", accessor: "readTimeBn" },
      { header: "প্রকাশের তারিখ", accessor: "publishedDate" },
    ]);
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Metrics */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
            <Newspaper className="h-6 w-6 text-primary" />
            <span>ব্লগ পোস্ট ম্যানেজমেন্ট</span>
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            নতুন ব্লগ তৈরি করুন, তথ্য আপডেট করুন বা অপ্রয়োজনীয় পোস্ট মুছে ফেলুন।
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleRevalidateCache}
            disabled={revalidatingCache || loading}
            className="h-9 gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 border-emerald-500/30 hover:bg-emerald-50 dark:hover:bg-emerald-950/40"
            title="ফ্রন্টএন্ড ব্লগ পেজ ও কার্ড এপিআই ক্যাশ রিফ্রেশ করুন"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${revalidatingCache ? "animate-spin" : ""}`} />
            <span className="hidden sm:inline">ক্যাশ রিফ্রেশ</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleSyncAllIndexNow}
            disabled={syncingIndexNow || loading || posts.length === 0}
            className="h-9 gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-300 border-sky-500/30 hover:bg-sky-50 dark:hover:bg-sky-950/40"
            title="সকল ব্লগের জন্য সার্চ ইঞ্জিন (Bing/Yandex) IndexNow পিং পাঠান"
          >
            {syncingIndexNow ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Send className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">IndexNow সিঙ্ক</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleExport}
            disabled={loading || posts.length === 0}
            className="h-9 gap-1.5 text-xs font-semibold"
          >
            <Download className="h-3.5 w-3.5" />
            <span>এক্সপোর্ট</span>
          </Button>
          <Button
            size="sm"
            onClick={handleCreateNew}
            className="h-9 gap-1.5 text-xs font-bold shadow-xs"
          >
            <Plus className="h-4 w-4" />
            <span>নতুন ব্লগ লিখুন</span>
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <BlogStatsCards totalItems={totalItems} />

      {/* Main Listing Card */}
      <Card className="border-border">
        <CardHeader className="p-4 sm:p-6 pb-3 sm:pb-4 border-b">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <CardTitle className="text-base sm:text-lg font-bold">
                প্রকাশিত ব্লগ আর্টিকেলসমূহ
              </CardTitle>
              <CardDescription className="text-xs">
                সকল সক্রিয় ও সার্চ ইঞ্জিনে ইনডেক্সযোগ্য ব্লগের তালিকা।
              </CardDescription>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
              <div className="relative w-full sm:w-60">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <Input
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="শিরোনাম বা ট্যাগ খুঁজুন..."
                  className="pl-8 text-xs h-9"
                />
              </div>

              <select
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setCurrentPage(1);
                }}
                className="h-9 px-3 rounded-lg border border-input bg-background text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
              >
                {BLOG_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.nameBn}
                  </option>
                ))}
              </select>

              {/* View Switcher: Table vs Grid */}
              <div className="flex items-center gap-1 bg-muted/60 p-1 rounded-lg border shrink-0">
                <Button
                  type="button"
                  variant={viewMode === "table" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("table")}
                  className="h-7 w-7 p-0"
                  title="টেবিল ভিউ"
                >
                  <List className="h-3.5 w-3.5" />
                </Button>
                <Button
                  type="button"
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className="h-7 w-7 p-0"
                  title="গ্রিড কার্ড ভিউ"
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          {loading ? (
            <div className="p-6 space-y-3">
              {[1, 2, 3, 4].map((i) => (
                <Skeleton key={i} className="h-16 w-full rounded-xl" />
              ))}
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-12 px-4 space-y-3">
              <div className="mx-auto w-12 h-12 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                <Newspaper className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-semibold text-foreground">
                কোনো ব্লগ পোস্ট পাওয়া যায়নি
              </h3>
              <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                আপনার অনুসন্ধানের শব্দ পরিবর্তন করুন অথবা নতুন ব্লগ পোস্ট তৈরি করুন।
              </p>
              <Button size="sm" onClick={handleCreateNew} className="text-xs gap-1.5">
                <Plus className="h-3.5 w-3.5" />
                প্রথম ব্লগ লিখুন
              </Button>
            </div>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
              {posts.map((post) => (
                <BlogManagementCard
                  key={post.slug}
                  post={post}
                  onEdit={handleEdit}
                  onDelete={handleDeleteClick}
                  onPreviewSeo={handlePreviewSeo}
                />
              ))}
            </div>
          ) : (
            <>
              {/* Mobile View: Cards Layout */}
              <div className="divide-y block md:hidden">
                {posts.map((post) => (
                  <BlogMobileCard
                    key={post.slug}
                    post={post}
                    onEdit={handleEdit}
                    onDelete={handleDeleteClick}
                    onPreviewSeo={handlePreviewSeo}
                  />
                ))}
              </div>

              {/* Desktop View: Table Layout */}
              <BlogTable
                posts={posts}
                onEdit={handleEdit}
                onDelete={handleDeleteClick}
                onPreviewSeo={handlePreviewSeo}
              />
            </>
          )}

          {/* Pagination */}
          {!loading && totalItems > 0 && (
            <div className="p-4 border-t">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                pageSize={pageSize}
                totalItems={totalItems}
                onPageChange={setCurrentPage}
                onPageSizeChange={(size) => {
                  setPageSize(size);
                  setCurrentPage(1);
                }}
                pageSizeOptions={[10, 20, 50]}
                itemLabel="টি ব্লগ"
                disabled={loading}
              />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Write / Edit Article Dialog */}
      <BlogDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        post={editingPost}
        onSuccess={loadPosts}
      />

      {/* Google SERP Preview & Technical Validator Modal */}
      <BlogSeoPreviewModal
        open={seoModalOpen}
        onOpenChange={setSeoModalOpen}
        post={seoPreviewPost}
        onEdit={handleEdit}
      />

      {/* Delete Confirmation Modal */}
      <Dialog open={deleteModalOpen} onOpenChange={setDeleteModalOpen}>
        <DialogContent className="sm:max-w-md bg-background border-border">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-destructive flex items-center gap-2">
              <Trash2 className="h-5 w-5" />
              <span>ব্লগ মুছে ফেলার নিশ্চিতকরণ</span>
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              {`আপনি কি নিশ্চিত যে "${deletingPost?.titleBn}" ব্লগটি স্থায়ীভাবে মুছে ফেলতে চান? এটি মুছে ফেললে লিঙ্কে আর ভিজিট করা যাবে না।`}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="pt-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setDeleteModalOpen(false)}
              disabled={deleting}
            >
              বাতিল
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={confirmDelete}
              disabled={deleting}
              className="font-bold"
            >
              {deleting ? (
                <>
                  <Loader2 className="mr-2 h-3.5 w-3.5 animate-spin" />
                  মুছে ফেলা হচ্ছে...
                </>
              ) : (
                "মুছে ফেলুন"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
