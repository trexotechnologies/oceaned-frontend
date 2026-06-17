import { baseApi } from "./baseApi";
import type { ApiEnvelope } from "@/types/blog";

/** Loosely-typed records for the secondary modules (schools / scholarships /
 *  applications). These are wired for integration; tighten the shapes as the
 *  corresponding admin screens are built out. */
export type Record = { id: string | number; [key: string]: unknown };

function listData<T>(r: ApiEnvelope<T[] | { data: T[] }>): T[] {
  const d = r.data as T[] | { data: T[] };
  return Array.isArray(d) ? d : (d?.data ?? []);
}

export const catalogApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSchools: builder.query<Record[], void>({
      query: () => "/schools",
      transformResponse: (r: ApiEnvelope<Record[]>) => listData(r),
      providesTags: [{ type: "School", id: "LIST" }],
    }),
    getScholarships: builder.query<Record[], void>({
      query: () => "/scholarships",
      transformResponse: (r: ApiEnvelope<Record[]>) => listData(r),
      providesTags: [{ type: "Scholarship", id: "LIST" }],
    }),
    getAdminApplications: builder.query<Record[], void>({
      query: () => "/applications/admin",
      transformResponse: (r: ApiEnvelope<Record[]>) => listData(r),
      providesTags: [{ type: "Application", id: "LIST" }],
    }),
  }),
});

export const {
  useGetSchoolsQuery,
  useGetScholarshipsQuery,
  useGetAdminApplicationsQuery,
} = catalogApi;
