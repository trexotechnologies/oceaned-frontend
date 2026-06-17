"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import type { Record } from "@/store/api/catalogApi";

/** Generic, defensive renderer for the secondary modules so each record shows
 *  its most meaningful fields without needing a bespoke schema per module. */
export default function RecordGrid({
  records,
  isLoading,
  emptyLabel,
  primaryKeys = ["name", "title", "scholarship_name", "schoolName"],
  badgeKeys = ["status", "country", "degree_type", "partnerStatus"],
}: {
  records?: Record[];
  isLoading: boolean;
  emptyLabel: string;
  primaryKeys?: string[];
  badgeKeys?: string[];
}) {
  if (isLoading) {
    return (
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-28 w-full rounded-lg" />
        ))}
      </div>
    );
  }

  if (!records || records.length === 0) {
    return (
      <div className="rounded-lg border border-dashed py-16 text-center text-muted-foreground">
        {emptyLabel}
      </div>
    );
  }

  const pick = (r: Record, keys: string[]) => {
    for (const k of keys) {
      const v = r[k];
      if (typeof v === "string" && v) return v;
    }
    return undefined;
  };

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {records.map((r) => {
        const title = pick(r, primaryKeys) ?? `#${r.id}`;
        const subtitle =
          (typeof r.description === "string" && r.description) ||
          (typeof r.city === "string" && r.city) ||
          (typeof r.email === "string" && r.email) ||
          "";
        const badge = pick(r, badgeKeys);
        return (
          <Card key={String(r.id)}>
            <CardContent className="space-y-2 p-4">
              <div className="flex items-start justify-between gap-2">
                <p className="font-semibold leading-snug">{title}</p>
                {badge && <Badge variant="secondary">{badge}</Badge>}
              </div>
              {subtitle && (
                <p className="line-clamp-2 text-sm text-muted-foreground">
                  {subtitle}
                </p>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
