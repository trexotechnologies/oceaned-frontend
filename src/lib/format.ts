import { formatDistanceToNow, format } from "date-fns";

export function formatDate(date?: string | null): string {
  if (!date) return "";
  try {
    return format(new Date(date), "MMM d, yyyy");
  } catch {
    return "";
  }
}

export function timeAgo(date?: string | null): string {
  if (!date) return "";
  try {
    return formatDistanceToNow(new Date(date), { addSuffix: true });
  } catch {
    return "";
  }
}

/** Strip HTML tags and collapse whitespace to build a plain-text excerpt. */
export function excerpt(html: string, length = 160): string {
  if (!html) return "";
  const text = html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= length) return text;
  return text.slice(0, length).trimEnd() + "…";
}

export function readTime(post: { read_time_minutes?: number; content?: string }): string {
  if (post.read_time_minutes) return `${post.read_time_minutes} min read`;
  if (post.content) {
    const words = post.content.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length;
    return `${Math.max(1, Math.ceil(words / 200))} min read`;
  }
  return "1 min read";
}

export function initials(first?: string, last?: string): string {
  return `${first?.[0] ?? ""}${last?.[0] ?? ""}`.toUpperCase() || "OC";
}

export function authorName(author?: { firstName?: string; lastName?: string }): string {
  if (!author) return "OCEANED Team";
  const name = `${author.firstName ?? ""} ${author.lastName ?? ""}`.trim();
  return name || "OCEANED Team";
}
