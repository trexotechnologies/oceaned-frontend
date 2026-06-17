import Link from "next/link";
import { Eye, MessageCircle, Clock } from "lucide-react";
import type { Post } from "@/types/blog";
import { authorName, excerpt, formatDate, initials, readTime } from "@/lib/format";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export default function PostCard({ post }: { post: Post }) {
  const category = post.categories?.[0];
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition-shadow hover:shadow-lg">
      <Link href={`/blog/${post.slug}`} className="block overflow-hidden">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
          {post.featured_image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.featured_image_url}
              alt={post.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/20 to-primary/5 text-3xl font-bold text-primary/40">
              OCEANED
            </div>
          )}
          {category && (
            <Badge className="absolute left-3 top-3 bg-primary/90 hover:bg-primary">
              {category.name}
            </Badge>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <Link href={`/blog/${post.slug}`}>
          <h3 className="line-clamp-2 text-lg font-bold leading-snug transition-colors group-hover:text-primary">
            {post.title}
          </h3>
        </Link>
        <p className="line-clamp-3 flex-1 text-sm text-muted-foreground">
          {excerpt(post.content, 140)}
        </p>

        <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Avatar className="h-7 w-7">
              <AvatarFallback className="text-[10px]">
                {initials(post.author?.firstName, post.author?.lastName)}
              </AvatarFallback>
            </Avatar>
            <div className="leading-tight">
              <p className="font-medium text-foreground">{authorName(post.author)}</p>
              <p>{formatDate(post.published_at || post.created_at)}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 border-t pt-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {readTime(post)}
          </span>
          <span className="flex items-center gap-1">
            <Eye className="h-3.5 w-3.5" /> {post.views_count ?? 0}
          </span>
          <span className="flex items-center gap-1">
            <MessageCircle className="h-3.5 w-3.5" /> {post.comments_count ?? 0}
          </span>
        </div>
      </div>
    </article>
  );
}
