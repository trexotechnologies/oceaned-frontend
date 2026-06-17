"use client";

import { useState } from "react";
import { Plus, X, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  useGetTagsQuery,
  useCreateTagMutation,
  useDeleteTagMutation,
} from "@/store/api/taxonomyApi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function AdminTagsPage() {
  const { data: tags, isLoading } = useGetTagsQuery();
  const [createTag, { isLoading: creating }] = useCreateTagMutation();
  const [deleteTag] = useDeleteTagMutation();
  const [name, setName] = useState("");

  const onCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      await createTag({ name: name.trim() }).unwrap();
      setName("");
      toast.success("Tag created");
    } catch (err) {
      const m = (err as { data?: { message?: string } })?.data?.message;
      toast.error(Array.isArray(m) ? m[0] : m || "Could not create tag");
    }
  };

  const onDelete = async (id: string) => {
    try {
      await deleteTag(id).unwrap();
      toast.success("Tag deleted");
    } catch {
      toast.error("Could not delete tag");
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Tags</h1>
        <p className="text-sm text-muted-foreground">
          Fine-grained labels to connect related posts.
        </p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <form onSubmit={onCreate} className="flex max-w-md gap-2">
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="New tag name…"
            />
            <Button type="submit" disabled={creating}>
              {creating ? (
                <Loader2 className="mr-1 h-4 w-4 animate-spin" />
              ) : (
                <Plus className="mr-1 h-4 w-4" />
              )}
              Add
            </Button>
          </form>

          <div className="mt-6 flex flex-wrap gap-2">
            {isLoading ? (
              Array.from({ length: 8 }).map((_, i) => (
                <Skeleton key={i} className="h-8 w-20 rounded-full" />
              ))
            ) : tags && tags.length > 0 ? (
              tags.map((t) => (
                <span
                  key={t.id}
                  className="group flex items-center gap-1.5 rounded-full border bg-muted/40 px-3 py-1.5 text-sm"
                >
                  #{t.name}
                  <button
                    onClick={() => onDelete(t.id)}
                    className="text-muted-foreground transition-colors hover:text-destructive"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </span>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No tags yet.</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
