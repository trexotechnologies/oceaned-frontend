"use client";

import { Check, Flag, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import {
  useGetReportedCommentsQuery,
  useResolveReportMutation,
} from "@/store/api/commentsApi";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { timeAgo } from "@/lib/format";

interface ReportRow {
  id?: string;
  reason?: string;
  status?: string;
  created_at?: string;
  comment?: { id?: string; content?: string };
  [key: string]: unknown;
}

export default function AdminCommentsPage() {
  const { data, isLoading } = useGetReportedCommentsQuery();
  const [resolve] = useResolveReportMutation();
  const reports = (data as ReportRow[]) ?? [];

  const onResolve = async (id?: string) => {
    if (!id) return;
    try {
      await resolve(id).unwrap();
      toast.success("Report resolved");
    } catch {
      toast.error("Could not resolve report");
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Comment moderation</h1>
        <p className="text-sm text-muted-foreground">
          Review reported comments and keep the community healthy.
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full rounded-lg" />
          ))}
        </div>
      ) : reports.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center gap-2 py-16 text-center">
            <ShieldAlert className="h-10 w-10 text-muted-foreground/50" />
            <p className="font-medium">No reports to review</p>
            <p className="text-sm text-muted-foreground">
              Reported comments will appear here for moderation.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {reports.map((r, i) => (
            <Card key={r.id ?? i}>
              <CardContent className="flex items-start justify-between gap-4 p-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-sm text-destructive">
                    <Flag className="h-4 w-4" />
                    <span className="font-medium">{r.reason ?? "Reported"}</span>
                    {r.status && (
                      <span className="text-muted-foreground">· {r.status}</span>
                    )}
                  </div>
                  {r.comment?.content && (
                    <p className="mt-2 rounded-md bg-muted/50 p-3 text-sm">
                      “{r.comment.content}”
                    </p>
                  )}
                  {r.created_at && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      {timeAgo(r.created_at)}
                    </p>
                  )}
                </div>
                <Button size="sm" variant="outline" onClick={() => onResolve(r.id)}>
                  <Check className="mr-1 h-4 w-4" /> Resolve
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
