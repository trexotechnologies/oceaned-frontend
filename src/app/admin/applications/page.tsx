"use client";

import { useGetAdminApplicationsQuery } from "@/store/api/catalogApi";
import RecordGrid from "@/components/admin/RecordGrid";

export default function AdminApplicationsPage() {
  const { data, isLoading } = useGetAdminApplicationsQuery();
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Applications</h1>
        <p className="text-sm text-muted-foreground">
          Track and manage student applications across their lifecycle.
        </p>
      </div>
      <RecordGrid
        records={data}
        isLoading={isLoading}
        emptyLabel="No applications yet."
        primaryKeys={["title", "name", "reference"]}
        badgeKeys={["status"]}
      />
    </div>
  );
}
