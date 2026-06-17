import { baseApi } from "./baseApi";
import type { ApiEnvelope, Category, Tag } from "@/types/blog";

interface CategoryBody {
  name: string;
  description?: string;
  seo_meta_title?: string;
  seo_meta_description?: string;
  is_enabled?: boolean;
}

interface TagBody {
  name: string;
}

export const taxonomyApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // ---- Categories ----
    getCategories: builder.query<Category[], void>({
      query: () => "/categories",
      transformResponse: (r: ApiEnvelope<Category[]>) => r.data,
      providesTags: [{ type: "Category", id: "LIST" }],
    }),
    createCategory: builder.mutation<Category, CategoryBody>({
      query: (body) => ({ url: "/categories", method: "POST", body }),
      transformResponse: (r: ApiEnvelope<Category>) => r.data,
      invalidatesTags: [{ type: "Category", id: "LIST" }],
    }),
    updateCategory: builder.mutation<
      Category,
      { id: string; body: Partial<CategoryBody> }
    >({
      query: ({ id, body }) => ({
        url: `/categories/${id}`,
        method: "PATCH",
        body,
      }),
      transformResponse: (r: ApiEnvelope<Category>) => r.data,
      invalidatesTags: [{ type: "Category", id: "LIST" }],
    }),
    deleteCategory: builder.mutation<void, string>({
      query: (id) => ({ url: `/categories/${id}`, method: "DELETE" }),
      invalidatesTags: [{ type: "Category", id: "LIST" }],
    }),

    // ---- Tags ----
    getTags: builder.query<Tag[], void>({
      query: () => "/tags",
      transformResponse: (r: ApiEnvelope<Tag[]>) => r.data,
      providesTags: [{ type: "Tag", id: "LIST" }],
    }),
    createTag: builder.mutation<Tag, TagBody>({
      query: (body) => ({ url: "/tags", method: "POST", body }),
      transformResponse: (r: ApiEnvelope<Tag>) => r.data,
      invalidatesTags: [{ type: "Tag", id: "LIST" }],
    }),
    deleteTag: builder.mutation<void, string>({
      query: (id) => ({ url: `/tags/${id}`, method: "DELETE" }),
      invalidatesTags: [{ type: "Tag", id: "LIST" }],
    }),
  }),
});

export const {
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
  useGetTagsQuery,
  useCreateTagMutation,
  useDeleteTagMutation,
} = taxonomyApi;
