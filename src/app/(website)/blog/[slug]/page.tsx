"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft, Clock, Eye, Calendar } from "lucide-react";
import { useGetPostQuery } from "@/store/api/postsApi";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import PostInteractions from "@/components/blog/PostInteractions";
import CommentsSection from "@/components/blog/CommentsSection";
import RelatedPosts from "@/components/blog/RelatedPosts";
import { authorName, formatDate, initials, readTime } from "@/lib/format";

export default function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { data: post, isLoading, isError } = useGetPostQuery(slug);

  if (isLoading) return <DetailSkeleton />;

  if (isError || !post) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-40 text-center">
        <h1 className="text-2xl font-bold">Article not found</h1>
        <p className="mt-2 text-muted-foreground">
          The article you’re looking for doesn’t exist or has been removed.
        </p>
        <Link
          href="/blog"
          className="mt-6 inline-flex items-center gap-2 font-semibold text-primary"
        >
          <ArrowLeft className="h-4 w-4" /> Back to blog
        </Link>
      </div>
    );
  }

  return (
    <article className="bg-background pb-20">
      {/* Header */}
      <header className="bg-primary px-5 pb-12 pt-28 text-white md:pt-36">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> All articles
          </Link>
          <div className="mt-5 flex flex-wrap gap-2">
            {post.categories?.map((c) => (
              <Badge key={c.id} variant="secondary">
                {c.name}
              </Badge>
            ))}
          </div>
          <h1 className="mt-4 text-3xl font-bold leading-tight md:text-5xl">
            {post.title}
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/80">
            <span className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="text-[10px] text-foreground">
                  {initials(post.author?.firstName, post.author?.lastName)}
                </AvatarFallback>
              </Avatar>
              <span className="font-medium text-white">{authorName(post.author)}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              {formatDate(post.published_at || post.created_at)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" /> {readTime(post)}
            </span>
            <span className="flex items-center gap-1.5">
              <Eye className="h-4 w-4" /> {post.views_count ?? 0} views
            </span>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-5">
        {/* Featured image */}
        {post.featured_image_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.featured_image_url}
            alt={post.title}
            className="-mt-8 aspect-[16/9] w-full rounded-2xl object-cover shadow-lg md:-mt-10"
          />
        )}

        {/* Content */}
        <div
          className="blog-content mt-10"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <span
                key={t.id}
                className="rounded-full bg-muted px-3 py-1 text-sm text-muted-foreground"
              >
                #{t.name}
              </span>
            ))}
          </div>
        )}

        {/* Interactions */}
        <div className="mt-10 border-y py-5">
          <PostInteractions
            postId={post.id}
            initialLikes={post.likes_count}
            title={post.title}
          />
        </div>

        {/* Author bio */}
        <div className="mt-10 flex items-start gap-4 rounded-2xl border bg-muted/30 p-6">
          <Avatar className="h-14 w-14">
            <AvatarFallback>
              {initials(post.author?.firstName, post.author?.lastName)}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm text-muted-foreground">Written by</p>
            <p className="text-lg font-bold">{authorName(post.author)}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Part of the OCEANED editorial team, helping students navigate their
              study-abroad journey.
            </p>
          </div>
        </div>

        <CommentsSection postId={post.id} />
        <RelatedPosts postId={post.id} />
      </div>
    </article>
  );
}

function DetailSkeleton() {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-40">
      <Skeleton className="h-10 w-3/4" />
      <Skeleton className="mt-4 h-6 w-1/2" />
      <Skeleton className="mt-8 aspect-[16/9] w-full rounded-2xl" />
      <div className="mt-8 space-y-3">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} className="h-4 w-full" />
        ))}
      </div>
    </div>
  );
}
