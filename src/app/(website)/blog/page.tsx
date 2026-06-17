"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { useGetPostsQuery } from "@/store/api/postsApi";
import { useGetCategoriesQuery } from "@/store/api/taxonomyApi";
import PostCard from "@/components/blog/PostCard";
import FeaturedPost from "@/components/blog/FeaturedPost";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import type { PostQuery } from "@/types/blog";

const SORTS: { label: string; value: NonNullable<PostQuery["sort"]> }[] = [
  { label: "Latest", value: "latest" },
  { label: "Most read", value: "popular" },
  { label: "Oldest", value: "oldest" },
];

export default function BlogPage() {
  const [search, setSearch] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState<string | undefined>();
  const [sort, setSort] = useState<NonNullable<PostQuery["sort"]>>("latest");
  const [page, setPage] = useState(1);

  const { data: categories } = useGetCategoriesQuery();
  const { data, isLoading, isFetching } = useGetPostsQuery({
    status: "PUBLISHED",
    search: searchTerm || undefined,
    category_slug: category,
    sort,
    page,
    limit: 9,
  });

  const posts = data?.data ?? [];
  const meta = data?.meta;
  const featured =
    page === 1 && !searchTerm && !category
      ? posts.find((p) => p.is_featured) ?? posts[0]
      : undefined;
  const rest = featured ? posts.filter((p) => p.id !== featured.id) : posts;

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchTerm(search);
    setPage(1);
  };

  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="bg-primary px-5 pb-12 pt-28 text-white md:pt-36">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-white/70">
            OCEANED Journal
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
            Study-abroad guides, scholarships & student stories
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            Everything you need to discover opportunities, win scholarships and
            navigate your journey overseas — written by the OCEANED team.
          </p>
          <form onSubmit={onSearch} className="mt-7 flex max-w-md gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search articles…"
                className="bg-white pl-9 text-foreground"
              />
            </div>
            <Button type="submit" variant="secondary">
              Search
            </Button>
          </form>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 py-12">
        {/* Filters */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            <FilterPill
              active={!category}
              onClick={() => {
                setCategory(undefined);
                setPage(1);
              }}
            >
              All
            </FilterPill>
            {categories?.map((c) => (
              <FilterPill
                key={c.id}
                active={category === c.slug}
                onClick={() => {
                  setCategory(c.slug);
                  setPage(1);
                }}
              >
                {c.name}
              </FilterPill>
            ))}
          </div>
          <div className="flex gap-1 rounded-full border p-1 text-sm">
            {SORTS.map((s) => (
              <button
                key={s.value}
                onClick={() => {
                  setSort(s.value);
                  setPage(1);
                }}
                className={cn(
                  "rounded-full px-3 py-1 transition-colors",
                  sort === s.value
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <LoadingGrid />
        ) : posts.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            {featured && (
              <div className="mb-10">
                <FeaturedPost post={featured} />
              </div>
            )}
            <div
              className={cn(
                "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
                isFetching && "opacity-60",
              )}
            >
              {rest.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>

            {/* Pagination */}
            {meta && meta.total_pages > 1 && (
              <div className="mt-12 flex items-center justify-center gap-3">
                <Button
                  variant="outline"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                >
                  Previous
                </Button>
                <span className="text-sm text-muted-foreground">
                  Page {meta.page} of {meta.total_pages}
                </span>
                <Button
                  variant="outline"
                  disabled={page >= meta.total_pages}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function FilterPill({
  active,
  onClick,
  children,
}: {
  active?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}

function LoadingGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="overflow-hidden rounded-2xl border">
          <Skeleton className="aspect-[16/10] w-full" />
          <div className="space-y-3 p-5">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </div>
      ))}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="rounded-2xl border border-dashed py-20 text-center">
      <p className="text-lg font-semibold">No articles found</p>
      <p className="mt-1 text-sm text-muted-foreground">
        Try a different category or search term.
      </p>
    </div>
  );
}
