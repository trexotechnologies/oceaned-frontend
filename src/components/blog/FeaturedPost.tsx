import Link from "next/link";
import { ArrowRight, Clock, Eye } from "lucide-react";
import type { Post } from "@/types/blog";
import { authorName, excerpt, formatDate, readTime } from "@/lib/format";
import { Badge } from "@/components/ui/badge";

export default function FeaturedPost({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group relative block overflow-hidden rounded-3xl border bg-card shadow-sm"
    >
      <div className="grid md:grid-cols-2">
        <div className="relative aspect-[16/11] w-full overflow-hidden bg-muted md:aspect-auto md:min-h-[22rem]">
          {post.featured_image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.featured_image_url}
              alt={post.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/30 to-primary/5 text-4xl font-bold text-primary/40">
              OCEANED
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center gap-4 p-7 md:p-10">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="uppercase tracking-wide">
              Featured
            </Badge>
            {post.categories?.[0] && (
              <Badge className="bg-primary/90">{post.categories[0].name}</Badge>
            )}
          </div>
          <h2 className="text-2xl font-bold leading-tight transition-colors group-hover:text-primary md:text-4xl">
            {post.title}
          </h2>
          <p className="line-clamp-3 text-muted-foreground md:text-lg">
            {excerpt(post.content, 220)}
          </p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">{authorName(post.author)}</span>
            <span>{formatDate(post.published_at || post.created_at)}</span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" /> {readTime(post)}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="h-4 w-4" /> {post.views_count ?? 0}
            </span>
          </div>
          <span className="mt-2 inline-flex items-center gap-2 font-semibold text-primary">
            Read article
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}
