"use client";

import { useGetSchoolsQuery } from "@/store/api/catalogApi";
import RecordGrid from "@/components/admin/RecordGrid";

export default function AdminSchoolsPage() {
  const { data, isLoading } = useGetSchoolsQuery();
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Schools</h1>
        <p className="text-sm text-muted-foreground">
          Institutions available for student applications.
        </p>
      </div>
      <RecordGrid
        records={data}
        isLoading={isLoading}
        emptyLabel="No schools yet."
      />
    </div>
  );
}
