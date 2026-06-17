"use client";

import { useEffect, useState } from "react";
import { Bookmark, Heart, Link2, Share2 } from "lucide-react";
import { toast } from "sonner";
import {
  useGetLikeCountQuery,
  useHasLikedQuery,
  useLikePostMutation,
  useUnlikePostMutation,
  useSavePostMutation,
} from "@/store/api/engagementApi";
import { useAuthUser } from "@/hooks/useAuthUser";
import { cn } from "@/lib/utils";

export default function PostInteractions({
  postId,
  initialLikes,
  title,
}: {
  postId: string;
  initialLikes: number;
  title: string;
}) {
  const { isAuthenticated } = useAuthUser();
  const { data: likeCount } = useGetLikeCountQuery(postId);
  const { data: liked } = useHasLikedQuery(postId, { skip: !isAuthenticated });
  const [like] = useLikePostMutation();
  const [unlike] = useUnlikePostMutation();
  const [save] = useSavePostMutation();
  const [shareUrl, setShareUrl] = useState("");

  useEffect(() => {
    setShareUrl(window.location.href);
  }, []);

  const count = likeCount ?? initialLikes ?? 0;

  const toggleLike = async () => {
    if (!isAuthenticated) {
      toast.error("Please log in to like this article");
      return;
    }
    try {
      if (liked) await unlike(postId).unwrap();
      else await like(postId).unwrap();
    } catch {
      toast.error("Something went wrong");
    }
  };

  const onSave = async () => {
    if (!isAuthenticated) {
      toast.error("Please log in to save articles");
      return;
    }
    try {
      await save(postId).unwrap();
      toast.success("Saved to your reading list");
    } catch {
      toast.error("Could not save article");
    }
  };

  const copyLink = async () => {
    await navigator.clipboard.writeText(shareUrl);
    toast.success("Link copied to clipboard");
  };

  const share = (network: "twitter" | "facebook" | "linkedin" | "whatsapp") => {
    const u = encodeURIComponent(shareUrl);
    const t = encodeURIComponent(title);
    const map = {
      twitter: `https://twitter.com/intent/tweet?url=${u}&text=${t}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
      whatsapp: `https://wa.me/?text=${t}%20${u}`,
    };
    window.open(map[network], "_blank", "noopener,noreferrer,width=600,height=500");
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        onClick={toggleLike}
        className={cn(
          "flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
          liked
            ? "border-red-200 bg-red-50 text-red-600"
            : "hover:border-primary/40 hover:text-primary",
        )}
      >
        <Heart className={cn("h-4 w-4", liked && "fill-red-500 text-red-500")} />
        {count}
      </button>

      <button
        onClick={onSave}
        className="flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors hover:border-primary/40 hover:text-primary"
      >
        <Bookmark className="h-4 w-4" /> Save
      </button>

      <div className="flex items-center gap-1.5 text-muted-foreground">
        <Share2 className="h-4 w-4" />
        <ShareDot label="X / Twitter" onClick={() => share("twitter")} text="X" />
        <ShareDot label="Facebook" onClick={() => share("facebook")} text="f" />
        <ShareDot label="LinkedIn" onClick={() => share("linkedin")} text="in" />
        <ShareDot label="WhatsApp" onClick={() => share("whatsapp")} text="w" />
        <button
          onClick={copyLink}
          aria-label="Copy link"
          className="flex h-8 w-8 items-center justify-center rounded-full border transition-colors hover:border-primary/40 hover:text-primary"
        >
          <Link2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

function ShareDot({
  label,
  text,
  onClick,
}: {
  label: string;
  text: string;
  onClick: () => void;
}) {
  return (
    <button
      aria-label={label}
      title={label}
      onClick={onClick}
      className="flex h-8 w-8 items-center justify-center rounded-full border text-xs font-semibold transition-colors hover:border-primary/40 hover:bg-primary hover:text-primary-foreground"
    >
      {text}
    </button>
  );
}
