import { baseApi } from "./baseApi";
import type {
  ApiEnvelope,
  Paginated,
  Post,
  PostQuery,
  PostStatus,
} from "@/types/blog";

export interface CreatePostBody {
  title: string;
  slug?: string;
  content: string;
  featured_image_url?: string;
  status?: PostStatus;
  scheduled_at?: string;
  is_featured?: boolean;
  seo_meta_title?: string;
  seo_meta_description?: string;
  category_ids?: string[];
  tag_ids?: string[];
}

function buildQuery(q: PostQuery = {}): string {
  const params = new URLSearchParams();
  Object.entries(q).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") params.set(k, String(v));
  });
  const s = params.toString();
  return s ? `?${s}` : "";
}

export const postsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPosts: builder.query<Paginated<Post>, PostQuery | void>({
      query: (q) => `/posts${buildQuery(q || {})}`,
      transformResponse: (r: ApiEnvelope<Post[]>) => ({
        data: r.data,
        meta: r.meta!,
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.data.map((p) => ({ type: "Post" as const, id: p.id })),
              { type: "Post" as const, id: "LIST" },
            ]
          : [{ type: "Post" as const, id: "LIST" }],
    }),
    getPost: builder.query<Post, string>({
      query: (idOrSlug) => `/posts/${idOrSlug}`,
      transformResponse: (r: ApiEnvelope<Post>) => r.data,
      providesTags: (result, _e, id) => [{ type: "Post", id: result?.id ?? id }],
    }),
    getRelatedPosts: builder.query<Post[], string>({
      query: (id) => `/posts/${id}/related`,
      transformResponse: (r: ApiEnvelope<Post[]>) => r.data,
    }),
    createPost: builder.mutation<Post, CreatePostBody>({
      query: (body) => ({ url: "/posts", method: "POST", body }),
      transformResponse: (r: ApiEnvelope<Post>) => r.data,
      invalidatesTags: [{ type: "Post", id: "LIST" }],
    }),
    updatePost: builder.mutation<Post, { id: string; body: Partial<CreatePostBody> }>({
      query: ({ id, body }) => ({ url: `/posts/${id}`, method: "PATCH", body }),
      transformResponse: (r: ApiEnvelope<Post>) => r.data,
      invalidatesTags: (_r, _e, { id }) => [
        { type: "Post", id },
        { type: "Post", id: "LIST" },
      ],
    }),
    publishPost: builder.mutation<
      Post,
      { id: string; status: PostStatus; scheduled_at?: string }
    >({
      query: ({ id, ...body }) => ({
        url: `/posts/${id}/publish`,
        method: "PATCH",
        body,
      }),
      transformResponse: (r: ApiEnvelope<Post>) => r.data,
      invalidatesTags: (_r, _e, { id }) => [
        { type: "Post", id },
        { type: "Post", id: "LIST" },
      ],
    }),
    deletePost: builder.mutation<void, string>({
      query: (id) => ({ url: `/posts/${id}`, method: "DELETE" }),
      invalidatesTags: [{ type: "Post", id: "LIST" }],
    }),
    getPostViews: builder.query<
      { totalViews: number; viewsLast7Days?: number; dailyViews?: { date: string; count: number }[] },
      string
    >({
      query: (id) => `/posts/${id}/views`,
      transformResponse: (r: ApiEnvelope<{ totalViews: number }>) => r.data,
    }),
  }),
});

export const {
  useGetPostsQuery,
  useGetPostQuery,
  useGetRelatedPostsQuery,
  useCreatePostMutation,
  useUpdatePostMutation,
  usePublishPostMutation,
  useDeletePostMutation,
  useGetPostViewsQuery,
} = postsApi;
