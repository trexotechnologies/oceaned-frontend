"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageCircle, ThumbsUp, ThumbsDown, Reply, Flag } from "lucide-react";
import { toast } from "sonner";
import {
  useGetCommentsQuery,
  useCreateCommentMutation,
  useReactToCommentMutation,
  useReportCommentMutation,
} from "@/store/api/commentsApi";
import { useAuthUser } from "@/hooks/useAuthUser";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { authorName, initials, timeAgo } from "@/lib/format";
import type { Comment } from "@/types/blog";

export default function CommentsSection({ postId }: { postId: string }) {
  const { isAuthenticated } = useAuthUser();
  const { data: comments, isLoading } = useGetCommentsQuery(postId);

  return (
    <section id="comments" className="mt-16 scroll-mt-24">
      <h2 className="flex items-center gap-2 text-2xl font-bold">
        <MessageCircle className="h-6 w-6 text-primary" />
        Comments {comments ? `(${comments.length})` : ""}
      </h2>

      <div className="mt-6">
        {isAuthenticated ? (
          <CommentForm postId={postId} />
        ) : (
          <div className="rounded-xl border bg-muted/40 p-5 text-sm text-muted-foreground">
            Please{" "}
            <Link href="/admin/login" className="font-semibold text-primary underline">
              log in
            </Link>{" "}
            to join the conversation.
          </div>
        )}
      </div>

      <div className="mt-8 space-y-6">
        {isLoading ? (
          <>
            <Skeleton className="h-20 w-full rounded-xl" />
            <Skeleton className="h-20 w-full rounded-xl" />
          </>
        ) : comments && comments.length > 0 ? (
          comments.map((c) => (
            <CommentItem key={c.id} comment={c} postId={postId} />
          ))
        ) : (
          <p className="text-sm text-muted-foreground">
            Be the first to share your thoughts.
          </p>
        )}
      </div>
    </section>
  );
}

function CommentForm({
  postId,
  parentId,
  onDone,
}: {
  postId: string;
  parentId?: string;
  onDone?: () => void;
}) {
  const [content, setContent] = useState("");
  const [create, { isLoading }] = useCreateCommentMutation();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    try {
      await create({ postId, content, parent_id: parentId }).unwrap();
      setContent("");
      onDone?.();
      toast.success("Comment posted");
    } catch {
      toast.error("Could not post comment");
    }
  };

  return (
    <form onSubmit={submit} className="space-y-3">
      <Textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder={parentId ? "Write a reply…" : "Share your thoughts…"}
        rows={parentId ? 2 : 3}
        maxLength={2000}
      />
      <div className="flex justify-end gap-2">
        {onDone && (
          <Button type="button" variant="ghost" size="sm" onClick={onDone}>
            Cancel
          </Button>
        )}
        <Button type="submit" size="sm" disabled={isLoading || !content.trim()}>
          {parentId ? "Reply" : "Post comment"}
        </Button>
      </div>
    </form>
  );
}

function CommentItem({ comment, postId }: { comment: Comment; postId: string }) {
  const { isAuthenticated } = useAuthUser();
  const [replying, setReplying] = useState(false);
  const [react] = useReactToCommentMutation();
  const [report] = useReportCommentMutation();
  const author = comment.user || comment.author;

  const onReact = async (type: "LIKE" | "DISLIKE") => {
    if (!isAuthenticated) {
      toast.error("Log in to react");
      return;
    }
    try {
      await react({ commentId: comment.id, postId, type }).unwrap();
    } catch {
      /* noop */
    }
  };

  const onReport = async () => {
    try {
      await report({ commentId: comment.id, reason: "Inappropriate content" }).unwrap();
      toast.success("Reported. Thank you.");
    } catch {
      toast.error("Could not report comment");
    }
  };

  return (
    <div className="rounded-xl border bg-card p-4">
      <div className="flex items-start gap-3">
        <Avatar className="h-9 w-9">
          <AvatarFallback className="text-xs">
            {initials(author?.firstName, author?.lastName)}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-center gap-2 text-sm">
            <span className="font-semibold">{authorName(author)}</span>
            <span className="text-muted-foreground">{timeAgo(comment.created_at)}</span>
          </div>
          <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed">
            {comment.content}
          </p>
          <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
            <button
              onClick={() => onReact("LIKE")}
              className="flex items-center gap-1 hover:text-primary"
            >
              <ThumbsUp className="h-3.5 w-3.5" /> {comment.likes_count ?? 0}
            </button>
            <button
              onClick={() => onReact("DISLIKE")}
              className="flex items-center gap-1 hover:text-primary"
            >
              <ThumbsDown className="h-3.5 w-3.5" /> {comment.dislikes_count ?? 0}
            </button>
            {isAuthenticated && (
              <button
                onClick={() => setReplying((v) => !v)}
                className="flex items-center gap-1 hover:text-primary"
              >
                <Reply className="h-3.5 w-3.5" /> Reply
              </button>
            )}
            <button
              onClick={onReport}
              className="flex items-center gap-1 hover:text-destructive"
            >
              <Flag className="h-3.5 w-3.5" /> Report
            </button>
          </div>

          {replying && (
            <div className="mt-3">
              <CommentForm
                postId={postId}
                parentId={comment.id}
                onDone={() => setReplying(false)}
              />
            </div>
          )}

          {comment.replies && comment.replies.length > 0 && (
            <div className="mt-4 space-y-3 border-l-2 pl-4">
              {comment.replies.map((r) => (
                <div key={r.id} className="flex items-start gap-3">
                  <Avatar className="h-7 w-7">
                    <AvatarFallback className="text-[10px]">
                      {initials(r.user?.firstName, r.user?.lastName)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-semibold">{authorName(r.user)}</span>
                      <span className="text-muted-foreground">
                        {timeAgo(r.created_at)}
                      </span>
                    </div>
                    <p className="mt-0.5 whitespace-pre-wrap text-sm">{r.content}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
