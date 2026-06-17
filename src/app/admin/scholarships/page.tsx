"use client";

import { useGetScholarshipsQuery } from "@/store/api/catalogApi";
import RecordGrid from "@/components/admin/RecordGrid";

export default function AdminScholarshipsPage() {
  const { data, isLoading } = useGetScholarshipsQuery();
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Scholarships</h1>
        <p className="text-sm text-muted-foreground">
          Funding opportunities students can discover and apply for.
        </p>
      </div>
      <RecordGrid
        records={data}
        isLoading={isLoading}
        emptyLabel="No scholarships yet."
      />
    </div>
  );
}
