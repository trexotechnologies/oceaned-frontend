"use client";

import Link from "next/link";
import {
  FileText,
  Users,
  FolderTree,
  MessageSquare,
  Eye,
  Plus,
  ArrowUpRight,
} from "lucide-react";
import { useGetPostsQuery } from "@/store/api/postsApi";
import { useGetUserStatsQuery } from "@/store/api/usersApi";
import { useGetCategoriesQuery } from "@/store/api/taxonomyApi";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate } from "@/lib/format";

export default function AdminDashboard() {
  const { data: published } = useGetPostsQuery({ status: "PUBLISHED", limit: 1 });
  const { data: drafts } = useGetPostsQuery({ status: "DRAFT", limit: 1 });
  const { data: recent, isLoading } = useGetPostsQuery({ limit: 6, sort: "latest" });
  const { data: userStats } = useGetUserStatsQuery();
  const { data: categories } = useGetCategoriesQuery();

  const totalPosts =
    (published?.meta.total ?? 0) + (drafts?.meta.total ?? 0);
  const totalViews =
    recent?.data.reduce((sum, p) => sum + (p.views_count ?? 0), 0) ?? 0;

  const stats = [
    {
      label: "Published posts",
      value: published?.meta.total ?? 0,
      icon: FileText,
      href: "/admin/posts",
    },
    {
      label: "Total users",
      value: userStats?.total ?? 0,
      icon: Users,
      href: "/admin/users",
    },
    {
      label: "Categories",
      value: categories?.length ?? 0,
      icon: FolderTree,
      href: "/admin/categories",
    },
    {
      label: "Recent views",
      value: totalViews,
      icon: Eye,
      href: "/admin/posts",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Welcome back — here’s what’s happening on OCEANED.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/posts/new">
            <Plus className="mr-1 h-4 w-4" /> New post
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href}>
            <Card className="transition-shadow hover:shadow-md">
              <CardContent className="flex items-center justify-between p-5">
                <div>
                  <p className="text-sm text-muted-foreground">{s.label}</p>
                  <p className="mt-1 text-3xl font-bold">{s.value}</p>
                </div>
                <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
                  <s.icon className="h-5 w-5" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent posts</CardTitle>
            <Link
              href="/admin/posts"
              className="flex items-center gap-1 text-sm text-primary"
            >
              View all <ArrowUpRight className="h-4 w-4" />
            </Link>
          </CardHeader>
          <CardContent className="space-y-1">
            {isLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))
            ) : recent && recent.data.length > 0 ? (
              recent.data.map((p) => (
                <Link
                  key={p.id}
                  href={`/admin/posts/${p.id}/edit`}
                  className="flex items-center justify-between rounded-lg px-2 py-2.5 transition-colors hover:bg-muted"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium">{p.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(p.created_at)} · {p.views_count} views
                    </p>
                  </div>
                  <StatusBadge status={p.status} />
                </Link>
              ))
            ) : (
              <p className="py-6 text-center text-sm text-muted-foreground">
                No posts yet.
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <QuickLink href="/admin/posts/new" icon={Plus} label="Write a new post" />
            <QuickLink href="/admin/categories" icon={FolderTree} label="Manage categories" />
            <QuickLink href="/admin/comments" icon={MessageSquare} label="Moderate comments" />
            <QuickLink href="/admin/users" icon={Users} label="Manage users" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function QuickLink({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: React.ElementType;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors hover:border-primary/40 hover:bg-muted"
    >
      <Icon className="h-4 w-4 text-primary" />
      {label}
    </Link>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    PUBLISHED: "bg-green-100 text-green-700 hover:bg-green-100",
    DRAFT: "bg-amber-100 text-amber-700 hover:bg-amber-100",
    SCHEDULED: "bg-blue-100 text-blue-700 hover:bg-blue-100",
    ARCHIVED: "bg-gray-100 text-gray-600 hover:bg-gray-100",
  };
  return (
    <Badge variant="secondary" className={map[status] ?? ""}>
      {status}
    </Badge>
  );
}
