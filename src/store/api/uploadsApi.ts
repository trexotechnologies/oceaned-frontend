import { baseApi } from "./baseApi";
import type { ApiEnvelope } from "@/types/blog";

export interface UploadResult {
  url: string;
  publicId: string;
}

export const uploadsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    uploadImage: builder.mutation<
      UploadResult,
      { file: File; folder?: string }
    >({
      query: ({ file, folder = "blog" }) => {
        const formData = new FormData();
        formData.append("file", file);
        return {
          url: `/uploads/image?folder=${encodeURIComponent(folder)}`,
          method: "POST",
          body: formData,
        };
      },
      transformResponse: (r: ApiEnvelope<UploadResult>) => r.data,
    }),
  }),
});

export const { useUploadImageMutation } = uploadsApi;
